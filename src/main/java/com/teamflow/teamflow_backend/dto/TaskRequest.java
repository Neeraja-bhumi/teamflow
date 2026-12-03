
package com.teamflow.teamflow_backend.dto;

import jakarta.validation.constraints.FutureOrPresent;
import java.time.LocalDate;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
public class TaskRequest {
    @NotBlank(message = "Task name is required!")
    private String taskName;
    private String description;
    @Pattern(
    regexp = "TODO|IN_PROGRESS|DONE",
    message = "Status must be TODO, IN_PROGRESS, or DONE!"
)
private String status;
    @Pattern(
    regexp = "LOW|MEDIUM|HIGH",
    message = "Priority must be LOW, MEDIUM, or HIGH!"
)
    private String priority;
    @FutureOrPresent(message = "Due date cannot be in the past!")
    private LocalDate dueDate;
    @Positive(message = "Assigned user ID must be a positive number!")
    private Long assignedToUserId;

    public TaskRequest() {
    }

    public String getTaskName() {
        return taskName;
    }

    public void setTaskName(String taskName) {
        this.taskName = taskName;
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

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }
    public Long getAssignedToUserId() {
        return assignedToUserId;
   }

   public void setAssignedToUserId(Long assignedToUserId) {
        this.assignedToUserId = assignedToUserId;
   }
}

