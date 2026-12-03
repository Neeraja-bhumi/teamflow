
package com.teamflow.teamflow_backend.repository;
import java.util.Optional;

import com.teamflow.teamflow_backend.entity.Project;
import com.teamflow.teamflow_backend.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long> {

    List<Project> findByOwner(User owner);
    Optional<Project> findByIdAndOwner(Long id, User owner);
}
