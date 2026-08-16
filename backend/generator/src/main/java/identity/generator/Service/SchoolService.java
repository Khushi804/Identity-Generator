package identity.generator.Service;

import identity.generator.DTO.SchoolCreateDto;
import identity.generator.Entity.School;
import identity.generator.Repo.SchoolRepo;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SchoolService {

    private final SchoolRepo schoolRepository;
    private final FileStorageService fileStorageService;



    public List<School> list() {
        return schoolRepository.findAll();
    }

    public School save(SchoolCreateDto dto, MultipartFile logo, MultipartFile signature) {
        School school = (dto.id() != null)
                ? schoolRepository.findById(dto.id())
                .orElseThrow(() -> new EntityNotFoundException("School not found: " + dto.id()))
                : new School();

        school.setName(dto.name());
        school.setAffiliationNo(dto.affiliationNo());
        school.setAddress(dto.address());
        school.setPhone1(dto.phone1());
        school.setPhone2(dto.phone2());
        school.setAcademicYear(dto.academicYear());

        if (logo != null && !logo.isEmpty()) {
            school.setLogoUrl(fileStorageService.store(logo));
        }
        if (signature != null && !signature.isEmpty()) {
            school.setPrincipalSignatureUrl(fileStorageService.store(signature));
        }

        return schoolRepository.save(school);
    }

    public School get(Long id) {
        return schoolRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("School not found: " + id));
    }
}