package com.teamflow.teamflow_backend.controller;

import com.teamflow.teamflow_backend.entity.Project;
import com.teamflow.teamflow_backend.entity.ProjectMember;
import com.teamflow.teamflow_backend.entity.User;
import com.teamflow.teamflow_backend.repository.ProjectRepository;
import com.teamflow.teamflow_backend.repository.UserRepository;
import com.teamflow.teamflow_backend.service.ProjectMemberService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/projects/{projectId}/members")
public class ProjectMemberController {

    private final ProjectMemberService memberService;
    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public ProjectMemberController(
            ProjectMemberService memberService,
            ProjectRepository projectRepository,
            UserRepository userRepository) {

        this.memberService = memberService;
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
    }

    private Project getOwnedProject(Long projectId, Principal principal) {

        User owner = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        return projectRepository.findByIdAndOwner(projectId, owner)
                .orElseThrow(() -> new RuntimeException("Project not found!"));
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> addMember(
            @PathVariable Long projectId,
            @RequestBody Map<String, Long> request,
            Principal principal) {

        Project project = getOwnedProject(projectId, principal);

       Long userId = request.get("userId");

        if (userId == null) {
           throw new RuntimeException("User ID is required!");
       }

      if (userId <= 0) {
           throw new RuntimeException("User ID must be greater than zero!");
     }

        User user = userRepository.findById(userId)
        .orElseThrow(() -> new RuntimeException("User not found!"));
        if (user.getId().equals(project.getOwner().getId())) {
                throw new RuntimeException(
            "Project owner cannot be added as a member!");
    }

        memberService.addMember(project, user);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of("message", "Project member added successfully!"));
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getMembers(
            @PathVariable Long projectId,
            Principal principal) {

        Project project = getOwnedProject(projectId, principal);

        List<Map<String, Object>> members = memberService
                .getProjectMembers(project)
                .stream()
                .map(member -> Map.<String, Object>of(
                        "userId", member.getUser().getId(),
                        "fullName", member.getUser().getFullName(),
                        "email", member.getUser().getEmail()
                ))
                .toList();

        return ResponseEntity.ok(members);
    }
    // Remove a project member
@DeleteMapping("/{userId}")
public ResponseEntity<String> removeMember(
        @PathVariable Long projectId,
        @PathVariable Long userId,
        Principal principal) {

    Project project = getOwnedProject(projectId, principal);

    memberService.removeMember(project, userId);

    return ResponseEntity.ok(
            "Project member removed successfully!");
}
}