
package com.teamflow.teamflow_backend.repository;

import com.teamflow.teamflow_backend.entity.Task;
import com.teamflow.teamflow_backend.entity.Project;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByProject(Project project);
    List<Task> findByProjectAndAssignedTo_Id(
        Project project, Long userId);

    Optional<Task> findByIdAndProject(Long id, Project project);
}

