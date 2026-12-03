
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { PROJECT_API, TASK_API } from "./api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const projectResponse = await PROJECT_API.get("");
        const projectList = projectResponse.data || [];
        setProjects(projectList);

        const taskResults = await Promise.all(
          projectList.map((project) =>
            TASK_API.get(`/${project.id}/tasks`)
          )
        );

        const allTasks = taskResults.flatMap(
          (response) => response.data || []
        );
        setTasks(allTasks);

        const memberResults = await Promise.all(
          projectList.map((project) =>
            TASK_API.get(`/${project.id}/members`)
          )
        );

        const allMembers = memberResults.flatMap(
          (response) => response.data || []
        );

        const uniqueMembers = Array.from(
          new Map(
            allMembers.map((member) => [member.userId, member])
          ).values()
        );

        setTeamMembers(uniqueMembers);
      } catch (err) {
        console.error("Dashboard loading error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load dashboard information. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const completedTasks = tasks.filter(
    (task) => task.status === "DONE"
  ).length;

  const handleProjectNavigation = () => {
    navigate("/projects");
  };

  return (
    <div className="tf-dashboard">
      <aside className="tf-sidebar">
        <div className="tf-brand">
          <div className="tf-brand-icon">T</div>
          <span>TeamFlow</span>
        </div>

        <div className="tf-sidebar-label">WORKSPACE</div>

        <nav className="tf-navigation">
          <Link to="/dashboard" className="tf-nav-link active">
            <span className="tf-nav-icon">▦</span>
            Dashboard
          </Link>

          <Link to="/projects" className="tf-nav-link">
            <span className="tf-nav-icon">▣</span>
            Projects
          </Link>

          <Link to="/tasks" className="tf-nav-link">
            <span className="tf-nav-icon">✓</span>
            My Tasks
          </Link>

          <Link to="/team-members" className="tf-nav-link">
            <span className="tf-nav-icon">♧</span>
            Team Members
          </Link>
        </nav>

        <div className="tf-sidebar-bottom">
          <p>TeamFlow</p>
          <span>Teamwork made simpler.</span>
        </div>
      </aside>

      <main className="tf-main">
        <header className="tf-topbar">
          <div>
            <span className="tf-topbar-label">YOUR WORKSPACE</span>
            <h1>Dashboard</h1>
          </div>

          <button
            className="tf-logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </header>

        <div className="tf-content">
          <section className="tf-welcome">
            <div>
              <span className="tf-eyebrow">OVERVIEW</span>
              <h2>Welcome to TeamFlow!</h2>
              <p>
                Manage your projects, organize tasks, and work together
                with your team.
              </p>
            </div>

            <button
              className="tf-primary-button"
              onClick={handleProjectNavigation}
            >
              + Create New Project
            </button>
          </section>

          {loading ? (
            <div className="tf-message">
              Loading your workspace...
            </div>
          ) : error ? (
            <div className="tf-error">
              {error}
            </div>
          ) : (
            <>
              <section className="tf-overview-section">
                <div className="tf-section-heading">
                  <h2>Workspace Overview</h2>
                  <p>Your workspace at a glance</p>
                </div>

                <div className="tf-stat-grid">
                  <div className="tf-stat-card">
                    <div className="tf-stat-top">
                      <span className="tf-stat-icon purple">▣</span>
                      <span className="tf-stat-label">PROJECTS</span>
                    </div>
                    <strong>{projects.length}</strong>
                    <span className="tf-stat-description">
                      Total projects
                    </span>
                  </div>

                  <div className="tf-stat-card">
                    <div className="tf-stat-top">
                      <span className="tf-stat-icon blue">✓</span>
                      <span className="tf-stat-label">TASKS</span>
                    </div>
                    <strong>{tasks.length}</strong>
                    <span className="tf-stat-description">
                      Total tasks
                    </span>
                  </div>

                  <div className="tf-stat-card">
                    <div className="tf-stat-top">
                      <span className="tf-stat-icon green">✓</span>
                      <span className="tf-stat-label">COMPLETED</span>
                    </div>
                    <strong>{completedTasks}</strong>
                    <span className="tf-stat-description">
                      Tasks marked as done
                    </span>
                  </div>

                  <div className="tf-stat-card">
                    <div className="tf-stat-top">
                      <span className="tf-stat-icon orange">♧</span>
                      <span className="tf-stat-label">TEAM MEMBERS</span>
                    </div>
                    <strong>{teamMembers.length}</strong>
                    <span className="tf-stat-description">
                      People in your teams
                    </span>
                  </div>
                </div>
              </section>

              <section className="tf-quick-section">
                <div className="tf-section-heading">
                  <h2>Quick Access</h2>
                  <p>Jump straight into your work</p>
                </div>

                <div className="tf-quick-grid">
                  <Link to="/projects" className="tf-quick-card">
                    <span className="tf-quick-icon purple">▣</span>
                    <div>
                      <h3>My Projects</h3>
                      <p>Create, view, and manage your projects.</p>
                    </div>
                    <span className="tf-quick-arrow">→</span>
                  </Link>

                  <Link to="/tasks" className="tf-quick-card">
                    <span className="tf-quick-icon blue">✓</span>
                    <div>
                      <h3>My Tasks</h3>
                      <p>View tasks, update status, and track work.</p>
                    </div>
                    <span className="tf-quick-arrow">→</span>
                  </Link>

                  <Link to="/team-members" className="tf-quick-card">
                    <span className="tf-quick-icon orange">♧</span>
                    <div>
                      <h3>Team Members</h3>
                      <p>Add and manage your project members.</p>
                    </div>
                    <span className="tf-quick-arrow">→</span>
                  </Link>
                </div>
              </section>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
