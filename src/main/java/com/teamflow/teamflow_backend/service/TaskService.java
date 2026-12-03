
package com.teamflow.teamflow_backend.service;

import com.teamflow.teamflow_backend.entity.Task;
import com.teamflow.teamflow_backend.entity.Project;
import com.teamflow.teamflow_backend.repository.TaskRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // Create a task
    public Task createTask(Task task, Project project) {

        task.setProject(project);

        return taskRepository.save(task);
    }

    // Get all tasks belonging to a project
    public List<Task> getProjectTasks(Project project) {

        return taskRepository.findByProject(project);
    }

    // Update a task
    public Task updateTask(
            Long taskId,
            Task updatedTask,
            Project project) {

        Task existingTask = taskRepository
                .findByIdAndProject(taskId, project)
                .orElseThrow(() ->
                        new RuntimeException("Task not found!"));

        existingTask.setTaskName(updatedTask.getTaskName());
        existingTask.setDescription(updatedTask.getDescription());
        if (updatedTask.getStatus() != null) {
    existingTask.setStatus(updatedTask.getStatus());
}

if (updatedTask.getPriority() != null) {
    existingTask.setPriority(updatedTask.getPriority());
}
        existingTask.setDueDate(updatedTask.getDueDate());
        if (updatedTask.getAssignedTo() != null) {
       existingTask.setAssignedTo(updatedTask.getAssignedTo());
    }

        return taskRepository.save(existingTask);
    }

    // Delete a task
    public void deleteTask(Long taskId, Project project) {

        Task task = taskRepository
                .findByIdAndProject(taskId, project)
                .orElseThrow(() ->
                        new RuntimeException("Task not found!"));

        taskRepository.delete(task);
    }

    // Unassign tasks when a project member is removed
    public void unassignTasksFromMember(Project project, Long userId) {

        List<Task> tasks = taskRepository
                .findByProjectAndAssignedTo_Id(project, userId);

        for (Task task : tasks) {
            task.setAssignedTo(null);
        }

        taskRepository.saveAll(tasks);
    }
}
