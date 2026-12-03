
import { useEffect, useState } from "react";
import API, { PROJECT_API, TASK_API } from "./api";
import "./TeamMembers.css";

function TeamMembers() {
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [members, setMembers] = useState([]);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [membersLoading, setMembersLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  const selectedProject = projects.find(
    (project) => String(project.id) === String(selectedProjectId)
  );

  const fetchProjects = async () => {
    try {
      const response = await PROJECT_API.get("");
      const projectList = response.data || [];

      setProjects(projectList);

      if (projectList.length > 0) {
        setSelectedProjectId(String(projectList[0].id));
      } else {
        setSelectedProjectId("");
        setMembers([]);
      }
    } catch (error) {
      setMessage("Unable to load projects. Please log in again.");
    }
  };

  const fetchMembers = async (projectId) => {
    if (!projectId) {
      setMembers([]);
      return;
    }

    try {
      setMembersLoading(true);
      const response = await TASK_API.get(`/${projectId}/members`);
      setMembers(response.data || []);
    } catch (error) {
      setMembers([]);
      setMessage("Unable to load team members.");
    } finally {
      setMembersLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    fetchMembers(selectedProjectId);
  }, [selectedProjectId]);

  const handleAddMember = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!email.trim() || !selectedProjectId) {
      setMessage("Enter an email address and select a project.");
      return;
    }

    setLoading(true);

    try {
      const userResponse = await API.get("/search", {
        params: { email: email.trim() },
      });

      await TASK_API.post(`/${selectedProjectId}/members`, {
        userId: userResponse.data.userId,
      });

      setMessage("Team member added successfully!");
      setEmail("");
      setShowAddForm(false);
      await fetchMembers(selectedProjectId);
    } catch (error) {
      const errorData = error.response?.data;

      setMessage(
        typeof errorData === "string"
          ? errorData
          : errorData?.message ||
            "Unable to add member. Check the email address."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveMember = async (userId) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this member?"
    );

    if (!confirmed) return;

    try {
      await TASK_API.delete(
        `/${selectedProjectId}/members/${userId}`
      );

      setMessage("Team member removed successfully!");
      await fetchMembers(selectedProjectId);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to remove team member."
      );
    }
  };

  const getInitials = (fullName) => {
    return (fullName || "User")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("");
  };

  return (
    <div className="team-page">
      <header className="team-topbar">
        <div className="team-brand">
          <span className="team-brand-icon">T</span>
          <span>TeamFlow</span>
        </div>

        <div className="team-topbar-right">
          <span>Team Workspace</span>
        </div>
      </header>

      <main className="team-main">
        <section className="team-page-heading">
          <div>
            <h1>Team Members</h1>
            <p>
              Manage your team and collaborate on your projects.
            </p>
          </div>

          <button
            className="team-add-button"
            type="button"
            onClick={() => {
              setShowAddForm(!showAddForm);
              setMessage("");
            }}
            disabled={!selectedProjectId}
          >
            <span>+</span>
            Add Team Member
          </button>
        </section>

        <section className="team-project-toolbar">
          <div className="team-project-selector">
            <label htmlFor="team-project">Select Project</label>

            <select
              id="team-project"
              value={selectedProjectId}
              onChange={(event) => {
                setSelectedProjectId(event.target.value);
                setMessage("");
                setShowAddForm(false);
              }}
            >
              {projects.length === 0 && (
                <option value="">No projects available</option>
              )}

              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.projectName}
                </option>
              ))}
            </select>
          </div>

          {selectedProject && (
            <div className="team-selected-project">
              <span className="team-project-dot"></span>
              Project: <strong>{selectedProject.projectName}</strong>
            </div>
          )}
        </section>

        {message && (
          <div className="team-message">
            <span>{message}</span>
            <button
              type="button"
              onClick={() => setMessage("")}
              aria-label="Close message"
            >
              ×
            </button>
          </div>
        )}

        {showAddForm && (
          <section className="team-add-panel">
            <div className="team-add-panel-heading">
              <div>
                <h2>Add a Team Member</h2>
                <p>
                  Enter the email address of an already registered user.
                </p>
              </div>

              <button
                type="button"
                className="team-close-button"
                onClick={() => setShowAddForm(false)}
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddMember}>
              <div className="team-form-field">
                <label htmlFor="member-email">Email Address</label>
                <input
                  id="member-email"
                  type="email"
                  placeholder="Enter registered user's email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>

              <div className="team-form-actions">
                <button
                  type="submit"
                  className="team-submit-button"
                  disabled={loading}
                >
                  {loading ? "Adding..." : "Add Member"}
                </button>

                <button
                  type="button"
                  className="team-cancel-button"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="team-members-section">
          <div className="team-members-heading">
            <div>
              <h2>Project Members</h2>
              <p>
                Current team assigned to the selected project.
              </p>
            </div>

            <span className="team-member-count">
              {members.length}{" "}
              {members.length === 1 ? "Member" : "Members"}
            </span>
          </div>

          {projects.length === 0 ? (
            <div className="team-empty-state">
              <div className="team-empty-icon">⌂</div>
              <h3>No projects available</h3>
              <p>
                Create a project first to start adding team members.
              </p>
            </div>
          ) : membersLoading ? (
            <div className="team-empty-state">
              <p>Loading team members...</p>
            </div>
          ) : members.length === 0 ? (
            <div className="team-empty-state">
              <div className="team-empty-icon">♧</div>
              <h3>No team members yet</h3>
              <p>
                Add registered users to collaborate on this project.
              </p>
              <button
                type="button"
                className="team-empty-button"
                onClick={() => setShowAddForm(true)}
              >
                + Add First Member
              </button>
            </div>
          ) : (
            <div className="team-member-list">
              {members.map((member) => (
                <article
                  className="team-member-card"
                  key={member.userId}
                >
                  <div className="team-member-identity">
                    <div className="team-avatar">
                      {getInitials(member.fullName)}
                    </div>

                    <div className="team-member-name">
                      <h3>{member.fullName}</h3>
                      <span>Project Member</span>
                    </div>
                  </div>

                  <div className="team-member-contact">
                    <span className="team-detail-label">
                      Contact
                    </span>
                    <p>{member.email}</p>
                  </div>

                  <div className="team-member-project">
                    <span className="team-detail-label">
                      Assigned Project
                    </span>
                    <span className="team-project-badge">
                      {selectedProject?.projectName}
                    </span>
                  </div>

                  <div className="team-member-role">
                    <span className="team-detail-label">
                      Role
                    </span>
                    <span className="team-role-badge">
                      Member
                    </span>
                  </div>

                  <div className="team-member-actions">
                    <button
                      type="button"
                      className="team-remove-button"
                      onClick={() =>
                        handleRemoveMember(member.userId)
                      }
                      title="Remove member"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default TeamMembers;
