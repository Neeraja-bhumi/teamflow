package com.teamflow.teamflow_backend.dto;

import java.time.LocalDate;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.FutureOrPresent;

public class ProjectRequest {

    @NotBlank(message = "Project name is required!")
    private String projectName;
    private String description;
    @Pattern(
    regexp = "PLANNING|IN_PROGRESS|COMPLETED",
    message = "Status must be PLANNING, IN_PROGRESS, or COMPLETED!"
)
private String status;
    @Min(value = 0, message = "Progress must be a non-negative number!")
    @Max(value = 100, message = "Progress must be a number between 0 and 100!")
    private Integer progress;
    @FutureOrPresent(message = "Due date cannot be in the past!")
    private LocalDate dueDate;

    public ProjectRequest() {
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Integer getProgress() {
        return progress;
    }

    public void setProgress(Integer progress) {
        this.progress = progress;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }
}