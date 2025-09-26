import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

const initialStaticProjects = [
  {
    id: 1,
    name: "AI-Powered Task Tracker",
    description: "A project management tool that uses AI to prioritize tasks, predict delays, and optimize team workload.",
    modules: [
      { name: "Task Prioritization", completed: true },
      { name: "AI Analytics", completed: false },
      { name: "Team Dashboard", completed: true },
    ],
    deadline: "2025-09-20",
    assignTo: ["Alice", "Bob"],
    status: "Pending",
  },
  {
    id: 2,
    name: "Remote Collaboration Platform",
    description: "A platform to facilitate seamless communication, file sharing, and progress tracking for remote teams.",
    modules: [
      { name: "Video Conferencing", completed: true },
      { name: "File Sharing", completed: true },
      { name: "Task Assignment", completed: false },
    ],
    deadline: "2025-09-25",
    assignTo: ["Charlie", "Dana"],
    status: "Started",
  },
  {
    id: 3,
    name: "Agile Sprint Planner",
    description: "A tool to plan, manage, and visualize sprints in agile projects with burndown charts and sprint retrospectives.",
    modules: [
      { name: "Sprint Planning", completed: false },
      { name: "Burndown Charts", completed: true },
      { name: "Retrospective Reports", completed: false },
    ],
    deadline: "2025-09-30",
    assignTo: ["Eve", "Frank"],
    status: "Pending",
  },
  {
    id: 4,
    name: "Resource Allocation Dashboard",
    description: "A dashboard to monitor and allocate team resources efficiently, tracking workload, availability, and productivity.",
    modules: [
      { name: "Resource Monitoring", completed: true },
      { name: "Workload Allocation", completed: false },
      { name: "Performance Analytics", completed: true },
    ],
    deadline: "2025-09-22",
    assignTo: ["Grace", "Heidi"],
    status: "Completed",
  },
  {
    id: 5,
    name: "Client Feedback Integration System",
    description: "A system to collect, manage, and integrate client feedback directly into project workflows for faster improvements.",
    modules: [
      { name: "Feedback Collection", completed: false },
      { name: "Integration Workflow", completed: true },
      { name: "Analytics Reports", completed: true },
    ],
    deadline: "2025-09-28",
    assignTo: ["Ivan", "Judy"],
    status: "Started",
  },
  {
    id: 6,
    name: "Digital Kanban Board",
    description: "An interactive kanban board to visually manage tasks, deadlines, and project progress for teams.",
    modules: [
      { name: "Task Cards", completed: true },
      { name: "Drag-and-Drop Interface", completed: false },
      { name: "Progress Tracking", completed: false },
    ],
    deadline: "2025-09-21",
    assignTo: ["Alice", "Charlie"],
    status: "Pending",
  },
  {
    id: 7,
    name: "Project Time Tracker",
    description: "A time tracking tool that logs hours spent on tasks and generates productivity reports for project teams.",
    modules: [
      { name: "Time Logging", completed: true },
      { name: "Report Generation", completed: true },
      { name: "Dashboard Overview", completed: false },
    ],
    deadline: "2025-09-24",
    assignTo: ["Bob", "Dana"],
    status: "Started",
  },
  {
    id: 8,
    name: "Budget & Expense Manager",
    description: "A financial management tool for projects to track budgets, expenses, and forecast costs.",
    modules: [
      { name: "Budget Planning", completed: false },
      { name: "Expense Tracking", completed: true },
      { name: "Cost Forecasting", completed: false },
    ],
    deadline: "2025-09-27",
    assignTo: ["Eve", "Frank"],
    status: "Completed",
  },
  {
    id: 9,
    name: "Team Performance Analytics",
    description: "Analyzes team productivity, task completion rates, and collaboration metrics for project optimization.",
    modules: [
      { name: "Performance Dashboard", completed: true },
      { name: "Analytics Reports", completed: false },
      { name: "Team Insights", completed: true },
    ],
    deadline: "2025-09-23",
    assignTo: ["Grace", "Heidi"],
    status: "Pending",
  },
  {
    id: 10,
    name: "Risk Management System",
    description: "A system to identify, assess, and mitigate risks across projects with notifications and risk scoring.",
    modules: [
      { name: "Risk Identification", completed: false },
      { name: "Mitigation Planning", completed: true },
      { name: "Alerts & Notifications", completed: true },
    ],
    deadline: "2025-09-29",
    assignTo: ["Ivan", "Judy"],
    status: "Started",
  },
  {
    id: 11,
    name: "Project Documentation Hub",
    description: "Centralized storage for all project documents with version control and collaborative editing.",
    modules: [
      { name: "Document Storage", completed: true },
      { name: "Version Control", completed: false },
      { name: "Collaborative Editing", completed: true },
    ],
    deadline: "2025-09-26",
    assignTo: ["Alice", "Bob"],
    status: "Completed",
  },
  {
    id: 12,
    name: "Milestone Tracker",
    description: "Tracks project milestones and deadlines to ensure projects stay on schedule.",
    modules: [
      { name: "Milestone Creation", completed: false },
      { name: "Progress Tracking", completed: true },
      { name: "Notifications", completed: false },
    ],
    deadline: "2025-09-28",
    assignTo: ["Charlie", "Dana"],
    status: "Pending",
  },
  {
    id: 13,
    name: "Knowledge Sharing Platform",
    description: "A platform for teams to share knowledge, lessons learned, and best practices from projects.",
    modules: [
      { name: "Article Library", completed: true },
      { name: "Discussion Forums", completed: false },
      { name: "Searchable Database", completed: true },
    ],
    deadline: "2025-09-30",
    assignTo: ["Eve", "Frank"],
    status: "Started",
  },
  {
    id: 14,
    name: "Automated Reporting Tool",
    description: "Generates automated project status reports and visual analytics for stakeholders.",
    modules: [
      { name: "Report Templates", completed: true },
      { name: "Data Integration", completed: true },
      { name: "Visualization Charts", completed: false },
    ],
    deadline: "2025-09-25",
    assignTo: ["Grace", "Heidi"],
    status: "Completed",
  },
  {
    id: 15,
    name: "Client Portal",
    description: "A dedicated portal for clients to view project progress, submit requests, and provide feedback.",
    modules: [
      { name: "Project Overview", completed: false },
      { name: "Feedback Submission", completed: true },
      { name: "Status Updates", completed: false },
    ],
    deadline: "2025-09-27",
    assignTo: ["Ivan", "Judy"],
    status: "Pending",
  },
  {
    id: 16,
    name: "Task Dependency Manager",
    description: "Manages task dependencies and automatically updates schedules when changes occur.",
    modules: [
      { name: "Dependency Mapping", completed: true },
      { name: "Automatic Rescheduling", completed: false },
      { name: "Alerts", completed: true },
    ],
    deadline: "2025-09-22",
    assignTo: ["Alice", "Charlie"],
    status: "Started",
  },
  {
    id: 17,
    name: "Meeting Scheduler",
    description: "Schedules project meetings, sends invites, and integrates with team calendars.",
    modules: [
      { name: "Calendar Integration", completed: false },
      { name: "Automatic Reminders", completed: true },
      { name: "Meeting Notes", completed: true },
    ],
    deadline: "2025-09-29",
    assignTo: ["Bob", "Dana"],
    status: "Completed",
  },
  {
    id: 18,
    name: "Project Health Dashboard",
    description: "Visual dashboard displaying key metrics to assess the overall health of projects.",
    modules: [
      { name: "Metrics Visualization", completed: true },
      { name: "Alerts & Warnings", completed: false },
      { name: "Progress Summary", completed: true },
    ],
    deadline: "2025-09-24",
    assignTo: ["Eve", "Frank"],
    status: "Pending",
  },
  {
    id: 19,
    name: "Issue & Bug Tracker",
    description: "Tracks project issues and bugs with status updates, assignment, and resolution history.",
    modules: [
      { name: "Issue Logging", completed: true },
      { name: "Assignment System", completed: true },
      { name: "Resolution Tracking", completed: false },
    ],
    deadline: "2025-09-28",
    assignTo: ["Grace", "Heidi"],
    status: "Started",
  },
  {
    id: 20,
    name: "Custom Workflow Builder",
    description: "Allows project managers to define custom workflows and automate repetitive tasks.",
    modules: [
      { name: "Workflow Designer", completed: false },
      { name: "Automation Rules", completed: true },
      { name: "Task Routing", completed: false },
    ],
    deadline: "2025-09-30",
    assignTo: ["Ivan", "Judy"],
    status: "Completed",
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(initialStaticProjects);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loadingPopup, setLoadingPopup] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    modules: "",
    deadline: "",
    assignTo: "",
    status: "Pending",
  });

  const handleLogout = () => console.log("Logout clicked");

  const openProjectPopup = (project) => {
    setLoadingPopup(true);
    setSelectedProject(null);
    setTimeout(() => {
      setSelectedProject(project);
      setLoadingPopup(false);
    }, 800);
  };

  const handleCreateProject = () => {
    if (!newProject.name || !newProject.modules || !newProject.deadline) return;

    const modulesArray = newProject.modules.split(",").map((m) => ({
      name: m.trim(),
      completed: false,
    }));

    const assignToArray = newProject.assignTo
      ? newProject.assignTo.split(",").map((a) => a.trim())
      : [];

    const project = {
      id: Date.now(),
      name: newProject.name,
      description: newProject.description,
      modules: modulesArray,
      deadline: newProject.deadline,
      assignTo: assignToArray,
      status: newProject.status,
    };

    setProjects([project, ...projects]);
    setNewProject({
      name: "",
      description: "",
      modules: "",
      deadline: "",
      assignTo: "",
      status: "Pending",
    });
    setShowForm(false);
  };

  return (
    <div className="flex min-h-screen">
      <div className="fixed left-0 top-0 w-64 h-full">
        <Sidebar />
      </div>

      <div className="flex-1 ml-64 pt-16 p-6 bg-gray-100">
        <TopBar onLogout={handleLogout} />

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
          <div className="mb-6 bg-white p-6 rounded-xl shadow flex flex-col gap-3">
            <input
              type="text"
              placeholder="Project Name"
              className="border p-2 rounded"
              value={newProject.name}
              onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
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
            <select
              className="border p-2 rounded"
              value={newProject.status}
              onChange={(e) =>
                setNewProject({ ...newProject, status: e.target.value })
              }
            >
              <option value="Pending">Pending</option>
              <option value="Started">Started</option>
              <option value="Completed">Completed</option>
            </select>
            <button
              onClick={handleCreateProject}
              className="bg-green-600 text-white px-4 py-2 rounded w-32"
            >
              Add Project
            </button>
          </div>
        )}

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`p-4 rounded-xl shadow cursor-pointer hover:shadow-lg border-l-4 ${
                project.status === "Completed"
                  ? "border-green-500"
                  : project.status === "Started"
                  ? "border-yellow-500"
                  : "border-gray-500"
              }`}
              onClick={() => openProjectPopup(project)}
            >
              <h3 className="font-semibold text-gray-700">{project.name}</h3>
              <p className="mt-2 text-gray-500">
                <strong>Status:</strong> {project.status}
              </p>
              <p className="text-gray-500 mt-1">
                <strong>Deadline:</strong> {project.deadline}
              </p>
            </div>
          ))}
        </div>

        {/* Project Details Popup */}
        {(selectedProject || loadingPopup) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg p-6 w-11/12 md:w-2/3 lg:w-1/2 relative">
              {loadingPopup && (
                <div className="flex justify-center items-center h-64">
                  <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
              {selectedProject && !loadingPopup && (
                <>
                  <button
                    className="absolute top-4 right-4 text-gray-600 hover:text-gray-800"
                    onClick={() => setSelectedProject(null)}
                  >
                    ✕
                  </button>
                  <h3 className="text-xl font-semibold mb-2">{selectedProject.name}</h3>
                  <p className="text-gray-700 mb-2">{selectedProject.description}</p>
                  <p className="font-semibold mt-2">Modules:</p>
                  <ul className="list-disc list-inside mb-2">
                    {selectedProject.modules.map((mod, idx) => (
                      <li
                        key={idx}
                        className={mod.completed ? "text-green-600 line-through" : "text-gray-700"}
                      >
                        {mod.name} {mod.completed ? "(Completed)" : "(Pending)"}
                      </li>
                    ))}
                  </ul>
                  <p className="font-semibold">Assigned To:</p>
                  <ul className="list-disc list-inside mb-2">
                    {selectedProject.assignTo.map((user, idx) => (
                      <li key={idx}>{user}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-gray-500">
                    <strong>Deadline:</strong> {selectedProject.deadline}
                  </p>
                  <p className="mt-2">
                    <strong>Status:</strong>{" "}
                    <span
                      className={
                        selectedProject.status === "Completed"
                          ? "text-green-600"
                          : selectedProject.status === "Started"
                          ? "text-yellow-500"
                          : "text-gray-500"
                      }
                    >
                      {selectedProject.status}
                    </span>
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
