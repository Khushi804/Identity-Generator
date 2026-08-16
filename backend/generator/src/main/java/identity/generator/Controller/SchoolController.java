package identity.generator.Controller;

import identity.generator.DTO.SchoolCreateDto;
import identity.generator.Entity.School;
import identity.generator.Service.SchoolService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/schools")
@CrossOrigin("http://localhost:5173")
@RequiredArgsConstructor
public class SchoolController {

    private final SchoolService schoolService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public School create(@RequestPart("school") SchoolCreateDto dto,
                         @RequestPart(value = "logo", required = false) MultipartFile logo,
                         @RequestPart(value = "signature", required = false) MultipartFile signature) {
        return schoolService.save(dto, logo, signature);
    }

    @GetMapping("/{id}")
    public School get(@PathVariable Long id) {
        return schoolService.get(id);
    }

    @GetMapping
    public List<School> list() {
        return schoolService.list();
    }



}