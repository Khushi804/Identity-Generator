package identity.generator.DTO;



import java.time.LocalDate;

public record StudentCreateDto(
        Long schoolId,
        String enrollNo,
        String rollNo,
        String name,
        LocalDate dob,
        String phone,
        String address,
        String medium,
        String standard,
        String division,
        String academicYear
) {}
