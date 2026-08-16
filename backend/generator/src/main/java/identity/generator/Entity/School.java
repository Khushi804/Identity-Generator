package identity.generator.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "school")
@Setter
@Getter
public class School {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String affiliationNo;
    private String address;
    private String phone1;
    private String phone2;
    private String logoUrl;
    private String academicYear;
    private String principalSignatureUrl;

}