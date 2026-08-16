package identity.generator.DTO;

import java.time.LocalDate;

public record   StudentListItemDto(Long id, String rollNo, String enrollNo, String name,
                                 String photoUrl, LocalDate dob) {
}
