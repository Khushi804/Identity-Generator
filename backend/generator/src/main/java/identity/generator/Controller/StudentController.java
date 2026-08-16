package identity.generator.Controller;

import identity.generator.DTO.BatchUploadResultDto;
import identity.generator.DTO.StudentCreateDto;
import identity.generator.DTO.StudentDetailDto;
import identity.generator.DTO.StudentListItemDto;
import identity.generator.Entity.Student;
import identity.generator.Service.StudentBatchUploadService;
import identity.generator.Service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin("http://localhost:5173")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;
    private final StudentBatchUploadService studentBatchUploadService;

//    @PostMapping
//    public Student create(@RequestBody Student student, ) {
//        return studentService.create(student,photo );
//    }

    @GetMapping("/filter")
    public List<StudentListItemDto> filter(
            @RequestParam Long schoolId,
            @RequestParam String medium,
            @RequestParam String standard,
            @RequestParam String division) {
        return studentService.filter(schoolId, medium, standard, division);
    }

    @GetMapping("/details")
    public List<StudentDetailDto> details(@RequestParam List<Long> ids) {
        return studentService.details(ids);
    }


    @PostMapping(value = "/batch-upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public BatchUploadResultDto batchUpload(
            @RequestParam("file") MultipartFile file,
            @RequestParam Long schoolId,
            @RequestParam String academicYear) {
        return studentBatchUploadService.upload(file, schoolId, academicYear);
    }



    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Student create(@RequestPart("student") StudentCreateDto student,
                          @RequestPart(value = "photo", required = false) MultipartFile photo) {
        return studentService.create(student, photo);
    }
}
