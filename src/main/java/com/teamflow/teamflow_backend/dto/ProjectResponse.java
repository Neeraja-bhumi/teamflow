package com.teamflow.teamflow_backend.dto;

import com.teamflow.teamflow_backend.entity.Project;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class ProjectResponse {

    private Long id;
    private String projectName;
    private String description;
    private String status;
    private Integer progress;
    private LocalDate dueDate;
    private LocalDateTime createdAt;
    private String ownerEmail;

    public ProjectResponse(Project project) {
        this.id = project.getId();
        this.projectName = project.getProjectName();
        this.description = project.getDescription();
        this.status = project.getStatus();
        this.progress = project.getProgress();
        this.dueDate = project.getDueDate();
        this.createdAt = project.getCreatedAt();
        this.ownerEmail = project.getOwner().getEmail();
    }

    public Long getId() {
        return id;
    }

    public String getProjectName() {
        return projectName;
    }

    public String getDescription() {
        return description;
    }

    public String getStatus() {
        return status;
    }

    public Integer getProgress() {
        return progress;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public String getOwnerEmail() {
        return ownerEmail;
    }
}