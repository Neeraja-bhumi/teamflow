
package com.teamflow.teamflow_backend.controller;

import com.teamflow.teamflow_backend.dto.ProjectRequest;
import com.teamflow.teamflow_backend.dto.ProjectResponse;
import com.teamflow.teamflow_backend.entity.Project;
import com.teamflow.teamflow_backend.entity.User;
import com.teamflow.teamflow_backend.repository.UserRepository;
import com.teamflow.teamflow_backend.service.ProjectService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectService projectService;
    private final UserRepository userRepository;

    public ProjectController(
            ProjectService projectService,
            UserRepository userRepository) {

        this.projectService = projectService;
        this.userRepository = userRepository;
    }

    // CREATE PROJECT
    @PostMapping
    public ResponseEntity<ProjectResponse> createProject(
            @Valid @RequestBody ProjectRequest request,
            Principal principal) {

        User owner = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        Project project = new Project();

        project.setProjectName(request.getProjectName());
        project.setDescription(request.getDescription());

        if (request.getStatus() != null) {
            project.setStatus(request.getStatus());
        }

        if (request.getProgress() != null) {
            project.setProgress(request.getProgress());
        }

        project.setDueDate(request.getDueDate());

        Project savedProject = projectService.createProject(project, owner);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new ProjectResponse(savedProject));
    }

    // GET ALL PROJECTS OF LOGGED-IN USER
    @GetMapping
    public ResponseEntity<List<ProjectResponse>> getMyProjects(
            Principal principal) {

        User owner = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        List<ProjectResponse> projects = projectService
                .getUserProjects(owner)
                .stream()
                .map(ProjectResponse::new)
                .toList();

        return ResponseEntity.ok(projects);
    }

    // GET A SINGLE PROJECT BY ID
    @GetMapping("/{id}")
    public ResponseEntity<ProjectResponse> getProjectById(
            @PathVariable Long id,
            Principal principal) {

        User owner = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        Project project = projectService.getProjectById(id, owner);

        return ResponseEntity.ok(new ProjectResponse(project));
    }

    // UPDATE PROJECT
    @PutMapping("/{id}")
    public ResponseEntity<ProjectResponse> updateProject(
            @PathVariable Long id,
            @Valid @RequestBody ProjectRequest request,
            Principal principal) {

        User owner = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        Project updatedProject = new Project();

        updatedProject.setProjectName(request.getProjectName());
        updatedProject.setDescription(request.getDescription());
        updatedProject.setStatus(request.getStatus());
        updatedProject.setProgress(request.getProgress());
        updatedProject.setDueDate(request.getDueDate());

        Project savedProject = projectService.updateProject(
                id, updatedProject, owner);

        return ResponseEntity.ok(new ProjectResponse(savedProject));
    }

    // DELETE PROJECT
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProject(
            @PathVariable Long id,
            Principal principal) {

        User owner = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        projectService.deleteProject(id, owner);

        return ResponseEntity.ok("Project deleted successfully!");
    }
}
