package identity.generator.Service;

import identity.generator.DTO.BatchUploadResultDto;
import identity.generator.ENUM.StudentSource;
import identity.generator.Entity.School;
import identity.generator.Entity.Student;
import identity.generator.Repo.SchoolRepo;
import identity.generator.Repo.StudentRepo;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.*;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class StudentBatchUploadService {

    private final StudentRepo studentRepository;
    private final SchoolRepo schoolRepository;
    private final FileStorageService fileStorageService;

    private static final DateTimeFormatter DOB_FORMAT = DateTimeFormatter.ofPattern("dd/MM/yyyy");
    private final DataFormatter dataFormatter = new DataFormatter();

    public BatchUploadResultDto upload(MultipartFile file, Long schoolId, String academicYear) {
        School school = schoolRepository.findById(schoolId)
                .orElseThrow(() -> new EntityNotFoundException("School not found: " + schoolId));

        List<BatchUploadResultDto.RowError> errors = new ArrayList<>();
        List<Student> toSave = new ArrayList<>();

        try (Workbook workbook = WorkbookFactory.create(file.getInputStream())) {
            Sheet sheet = workbook.getSheetAt(0);

            // Pull any images embedded/floating in the sheet, keyed by the 0-based
            // row they're anchored over, so we can attach one to each student row.
            Map<Integer, byte[]> rowImages = new HashMap<>();
            Map<Integer, String> rowImageExt = new HashMap<>();
            extractRowImages(workbook, rowImages, rowImageExt);

            for (int rowIdx = 1; rowIdx <= sheet.getLastRowNum(); rowIdx++) {
                Row row = sheet.getRow(rowIdx);
                if (row == null || isRowEmpty(row)) continue;

                int excelRowNum = rowIdx + 1; // 1-based for user-facing error messages

                try {
                    Student student = parseRow(row, school, academicYear, rowImages, rowImageExt);
                    toSave.add(student);
                } catch (Exception e) {
                    errors.add(new BatchUploadResultDto.RowError(excelRowNum, e.getMessage()));
                }
            }
        } catch (IOException e) {
            throw new RuntimeException("Could not read Excel file: " + e.getMessage());
        }

        studentRepository.saveAll(toSave);

        return new BatchUploadResultDto(toSave.size(), errors.size(), errors);
    }

    /**
     * Walks the sheet's drawing layer for floating pictures (only works for
     * .xlsx / XSSFWorkbook — embedded images aren't supported for old .xls).
     * Maps each picture's data to the 0-based row its anchor sits on.
     */
    private void extractRowImages(Workbook workbook, Map<Integer, byte[]> rowImages, Map<Integer, String> rowImageExt) {
        if (!(workbook instanceof XSSFWorkbook xwb)) return;

        XSSFSheet xsheet = xwb.getSheetAt(0);
        XSSFDrawing drawing = xsheet.getDrawingPatriarch();
        if (drawing == null) return;

        for (XSSFShape shape : drawing.getShapes()) {
            if (shape instanceof XSSFPicture pic) {
                int anchorRow = pic.getClientAnchor().getRow1();
                XSSFPictureData data = pic.getPictureData();
                rowImages.put(anchorRow, data.getData());
                rowImageExt.put(anchorRow, data.suggestFileExtension());
            }
        }
    }

    private Student parseRow(Row row, School school, String academicYear,
                             Map<Integer, byte[]> rowImages, Map<Integer, String> rowImageExt) {
        String enrollNo = getCell(row, 0);
        String rollNo = getCell(row, 1);
        String name = getCell(row, 2);
        String dobRaw = getCell(row, 3);
        String phone = getCell(row, 4);
        String address = getCell(row, 5);
        String medium = getCell(row, 6);
        String standard = getCell(row, 7);
        String division = getCell(row, 8);

        if (isBlank(name)) throw new IllegalArgumentException("Name is required");
        if (isBlank(enrollNo)) throw new IllegalArgumentException("Enroll No is required");

        LocalDate dob = null;
        if (!isBlank(dobRaw)) {
            try {
                dob = LocalDate.parse(dobRaw.trim(), DOB_FORMAT);
            } catch (DateTimeParseException e) {
                throw new IllegalArgumentException("Invalid DOB format, expected dd/MM/yyyy: " + dobRaw);
            }
        }

        Student student = new Student();
        student.setSchool(school);
        student.setEnrollNo(enrollNo.trim());
        student.setRollNo(rollNo == null ? null : rollNo.trim());
        student.setName(name.trim());
        student.setDob(dob);
        student.setPhone(phone == null ? null : phone.trim());
        student.setAddress(address == null ? null : address.trim());
        student.setMedium(medium == null ? null : medium.trim().toUpperCase());
        student.setStandard(standard == null ? null : standard.trim().toUpperCase());
        student.setDivision(division == null ? null : division.trim().toUpperCase());
        student.setAcademicYear(academicYear);
        student.setSource(StudentSource.EXCEL);

        int rowNum = row.getRowNum();
        if (rowImages.containsKey(rowNum)) {
            String ext = rowImageExt.getOrDefault(rowNum, "png");
            String url = fileStorageService.storeBytes(rowImages.get(rowNum), ext);
            student.setPhotoUrl(url);
        }

        return student;
    }

    private String getCell(Row row, int idx) {
        Cell cell = row.getCell(idx);
        if (cell == null) return null;
        String value = dataFormatter.formatCellValue(cell);
        return value == null || value.isBlank() ? null : value.trim();
    }

    private boolean isRowEmpty(Row row) {
        if (row == null) return true;
        for (int i = 0; i <= 8; i++) { // 9 expected columns, enrollNo..division
            String v = getCell(row, i);
            if (v != null && !v.isBlank()) return false;
        }
        return true;
    }

    private boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }
}