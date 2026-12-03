
import { useEffect, useState } from "react";
import { PROJECT_API } from "./api";
import "./Projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [message, setMessage] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [activeFilter, setActiveFilter] = useState("ALL");

  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");

  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editProjectName, setEditProjectName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editStatus, setEditStatus] = useState("PLANNING");
  const [editProgress, setEditProgress] = useState(0);
  const [editDueDate, setEditDueDate] = useState("");

  const fetchProjects = async () => {
    try {
      const response = await PROJECT_API.get("");
      setProjects(response.data || []);
    } catch (error) {
      setMessage("Unable to load projects. Please log in again.");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreateProject = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      await PROJECT_API.post("", {
        projectName,
        description,
      });

      setProjectName("");
      setDescription("");
      setShowCreateForm(false);
      setActiveFilter("ALL");
      setMessage("Project created successfully!");
      await fetchProjects();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to create project."
      );
    }
  };

  const handleDeleteProject = async (projectId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      await PROJECT_API.delete(`/${projectId}`);
      setMessage("Project deleted successfully!");
      await fetchProjects();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete project."
      );
    }
  };

  const startEditing = (project) => {
    setEditingProjectId(project.id);
    setEditProjectName(project.projectName || "");
    setEditDescription(project.description || "");
    setEditStatus(project.status || "PLANNING");
    setEditProgress(project.progress ?? 0);
    setEditDueDate(project.dueDate || "");
    setMessage("");
  };

  const cancelEditing = () => {
    setEditingProjectId(null);
  };

  const handleUpdateProject = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      await PROJECT_API.put(`/${editingProjectId}`, {
        projectName: editProjectName,
        description: editDescription,
        status: editStatus,
        progress: Number(editProgress),
        dueDate: editDueDate || null,
      });

      setEditingProjectId(null);
      setMessage("Project updated successfully!");
      await fetchProjects();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to update project."
      );
    }
  };

  const getStatusLabel = (status) => {
    if (status === "IN_PROGRESS") return "In Progress";
    if (status === "COMPLETED") return "Completed";
    return "Planning";
  };

  const getStatusClass = (status) => {
    if (status === "COMPLETED") return "project-status-completed";
    if (status === "IN_PROGRESS") return "project-status-progress";
    return "project-status-planning";
  };

  const getProgress = (progress) =>
    Math.min(100, Math.max(0, Number(progress) || 0));

  const activeProjects = projects.filter(
    (project) => project.status === "IN_PROGRESS"
  ).length;

  const completedProjects = projects.filter(
    (project) => project.status === "COMPLETED"
  ).length;

  const planningProjects = projects.filter(
    (project) => project.status === "PLANNING" || !project.status
  ).length;

  const filteredProjects =
    activeFilter === "ALL"
      ? projects
      : projects.filter((project) => project.status === activeFilter);

  const projectGroups =
    activeFilter === "ALL"
      ? [
          {
            status: "IN_PROGRESS",
            title: "In Progress",
            projects: filteredProjects.filter(
              (project) => project.status === "IN_PROGRESS"
            ),
          },
          {
            status: "COMPLETED",
            title: "Completed",
            projects: filteredProjects.filter(
              (project) => project.status === "COMPLETED"
            ),
          },
          {
            status: "PLANNING",
            title: "Planning",
            projects: filteredProjects.filter(
              (project) =>
                project.status === "PLANNING" || !project.status
            ),
          },
        ]
      : [
          {
            status: activeFilter,
            title:
              activeFilter === "IN_PROGRESS"
                ? "In Progress"
                : getStatusLabel(activeFilter),
            projects: filteredProjects,
          },
        ];

  return (
    <div className="projects-page">
      <header className="projects-topbar">
        <div className="projects-brand">
          <span className="projects-brand-mark">T</span>
          <span>TeamFlow</span>
        </div>

        <div className="projects-topbar-spacer" />

        <div className="projects-topbar-label">Project Workspace</div>
      </header>

      <main className="projects-main">
        <div className="projects-page-heading">
          <div>
            <h1>Projects</h1>
            <p>Organize your work and keep track of your progress.</p>
          </div>

          <button
            className="projects-add-button"
            type="button"
            onClick={() => {
              setShowCreateForm(!showCreateForm);
              setMessage("");
            }}
          >
            <span>＋</span> Add Project
          </button>
        </div>

        <section className="projects-statistics">
          <div className="projects-stat">
            <span>Total Projects</span>
            <strong>{projects.length}</strong>
          </div>

          <span className="projects-stat-dot" />

          <div className="projects-stat">
            <span>In Progress</span>
            <strong>{activeProjects}</strong>
          </div>

          <span className="projects-stat-dot" />

          <div className="projects-stat">
            <span>Completed</span>
            <strong>{completedProjects}</strong>
          </div>
        </section>

        <div className="projects-filter-row">
          <div className="projects-filter-tabs">
            <button
              type="button"
              className={activeFilter === "ALL" ? "active" : ""}
              onClick={() => setActiveFilter("ALL")}
            >
              All Projects
              <span>{projects.length}</span>
            </button>

            <button
              type="button"
              className={
                activeFilter === "IN_PROGRESS" ? "active" : ""
              }
              onClick={() => setActiveFilter("IN_PROGRESS")}
            >
              In Progress
              <span>{activeProjects}</span>
            </button>

            <button
              type="button"
              className={activeFilter === "COMPLETED" ? "active" : ""}
              onClick={() => setActiveFilter("COMPLETED")}
            >
              Completed
              <span>{completedProjects}</span>
            </button>
          </div>

          <span className="projects-total-label">
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </span>
        </div>

        {message && (
          <div className="projects-message">
            <span>{message}</span>
            <button type="button" onClick={() => setMessage("")}>
              ×
            </button>
          </div>
        )}

        {showCreateForm && (
          <section className="projects-form-panel">
            <div className="projects-form-heading">
              <div>
                <h2>Add a New Project</h2>
                <p>Enter the basic details for your project.</p>
              </div>

              <button
                type="button"
                className="projects-close-button"
                onClick={() => setShowCreateForm(false)}
              >
                ×
              </button>
            </div>

            <form
              className="projects-form-grid"
              onSubmit={handleCreateProject}
            >
              <div className="projects-field">
                <label>Project Name</label>
                <input
                  type="text"
                  placeholder="Enter project name"
                  value={projectName}
                  onChange={(event) =>
                    setProjectName(event.target.value)
                  }
                  required
                />
              </div>

              <div className="projects-field">
                <label>Description</label>
                <input
                  type="text"
                  placeholder="Describe your project"
                  value={description}
                  onChange={(event) =>
                    setDescription(event.target.value)
                  }
                  required
                />
              </div>

              <div className="projects-form-actions">
                <button className="projects-save-button" type="submit">
                  Create Project
                </button>
                <button
                  className="projects-cancel-button"
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {projects.length === 0 ? (
          <div className="projects-empty-state">
            <div className="projects-empty-icon">▦</div>
            <h2>No projects yet</h2>
            <p>
              Create your first project to get started with TeamFlow.
            </p>
            <button
              type="button"
              className="projects-add-button"
              onClick={() => setShowCreateForm(true)}
            >
              ＋ Add Project
            </button>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="projects-empty-state projects-filter-empty">
            <h2>No {getStatusLabel(activeFilter).toLowerCase()} projects</h2>
            <p>There are no projects in this category right now.</p>
            <button
              type="button"
              className="projects-reset-filter"
              onClick={() => setActiveFilter("ALL")}
            >
              View All Projects
            </button>
          </div>
        ) : (
          <div className="projects-groups">
            {projectGroups.map(
              (group) =>
                group.projects.length > 0 && (
                  <section
                    className="projects-group"
                    key={group.status}
                  >
                    <div className="projects-group-heading">
                      <h2>{group.title}</h2>
                      <span>{group.projects.length}</span>
                    </div>

                    <div className="projects-card-grid">
                      {group.projects.map((project) => {
                        const progress = getProgress(project.progress);

                        return (
                          <article
                            className="projects-project-card"
                            key={project.id}
                          >
                            {editingProjectId === project.id ? (
                              <form
                                className="projects-edit-form"
                                onSubmit={handleUpdateProject}
                              >
                                <h3>Edit Project</h3>

                                <div className="projects-field">
                                  <label>Project Name</label>
                                  <input
                                    type="text"
                                    value={editProjectName}
                                    onChange={(event) =>
                                      setEditProjectName(event.target.value)
                                    }
                                    required
                                  />
                                </div>

                                <div className="projects-field">
                                  <label>Description</label>
                                  <input
                                    type="text"
                                    value={editDescription}
                                    onChange={(event) =>
                                      setEditDescription(event.target.value)
                                    }
                                  />
                                </div>

                                <div className="projects-field">
                                  <label>Status</label>
                                  <select
                                    value={editStatus}
                                    onChange={(event) =>
                                      setEditStatus(event.target.value)
                                    }
                                  >
                                    <option value="PLANNING">Planning</option>
                                    <option value="IN_PROGRESS">
                                      In Progress
                                    </option>
                                    <option value="COMPLETED">
                                      Completed
                                    </option>
                                  </select>
                                </div>

                                <div className="projects-field">
                                  <label>Progress (%)</label>
                                  <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={editProgress}
                                    onChange={(event) =>
                                      setEditProgress(event.target.value)
                                    }
                                    required
                                  />
                                </div>

                                <div className="projects-field">
                                  <label>Due Date</label>
                                  <input
                                    type="date"
                                    value={editDueDate}
                                    onChange={(event) =>
                                      setEditDueDate(event.target.value)
                                    }
                                  />
                                </div>

                                <div className="projects-form-actions">
                                  <button
                                    className="projects-save-button"
                                    type="submit"
                                  >
                                    Save Changes
                                  </button>
                                  <button
                                    className="projects-cancel-button"
                                    type="button"
                                    onClick={cancelEditing}
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </form>
                            ) : (
                              <>
                                <div className="projects-card-heading">
                                  <div>
                                    <h3>{project.projectName}</h3>
                                    <p>
                                      {project.description ||
                                        "No description provided."}
                                    </p>
                                  </div>

                                  <div className="projects-card-actions">
                                    <button
                                      type="button"
                                      title="Edit project"
                                      onClick={() => startEditing(project)}
                                    >
                                      ✎
                                    </button>
                                    <button
                                      type="button"
                                      title="Delete project"
                                      onClick={() =>
                                        handleDeleteProject(project.id)
                                      }
                                    >
                                      🗑
                                    </button>
                                  </div>
                                </div>

                                <div className="projects-progress-area">
                                  <div className="projects-progress-label">
                                    <span>Completion</span>
                                    <strong>{progress}%</strong>
                                  </div>

                                  <div className="projects-progress-track">
                                    <div
                                      className={`projects-progress-fill ${
                                        project.status === "COMPLETED"
                                          ? "completed"
                                          : ""
                                      }`}
                                      style={{ width: `${progress}%` }}
                                    />
                                  </div>
                                </div>

                                <div className="projects-card-footer">
                                  <span
                                    className={`projects-status-pill ${getStatusClass(
                                      project.status
                                    )}`}
                                  >
                                    {getStatusLabel(project.status)}
                                  </span>

                                  <span className="projects-due-date">
                                    Due: {project.dueDate || "Not set"}
                                  </span>
                                </div>
                              </>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </section>
                )
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default Projects;
