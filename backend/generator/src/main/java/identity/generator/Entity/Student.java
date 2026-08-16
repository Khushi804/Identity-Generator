package identity.generator.Entity;

import identity.generator.ENUM.StudentSource;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "student")
@Getter
@Setter
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "school_id")
    private School school;

    private String enrollNo;
    private String rollNo;
    private String name;

    private LocalDate dob;
    private String phone;
    private String address;
    private String photoUrl;

    private String medium;     // "ENGLISH" etc
    private String standard;   // "FIRST", "PLAYGROUP", "LEFT" etc
    private String division;   // "A","B","C","D"

    private String academicYear;

    @Enumerated(EnumType.STRING)
    private StudentSource source; // MANUAL, EXCEL


}

