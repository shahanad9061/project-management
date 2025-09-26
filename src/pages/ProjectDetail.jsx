import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

export default function ProjectDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const project = location.state?.project;

  if (!project) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 ml-64 pt-16 p-6 bg-gray-100">
          <TopBar onLogout={() => console.log("Logout")} />
          <p className="text-gray-500">Project not found</p>
          <button
            onClick={() => navigate("/projects")}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 pt-16 p-6 bg-gray-100">
        <TopBar onLogout={() => console.log("Logout")} />

        <h2 className="text-3xl font-semibold text-gray-800 mb-6">{project.name}</h2>

        <p className="text-gray-700 mb-2">
          <strong>Description:</strong> {project.description}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Modules:</strong> {project.modules.join(", ")}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Deadline:</strong> {project.deadline}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Assigned To:</strong> {project.assignTo.join(", ")}
        </p>

        <button
          onClick={() => navigate("/projects")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Back to Projects
        </button>
      </div>
    </div>
  );
}
