
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Projects from "./Projects";
import Tasks from "./Tasks";
import TeamMembers from "./TeamMembers";
import "./App.css";

function App() {
  const isLoggedIn = () => Boolean(localStorage.getItem("token"));

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={isLoggedIn() ? <Dashboard /> : <Navigate to="/" />}
        />

        <Route
          path="/projects"
          element={isLoggedIn() ? <Projects /> : <Navigate to="/" />}
        />

        <Route
          path="/tasks"
          element={isLoggedIn() ? <Tasks /> : <Navigate to="/" />}
        />

        <Route
          path="/team-members"
          element={isLoggedIn() ? <TeamMembers /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
