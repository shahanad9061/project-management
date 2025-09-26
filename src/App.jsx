import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./pages/Dashboard";
import Meetings from "./pages/Meetings";
import Projects from "./pages/Projects";
import Messaging from "./pages/Messaging";
import Analytics from "./pages/Analytics";
import IdeaGenerator from "./pages/IdeaGenerator";
import Profile from "./pages/Profile";
import EmployeeDetails from "./pages/EmployeeDetails";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/meetings" element={<Meetings />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/messenger" element={<Messaging />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/ideas" element={<IdeaGenerator />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/employees" element={<EmployeeDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
