
import { useEffect, useState } from "react";
import { PROJECT_API, TASK_API } from "./api";
import "./Tasks.css";

function Tasks() {
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [tasks, setTasks] = useState([]);
  const [members, setMembers] = useState([]);

  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("TODO");
  const [priority, setPriority] = useState("MEDIUM");
  const [dueDate, setDueDate] = useState("");
  const [assignedToUserId, setAssignedToUserId] = useState("");

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTaskName, setEditTaskName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editStatus, setEditStatus] = useState("TODO");
  const [editPriority, setEditPriority] = useState("MEDIUM");
  const [editDueDate, setEditDueDate] = useState("");
  const [editAssignedToUserId, setEditAssignedToUserId] = useState("");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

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
      }
    } catch (error) {
      console.error("Unable to load projects:", error);
      setMessage("Unable to load projects. Please log in again.");
    }
  };

  const fetchTasks = async (projectId) => {
    if (!projectId) {
      setTasks([]);
      return;
    }

    try {
      const response = await TASK_API.get(`/${projectId}/tasks`);
      setTasks(response.data || []);
    } catch (error) {
      console.error("Unable to load tasks:", error);
      setTasks([]);
      setMessage("Unable to load tasks for this project.");
    }
  };

  const fetchMembers = async (projectId) => {
    if (!projectId) {
      setMembers([]);
      return;
    }

    try {
      const response = await TASK_API.get(`/${projectId}/members`);
      setMembers(response.data || []);
    } catch (error) {
      console.error("Unable to load members:", error);
      setMembers([]);
      setMessage("Unable to load project members.");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    if (selectedProjectId) {
      setLoading(true);
      setMessage("");

      Promise.all([
        fetchTasks(selectedProjectId),
        fetchMembers(selectedProjectId),
      ]).finally(() => setLoading(false));
    } else {
      setTasks([]);
      setMembers([]);
    }
  }, [selectedProjectId]);

  const resetCreateForm = () => {
    setTaskName("");
    setDescription("");
    setStatus("TODO");
    setPriority("MEDIUM");
    setDueDate("");
    setAssignedToUserId("");
  };

  const handleCreateTask = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      await TASK_API.post(`/${selectedProjectId}/tasks`, {
        taskName,
        description,
        status,
        priority,
        dueDate: dueDate || null,
        assignedToUserId: assignedToUserId
          ? Number(assignedToUserId)
          : null,
      });

      resetCreateForm();
      setShowCreateForm(false);
      setMessage("Task created successfully!");
      await fetchTasks(selectedProjectId);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to create task."
      );
    }
  };

  const startEditing = (task) => {
    const assignedMember = members.find(
      (member) => member.email === task.assignedToEmail
    );

    setEditingTaskId(task.id);
    setEditTaskName(task.taskName || "");
    setEditDescription(task.description || "");
    setEditStatus(task.status || "TODO");
    setEditPriority(task.priority || "MEDIUM");
    setEditDueDate(task.dueDate || "");
    setEditAssignedToUserId(
      assignedMember ? String(assignedMember.userId) : ""
    );
    setMessage("");
    setShowCreateForm(false);
  };

  const cancelEditing = () => {
    setEditingTaskId(null);
    setEditAssignedToUserId("");
  };

  const handleUpdateTask = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      await TASK_API.put(
        `/${selectedProjectId}/tasks/${editingTaskId}`,
        {
          taskName: editTaskName,
          description: editDescription,
          status: editStatus,
          priority: editPriority,
          dueDate: editDueDate || null,
          assignedToUserId: editAssignedToUserId
            ? Number(editAssignedToUserId)
            : null,
        }
      );

      setEditingTaskId(null);
      setMessage("Task updated successfully!");
      await fetchTasks(selectedProjectId);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to update task."
      );
    }
  };

  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await TASK_API.delete(
        `/${selectedProjectId}/tasks/${taskId}`
      );

      setMessage("Task deleted successfully!");
      await fetchTasks(selectedProjectId);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete task."
      );
    }
  };

  const getPriorityLabel = (taskPriority) => {
    if (taskPriority === "HIGH") return "High";
    if (taskPriority === "LOW") return "Low";
    return "Medium";
  };

  const getPriorityClass = (taskPriority) => {
    if (taskPriority === "HIGH") return "task-priority-high";
    if (taskPriority === "LOW") return "task-priority-low";
    return "task-priority-medium";
  };

  const getTasksByStatus = (taskStatus) =>
    tasks.filter((task) => task.status === taskStatus);

  const todoTasks = getTasksByStatus("TODO");
  const inProgressTasks = getTasksByStatus("IN_PROGRESS");
  const completedTasks = getTasksByStatus("DONE");

  const formatDate = (date) => {
    if (!date) return "No due date";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  const renderTaskCard = (task) => {
    const isEditing = editingTaskId === task.id;

    if (isEditing) {
      return (
        <div className="task-board-card task-edit-card" key={task.id}>
          <form onSubmit={handleUpdateTask} className="task-edit-form">
            <h3>Edit Task</h3>

            <div className="task-form-field">
              <label>Task Name</label>
              <input
                type="text"
                value={editTaskName}
                onChange={(event) => setEditTaskName(event.target.value)}
                required
              />
            </div>

            <div className="task-form-field">
              <label>Description</label>
              <textarea
                value={editDescription}
                onChange={(event) => setEditDescription(event.target.value)}
                rows="2"
              />
            </div>

            <div className="task-form-field">
              <label>Status</label>
              <select
                value={editStatus}
                onChange={(event) => setEditStatus(event.target.value)}
              >
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Completed</option>
              </select>
            </div>

            <div className="task-form-field">
              <label>Priority</label>
              <select
                value={editPriority}
                onChange={(event) => setEditPriority(event.target.value)}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>

            <div className="task-form-field">
              <label>Due Date</label>
              <input
                type="date"
                value={editDueDate}
                onChange={(event) => setEditDueDate(event.target.value)}
              />
            </div>

            <div className="task-form-field">
              <label>Assign To</label>
              <select
                value={editAssignedToUserId}
                onChange={(event) =>
                  setEditAssignedToUserId(event.target.value)
                }
              >
                <option value="">Keep current assignment</option>
                {members.map((member) => (
                  <option key={member.userId} value={member.userId}>
                    {member.fullName} ({member.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="task-form-actions">
              <button type="submit" className="task-save-button">
                Save Changes
              </button>
              <button
                type="button"
                className="task-cancel-button"
                onClick={cancelEditing}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      );
    }

    return (
      <article className="task-board-card" key={task.id}>
        <div className="task-card-heading">
          <h3>{task.taskName}</h3>
          {task.status === "DONE" && (
            <span className="task-completed-check">✓</span>
          )}
        </div>

        {task.description && (
          <p className="task-card-description">{task.description}</p>
        )}

        <div className="task-card-project">
          <span>▣</span>
          {selectedProject?.projectName || "Project"}
        </div>

        <div className="task-card-details">
          <span className={`task-priority ${getPriorityClass(task.priority)}`}>
            {getPriorityLabel(task.priority)} Priority
          </span>
          <span className="task-card-date">
            {formatDate(task.dueDate)}
          </span>
        </div>

        <div className="task-card-footer">
          <div className="task-assignee">
            <span className="task-avatar">
              {(task.assignedToEmail || "U").charAt(0).toUpperCase()}
            </span>
            <span>
              {task.assignedToEmail || "Unassigned"}
            </span>
          </div>

          <div className="task-card-actions">
            <button
              type="button"
              className="task-icon-button"
              title="Edit task"
              onClick={() => startEditing(task)}
            >
              ✎
            </button>

            <button
              type="button"
              className="task-icon-button task-delete-icon"
              title="Delete task"
              onClick={() => handleDeleteTask(task.id)}
            >
              ♧
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="tasks-page">
      <header className="tasks-topbar">
        <div className="tasks-brand">
          <span className="tasks-brand-mark">T</span>
          <span>TeamFlow</span>
        </div>

        <div className="tasks-page-title">
          <h1>My Tasks</h1>
        </div>

        <div className="tasks-project-select">
          <select
            value={selectedProjectId}
            onChange={(event) => {
              setSelectedProjectId(event.target.value);
              setEditingTaskId(null);
              setShowCreateForm(false);
              setMessage("");
            }}
          >
            <option value="">Select Project</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.projectName}
              </option>
            ))}
          </select>
        </div>

        <div className="tasks-topbar-spacer"></div>

        <button
          type="button"
          className="tasks-new-button"
          disabled={!selectedProjectId}
          onClick={() => {
            setShowCreateForm(!showCreateForm);
            setEditingTaskId(null);
            setMessage("");
          }}
        >
          + New Task
        </button>
      </header>

      <main className="tasks-main">
        {projects.length === 0 ? (
          <div className="tasks-empty-state">
            <div className="tasks-empty-icon">▣</div>
            <h2>No projects available</h2>
            <p>Create a project before adding tasks to your workspace.</p>
          </div>
        ) : !selectedProjectId ? (
          <div className="tasks-empty-state">
            <h2>Select a project</h2>
            <p>Choose a project to view and manage its tasks.</p>
          </div>
        ) : (
          <>
            <section className="tasks-statistics">
              <div className="tasks-stat-item">
                <span>Total Tasks</span>
                <strong>{tasks.length}</strong>
              </div>
              <span className="tasks-stat-separator"></span>

              <div className="tasks-stat-item">
                <span>To Do</span>
                <strong>{todoTasks.length}</strong>
              </div>
              <span className="tasks-stat-separator"></span>

              <div className="tasks-stat-item">
                <span>In Progress</span>
                <strong>{inProgressTasks.length}</strong>
              </div>
              <span className="tasks-stat-separator"></span>

              <div className="tasks-stat-item">
                <span>Completed</span>
                <strong>{completedTasks.length}</strong>
              </div>
            </section>

            {message && (
              <div className="tasks-message">
                {message}
                <button
                  type="button"
                  onClick={() => setMessage("")}
                  aria-label="Dismiss message"
                >
                  ×
                </button>
              </div>
            )}

            {showCreateForm && (
              <section className="tasks-create-panel">
                <div className="tasks-form-heading">
                  <div>
                    <h2>Create a New Task</h2>
                    <p>Add a task to {selectedProject?.projectName}.</p>
                  </div>
                  <button
                    type="button"
                    className="tasks-close-button"
                    onClick={() => {
                      setShowCreateForm(false);
                      resetCreateForm();
                    }}
                  >
                    ×
                  </button>
                </div>

                <form
                  className="tasks-create-form"
                  onSubmit={handleCreateTask}
                >
                  <div className="task-form-field">
                    <label>Task Name</label>
                    <input
                      type="text"
                      placeholder="Enter task name"
                      value={taskName}
                      onChange={(event) => setTaskName(event.target.value)}
                      required
                    />
                  </div>

                  <div className="task-form-field task-description-field">
                    <label>Description</label>
                    <textarea
                      placeholder="Enter task description"
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                      rows="2"
                    />
                  </div>

                  <div className="task-form-field">
                    <label>Status</label>
                    <select
                      value={status}
                      onChange={(event) => setStatus(event.target.value)}
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="DONE">Completed</option>
                    </select>
                  </div>

                  <div className="task-form-field">
                    <label>Priority</label>
                    <select
                      value={priority}
                      onChange={(event) => setPriority(event.target.value)}
                    >
                      <option value="LOW">Low</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="HIGH">High</option>
                    </select>
                  </div>

                  <div className="task-form-field">
                    <label>Due Date</label>
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(event) => setDueDate(event.target.value)}
                    />
                  </div>

                  <div className="task-form-field">
                    <label>Assign To</label>
                    <select
                      value={assignedToUserId}
                      onChange={(event) =>
                        setAssignedToUserId(event.target.value)
                      }
                    >
                      <option value="">Unassigned</option>
                      {members.map((member) => (
                        <option key={member.userId} value={member.userId}>
                          {member.fullName} ({member.email})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="tasks-create-actions">
                    <button type="submit" className="task-save-button">
                      Create Task
                    </button>
                    <button
                      type="button"
                      className="task-cancel-button"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetCreateForm();
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </section>
            )}

            <section className="tasks-board">
              <div className="tasks-column">
                <div className="tasks-column-heading">
                  <div className="tasks-column-title">
                    <span className="tasks-column-indicator todo-indicator"></span>
                    <h2>TO DO</h2>
                  </div>
                  <span className="tasks-column-count">{todoTasks.length}</span>
                </div>

                <div className="tasks-column-content">
                  {loading ? (
                    <p className="tasks-column-empty">Loading tasks...</p>
                  ) : todoTasks.length === 0 ? (
                    <p className="tasks-column-empty">No tasks to do.</p>
                  ) : (
                    todoTasks.map(renderTaskCard)
                  )}

                  <button
                    type="button"
                    className="tasks-add-card-button"
                    onClick={() => {
                      setStatus("TODO");
                      setShowCreateForm(true);
                      setEditingTaskId(null);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    + Add Task
                  </button>
                </div>
              </div>

              <div className="tasks-column">
                <div className="tasks-column-heading">
                  <div className="tasks-column-title">
                    <span className="tasks-column-indicator progress-indicator"></span>
                    <h2>IN PROGRESS</h2>
                  </div>
                  <span className="tasks-column-count">
                    {inProgressTasks.length}
                  </span>
                </div>

                <div className="tasks-column-content">
                  {loading ? (
                    <p className="tasks-column-empty">Loading tasks...</p>
                  ) : inProgressTasks.length === 0 ? (
                    <p className="tasks-column-empty">No tasks in progress.</p>
                  ) : (
                    inProgressTasks.map(renderTaskCard)
                  )}
                </div>
              </div>

              <div className="tasks-column">
                <div className="tasks-column-heading">
                  <div className="tasks-column-title">
                    <span className="tasks-column-indicator done-indicator"></span>
                    <h2>COMPLETED</h2>
                  </div>
                  <span className="tasks-column-count">
                    {completedTasks.length}
                  </span>
                </div>

                <div className="tasks-column-content">
                  {loading ? (
                    <p className="tasks-column-empty">Loading tasks...</p>
                  ) : completedTasks.length === 0 ? (
                    <p className="tasks-column-empty">No completed tasks.</p>
                  ) : (
                    completedTasks.map(renderTaskCard)
                  )}
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default Tasks;
