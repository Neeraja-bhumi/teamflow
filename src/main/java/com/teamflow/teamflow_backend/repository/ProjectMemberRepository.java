package com.teamflow.teamflow_backend.repository;

import com.teamflow.teamflow_backend.entity.ProjectMember;
import com.teamflow.teamflow_backend.entity.Project;
import com.teamflow.teamflow_backend.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProjectMemberRepository
        extends JpaRepository<ProjectMember, Long> {

    List<ProjectMember> findByProject(Project project);

    Optional<ProjectMember> findByProjectAndUser(
            Project project, User user);
    Optional<ProjectMember> findByProjectAndUser_Id(
        Project project, Long userId);

    boolean existsByProjectAndUser(Project project, User user);
}