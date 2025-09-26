import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    modules: "",
    deadline: "",
    assignTo: "",
  });
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  const handleCreateProject = () => {
    if (!newProject.name || !newProject.deadline) return;

    const modulesArray = newProject.modules.split(",").map((m) => m.trim());
    const assignToArray = newProject.assignTo.split(",").map((a) => a.trim());

    setProjects([
      ...projects,
      {
        id: Date.now(),
        name: newProject.name,
        description: newProject.description,
        modules: modulesArray,
        deadline: newProject.deadline,
        assignTo: assignToArray,
      },
    ]);

    setNewProject({
      name: "",
      description: "",
      modules: "",
      deadline: "",
      assignTo: "",
    });
    setShowForm(false);
  };

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-full">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 pt-16 p-6 bg-gray-100">
        <TopBar onLogout={handleLogout} />

        <div className="mt-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-semibold text-gray-800">Projects</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {showForm ? "Cancel" : "Create Project"}
            </button>
          </div>

          {/* Create Project Form */}
          {showForm && (
            <div className="mb-6 bg-white p-4 rounded-xl shadow flex flex-col gap-3">
              <input
                type="text"
                placeholder="Project Name"
                className="border p-2 rounded"
                value={newProject.name}
                onChange={(e) =>
                  setNewProject({ ...newProject, name: e.target.value })
                }
              />
              <textarea
                placeholder="Description"
                className="border p-2 rounded"
                value={newProject.description}
                onChange={(e) =>
                  setNewProject({ ...newProject, description: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Modules (comma separated)"
                className="border p-2 rounded"
                value={newProject.modules}
                onChange={(e) =>
                  setNewProject({ ...newProject, modules: e.target.value })
                }
              />
              <input
                type="date"
                className="border p-2 rounded"
                value={newProject.deadline}
                onChange={(e) =>
                  setNewProject({ ...newProject, deadline: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Assign To (comma separated)"
                className="border p-2 rounded"
                value={newProject.assignTo}
                onChange={(e) =>
                  setNewProject({ ...newProject, assignTo: e.target.value })
                }
              />
              <button
                onClick={handleCreateProject}
                className="bg-green-600 text-white px-4 py-2 rounded w-32"
              >
                Add Project
              </button>
            </div>
          )}

          {/* List of Projects (Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.length === 0 && (
              <p className="text-gray-500">No projects created yet.</p>
            )}
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white p-4 rounded-xl shadow cursor-pointer hover:bg-gray-50"
                onClick={() => navigate(`/projects/${project.id}`, { state: { project } })}
              >
                <h3 className="font-semibold text-gray-700">{project.name}</h3>
                <p className="text-gray-500 mt-2">
                  <strong>Deadline:</strong> {project.deadline}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
