package identity.generator.Repo;

import identity.generator.Entity.School;
import identity.generator.Entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SchoolRepo extends JpaRepository<School , Long > {

}
