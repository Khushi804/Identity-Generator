package identity.generator.Repo;

import identity.generator.Entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepo extends JpaRepository<Student, Long> {
    List<Student> findBySchoolIdAndMediumAndStandardAndDivision(
            Long schoolId, String medium, String standard, String division);

    List<Student> findByIdIn(List<Long> ids);
}
