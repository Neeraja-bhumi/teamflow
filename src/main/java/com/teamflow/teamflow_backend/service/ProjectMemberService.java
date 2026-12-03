
package com.teamflow.teamflow_backend.service;

import com.teamflow.teamflow_backend.entity.Project;
import com.teamflow.teamflow_backend.entity.ProjectMember;
import com.teamflow.teamflow_backend.entity.User;
import com.teamflow.teamflow_backend.repository.ProjectMemberRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectMemberService {

    private final ProjectMemberRepository memberRepository;
    private final TaskService taskService;

    public ProjectMemberService(
            ProjectMemberRepository memberRepository,
            TaskService taskService) {

        this.memberRepository = memberRepository;
        this.taskService = taskService;
    }

    public ProjectMember addMember(Project project, User user) {

        if (memberRepository.existsByProjectAndUser(project, user)) {
            throw new RuntimeException("User is already a project member!");
        }

        ProjectMember member = new ProjectMember();
        member.setProject(project);
        member.setUser(user);

        return memberRepository.save(member);
    }

    public List<ProjectMember> getProjectMembers(Project project) {
        return memberRepository.findByProject(project);
    }

    @Transactional
    public void removeMember(Project project, Long userId) {

        ProjectMember member = memberRepository
                .findByProjectAndUser_Id(project, userId)
                .orElseThrow(() ->
                        new RuntimeException("Project member not found!"));

        taskService.unassignTasksFromMember(project, userId);

        memberRepository.delete(member);
    }
}
