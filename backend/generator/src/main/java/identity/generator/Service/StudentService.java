package identity.generator.Service;

import identity.generator.DTO.StudentCreateDto;
import identity.generator.DTO.StudentDetailDto;
import identity.generator.DTO.StudentListItemDto;
import identity.generator.ENUM.StudentSource;
import identity.generator.Entity.School;
import identity.generator.Entity.Student;
import identity.generator.Repo.SchoolRepo;
import identity.generator.Repo.StudentRepo;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepo studentRepository;
    private final FileStorageService fileStorageService;
    private final SchoolRepo schoolRepo;

    public Student create(StudentCreateDto dto, MultipartFile photo) {
         School school= schoolRepo.findById(dto.schoolId()).orElseThrow(() -> new EntityNotFoundException("School not found: " + dto.schoolId()));
        Student student = new Student();
        student.setSchool(school);
        student.setEnrollNo(dto.enrollNo());
        student.setRollNo(dto.rollNo());
        student.setName(dto.name());
        student.setDob(dto.dob());
        student.setPhone(dto.phone());
        student.setAddress(dto.address());
        student.setMedium(dto.medium());
        student.setStandard(dto.standard());
        student.setDivision(dto.division());
        student.setAcademicYear(dto.academicYear());
        student.setSource(StudentSource.MANUAL);

         if (photo != null && !photo.isEmpty()) {
            student.setPhotoUrl(fileStorageService.store(photo));
        }
        return studentRepository.save(student);
    }

    public List<StudentListItemDto> filter(Long schoolId, String medium, String standard, String division) {
        return studentRepository
                .findBySchoolIdAndMediumAndStandardAndDivision(schoolId, medium, standard, division)
                .stream()
                .map(s -> new StudentListItemDto(
                        s.getId(), s.getRollNo(), s.getEnrollNo(), s.getName(),
                        s.getPhotoUrl(), s.getDob()))
                .toList();
    }

    public List<StudentDetailDto> details(List<Long> ids) {
        return studentRepository.findByIdIn(ids)
                .stream()
                .map(s -> {
                    School sch = s.getSchool();
                    return new StudentDetailDto(
                            s.getId(), s.getEnrollNo(), s.getRollNo(), s.getName(),
                            s.getDob(), s.getPhone(), s.getAddress(), s.getPhotoUrl(),
                            s.getMedium(), s.getStandard(), s.getDivision(),
                            sch.getName(), sch.getAffiliationNo(), sch.getAddress(),
                            sch.getPhone1(), sch.getPhone2(), sch.getLogoUrl(), sch.getAcademicYear());
                })
                .toList();
    }
}