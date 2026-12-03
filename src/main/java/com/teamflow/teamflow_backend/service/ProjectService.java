
package com.teamflow.teamflow_backend.service;

import com.teamflow.teamflow_backend.entity.Project;
import com.teamflow.teamflow_backend.entity.User;
import com.teamflow.teamflow_backend.repository.ProjectRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    // CREATE PROJECT
    public Project createProject(Project project, User owner) {

        project.setOwner(owner);

        return projectRepository.save(project);
    }

    // GET ALL PROJECTS OF A USER
    public List<Project> getUserProjects(User owner) {

        return projectRepository.findByOwner(owner);
    }

    // GET PROJECT BY ID
    public Project getProjectById(Long id, User owner) {

        return projectRepository.findByIdAndOwner(id, owner)
                .orElseThrow(() ->
                        new RuntimeException("Project not found!"));
    }

    // UPDATE PROJECT
    public Project updateProject(
            Long projectId,
            Project updatedProject,
            User owner) {

        Project existingProject = projectRepository
                .findByIdAndOwner(projectId, owner)
                .orElseThrow(() ->
                        new RuntimeException("Project not found!"));

        existingProject.setProjectName(updatedProject.getProjectName());
        existingProject.setDescription(updatedProject.getDescription());
        existingProject.setStatus(updatedProject.getStatus());
        existingProject.setProgress(updatedProject.getProgress());
        existingProject.setDueDate(updatedProject.getDueDate());

        return projectRepository.save(existingProject);
    }

    // DELETE PROJECT
    public void deleteProject(Long projectId, User owner) {

        Project project = projectRepository
                .findByIdAndOwner(projectId, owner)
                .orElseThrow(() ->
                        new RuntimeException("Project not found!"));

        projectRepository.delete(project);
    }
}
