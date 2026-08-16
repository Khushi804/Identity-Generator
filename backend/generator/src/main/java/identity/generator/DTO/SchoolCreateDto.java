package identity.generator.DTO;

public record SchoolCreateDto( Long id,
                               String name,
                               String affiliationNo,
                               String address,
                               String phone1,
                               String phone2,
                               String academicYear) {
}
