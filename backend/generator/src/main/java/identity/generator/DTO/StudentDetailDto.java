package identity.generator.DTO;

import java.time.LocalDate;

public record StudentDetailDto(Long id, String enrollNo, String rollNo, String name,
                               LocalDate dob, String phone, String address, String photoUrl,
                               String medium, String standard, String division,
                               // school fields flattened in
                               String schoolName, String affiliationNo, String schoolAddress,
                               String phone1, String phone2, String logoUrl, String academicYear) {
}
