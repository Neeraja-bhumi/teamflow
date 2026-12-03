
package com.teamflow.teamflow_backend.controller;

import com.teamflow.teamflow_backend.dto.TaskRequest;
import com.teamflow.teamflow_backend.dto.TaskResponse;
import com.teamflow.teamflow_backend.entity.Project;
import com.teamflow.teamflow_backend.entity.Task;
import com.teamflow.teamflow_backend.entity.User;
import com.teamflow.teamflow_backend.repository.ProjectMemberRepository;
import com.teamflow.teamflow_backend.repository.ProjectRepository;
import com.teamflow.teamflow_backend.repository.UserRepository;
import com.teamflow.teamflow_backend.service.TaskService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/projects/{projectId}/tasks")
public class TaskController {

    private final TaskService taskService;
    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;
    private final ProjectMemberRepository projectMemberRepository;

    public TaskController(
            TaskService taskService,
            ProjectRepository projectRepository,
            UserRepository userRepository,
            ProjectMemberRepository projectMemberRepository) {

        this.taskService = taskService;
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
        this.projectMemberRepository = projectMemberRepository;
    }

    // Verify project ownership
    private Project getOwnedProject(Long projectId, Principal principal) {

        User owner = userRepository.findByEmail(principal.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found!"));

        return projectRepository.findByIdAndOwner(projectId, owner)
                .orElseThrow(() ->
                        new RuntimeException("Project not found!"));
    }

    // CREATE TASK
    @PostMapping
    public ResponseEntity<TaskResponse> createTask(
            @PathVariable Long projectId,
            @Valid @RequestBody TaskRequest request,
            Principal principal) {

        Project project = getOwnedProject(projectId, principal);

        Task task = new Task();

        task.setTaskName(request.getTaskName());
        task.setDescription(request.getDescription());

        if (request.getStatus() != null) {
            task.setStatus(request.getStatus());
        }

        if (request.getPriority() != null) {
            task.setPriority(request.getPriority());
        }

        task.setDueDate(request.getDueDate());

        // Assign task to a project member
        if (request.getAssignedToUserId() != null) {

            User assignedUser = userRepository
                    .findById(request.getAssignedToUserId())
                    .orElseThrow(() ->
                            new RuntimeException("Assigned user not found!"));

            if (!assignedUser.getId().equals(project.getOwner().getId())
                    && !projectMemberRepository.existsByProjectAndUser(
                            project, assignedUser)) {

                throw new RuntimeException(
                        "User is not a member of this project!");
            }

            task.setAssignedTo(assignedUser);
        }

        Task savedTask = taskService.createTask(task, project);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new TaskResponse(savedTask));
    }

    // GET ALL PROJECT TASKS
    @GetMapping
    public ResponseEntity<List<TaskResponse>> getProjectTasks(
            @PathVariable Long projectId,
            Principal principal) {

        Project project = getOwnedProject(projectId, principal);

        List<TaskResponse> tasks = taskService
                .getProjectTasks(project)
                .stream()
                .map(TaskResponse::new)
                .toList();

        return ResponseEntity.ok(tasks);
    }

    // UPDATE TASK
    @PutMapping("/{taskId}")
    public ResponseEntity<TaskResponse> updateTask(
            @PathVariable Long projectId,
            @PathVariable Long taskId,
            @Valid @RequestBody TaskRequest request,
            Principal principal) {

        Project project = getOwnedProject(projectId, principal);

        Task updatedTask = new Task();

        updatedTask.setTaskName(request.getTaskName());
        updatedTask.setDescription(request.getDescription());

        // Preserve existing status when omitted
        if (request.getStatus() != null) {
            updatedTask.setStatus(request.getStatus());
        } else {
            updatedTask.setStatus(null);
        }

        // Preserve existing priority when omitted
        if (request.getPriority() != null) {
            updatedTask.setPriority(request.getPriority());
        } else {
            updatedTask.setPriority(null);
        }

        updatedTask.setDueDate(request.getDueDate());

        // Reassign task only when an assignee ID is supplied
        if (request.getAssignedToUserId() != null) {

            User assignedUser = userRepository
                    .findById(request.getAssignedToUserId())
                    .orElseThrow(() ->
                            new RuntimeException("Assigned user not found!"));

            if (!assignedUser.getId().equals(project.getOwner().getId())
                    && !projectMemberRepository.existsByProjectAndUser(
                            project, assignedUser)) {

                throw new RuntimeException(
                        "User is not a member of this project!");
            }

            updatedTask.setAssignedTo(assignedUser);
        }

        Task savedTask = taskService.updateTask(
                taskId, updatedTask, project);

        return ResponseEntity.ok(new TaskResponse(savedTask));
    }

    // DELETE TASK
    @DeleteMapping("/{taskId}")
    public ResponseEntity<String> deleteTask(
            @PathVariable Long projectId,
            @PathVariable Long taskId,
            Principal principal) {

        Project project = getOwnedProject(projectId, principal);

        taskService.deleteTask(taskId, project);

        return ResponseEntity.ok(
                "Task deleted successfully!");
    }
}
