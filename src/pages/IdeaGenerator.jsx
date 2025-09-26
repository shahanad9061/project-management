import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

// Predefined project ideas
const projectIdeas = [
  {
    id: 101,
    name: "AI-Powered Task Tracker",
    description: "A project management tool that uses AI to prioritize tasks, predict delays, and optimize team workload.",
    modules: ["Task Prioritization", "AI Analytics", "Team Dashboard"]
  },
  {
    id: 102,
    name: "Remote Collaboration Platform",
    description: "A platform to facilitate seamless communication, file sharing, and progress tracking for remote teams.",
    modules: ["Video Conferencing", "File Sharing", "Task Assignment"]
  },
  {
    id: 103,
    name: "Agile Sprint Planner",
    description: "A tool to plan, manage, and visualize sprints in agile projects with burndown charts and sprint retrospectives.",
    modules: ["Sprint Planning", "Burndown Charts", "Retrospective Reports"]
  },
  {
    id: 104,
    name: "Resource Allocation Dashboard",
    description: "A dashboard to monitor and allocate team resources efficiently, tracking workload, availability, and productivity.",
    modules: ["Resource Monitoring", "Workload Allocation", "Performance Analytics"]
  },
  {
    id: 105,
    name: "Client Feedback Integration System",
    description: "A system to collect, manage, and integrate client feedback directly into project workflows for faster improvements.",
    modules: ["Feedback Collection", "Integration Workflow", "Analytics Reports"]
  },
  {
    id: 106,
    name: "Digital Kanban Board",
    description: "An interactive kanban board to visually manage tasks, deadlines, and project progress for teams.",
    modules: ["Task Cards", "Drag-and-Drop Interface", "Progress Tracking"]
  },
  {
    id: 107,
    name: "Project Time Tracker",
    description: "A time tracking tool that logs hours spent on tasks and generates productivity reports for project teams.",
    modules: ["Time Logging", "Report Generation", "Dashboard Overview"]
  },
  {
    id: 108,
    name: "Budget & Expense Manager",
    description: "A financial management tool for projects to track budgets, expenses, and forecast costs.",
    modules: ["Budget Planning", "Expense Tracking", "Cost Forecasting"]
  },
  {
    id: 109,
    name: "Team Performance Analytics",
    description: "Analyzes team productivity, task completion rates, and collaboration metrics for project optimization.",
    modules: ["Performance Dashboard", "Analytics Reports", "Team Insights"]
  },
  {
    id: 110,
    name: "Risk Management System",
    description: "A system to identify, assess, and mitigate risks across projects with notifications and risk scoring.",
    modules: ["Risk Identification", "Mitigation Planning", "Alerts & Notifications"]
  },
  {
    id: 111,
    name: "Project Documentation Hub",
    description: "Centralized storage for all project documents with version control and collaborative editing.",
    modules: ["Document Storage", "Version Control", "Collaborative Editing"]
  },
  {
    id: 112,
    name: "Milestone Tracker",
    description: "Tracks project milestones and deadlines to ensure projects stay on schedule.",
    modules: ["Milestone Creation", "Progress Tracking", "Notifications"]
  },
  {
    id: 113,
    name: "Knowledge Sharing Platform",
    description: "A platform for teams to share knowledge, lessons learned, and best practices from projects.",
    modules: ["Article Library", "Discussion Forums", "Searchable Database"]
  },
  {
    id: 114,
    name: "Automated Reporting Tool",
    description: "Generates automated project status reports and visual analytics for stakeholders.",
    modules: ["Report Templates", "Data Integration", "Visualization Charts"]
  },
  {
    id: 115,
    name: "Client Portal",
    description: "A dedicated portal for clients to view project progress, submit requests, and provide feedback.",
    modules: ["Project Overview", "Feedback Submission", "Status Updates"]
  },
  {
    id: 116,
    name: "Task Dependency Manager",
    description: "Manages task dependencies and automatically updates schedules when changes occur.",
    modules: ["Dependency Mapping", "Automatic Rescheduling", "Alerts"]
  },
  {
    id: 117,
    name: "Meeting Scheduler",
    description: "Schedules project meetings, sends invites, and integrates with team calendars.",
    modules: ["Calendar Integration", "Automatic Reminders", "Meeting Notes"]
  },
  {
    id: 118,
    name: "Project Health Dashboard",
    description: "Visual dashboard displaying key metrics to assess the overall health of projects.",
    modules: ["Metrics Visualization", "Alerts & Warnings", "Progress Summary"]
  },
  {
    id: 119,
    name: "Issue & Bug Tracker",
    description: "Tracks project issues and bugs with status updates, assignment, and resolution history.",
    modules: ["Issue Logging", "Assignment System", "Resolution Tracking"]
  },
  {
    id: 120,
    name: "Custom Workflow Builder",
    description: "Allows project managers to define custom workflows and automate repetitive tasks.",
    modules: ["Workflow Designer", "Automation Rules", "Task Routing"]
  },
  {
    id: 121,
    name: "Project Knowledge Base",
    description: "A central repository for storing and organizing all project-related knowledge and guides.",
    modules: ["Article Repository", "Search Functionality", "Tagging System"]
  },
  {
    id: 122,
    name: "Collaboration Chat Tool",
    description: "Integrated chat for teams to communicate in real-time within project contexts.",
    modules: ["Chat Channels", "File Sharing", "Notifications"]
  },
  {
    id: 123,
    name: "Goal Setting & Tracking",
    description: "Helps define project goals, track progress, and measure outcomes against KPIs.",
    modules: ["Goal Planner", "Progress Tracking", "KPI Dashboard"]
  },
  {
    id: 124,
    name: "Project Template Library",
    description: "A library of reusable project templates to speed up project creation and standardize workflows.",
    modules: ["Template Repository", "Customizable Fields", "Import & Export"]
  },
  {
    id: 125,
    name: "Automated Task Assignment",
    description: "Automatically assigns tasks based on team members’ availability, skills, and workload.",
    modules: ["Skill Matching", "Availability Check", "Task Distribution"]
  },
  {
    id: 126,
    name: "Project Notifications System",
    description: "Sends automated notifications for deadlines, task updates, and project milestones.",
    modules: ["Email Alerts", "In-App Notifications", "Custom Rules"]
  },
  {
    id: 127,
    name: "Project Collaboration Wiki",
    description: "A wiki-style platform for teams to collaboratively document processes and project insights.",
    modules: ["Page Editor", "Revision History", "Search & Navigation"]
  },
  {
    id: 128,
    name: "Progress Visualization Tool",
    description: "Visualizes project progress using charts, graphs, and dashboards for easier tracking.",
    modules: ["Gantt Charts", "Progress Bars", "Trend Analysis"]
  },
  {
    id: 129,
    name: "Team Skill Matrix",
    description: "Tracks skills of team members to optimize task allocation and identify training needs.",
    modules: ["Skill Assessment", "Visualization Matrix", "Training Suggestions"]
  },
  {
    id: 130,
    name: "Project Budget Forecasting",
    description: "Forecasts project expenses using historical data and planned resource usage.",
    modules: ["Historical Data Analysis", "Forecast Charts", "Resource Cost Tracking"]
  },
  {
    id: 131,
    name: "Client Requirement Tracker",
    description: "Tracks client requirements from collection to delivery, ensuring nothing is missed.",
    modules: ["Requirement Logging", "Status Tracking", "Version History"]
  },
  {
    id: 132,
    name: "Interactive Roadmap Builder",
    description: "Creates interactive project roadmaps to visualize long-term plans and deliverables.",
    modules: ["Roadmap Designer", "Timeline View", "Milestone Indicators"]
  },
  {
    id: 133,
    name: "Team Engagement Tracker",
    description: "Monitors team engagement and morale to improve productivity and satisfaction.",
    modules: ["Surveys & Polls", "Engagement Metrics", "Actionable Insights"]
  },
  {
    id: 134,
    name: "Project Archival System",
    description: "Archives completed projects with full documentation and analytics for future reference.",
    modules: ["Document Archiving", "Report Storage", "Searchable Database"]
  },
  {
    id: 135,
    name: "Change Request Manager",
    description: "Manages project change requests and evaluates impact on scope, timeline, and budget.",
    modules: ["Request Logging", "Impact Analysis", "Approval Workflow"]
  },
  {
    id: 136,
    name: "Resource Booking System",
    description: "Allows teams to book shared project resources like meeting rooms, equipment, and tools.",
    modules: ["Resource Catalog", "Booking Calendar", "Conflict Resolution"]
  },
  {
    id: 137,
    name: "Project Compliance Tracker",
    description: "Ensures all project activities comply with regulatory and internal standards.",
    modules: ["Compliance Checklist", "Audit Logs", "Alert System"]
  },
  {
    id: 138,
    name: "Knowledge Retention System",
    description: "Captures lessons learned and best practices from each project to improve future projects.",
    modules: ["Lesson Repository", "Tagging & Search", "Reporting"]
  },
  {
    id: 139,
    name: "Stakeholder Dashboard",
    description: "Provides stakeholders with a clear view of project status, risks, and achievements.",
    modules: ["Status Overview", "Risk Metrics", "Achievement Highlights"]
  },
  {
    id: 140,
    name: "Project Gamification Tool",
    description: "Introduces gamification to motivate teams by rewarding task completion and milestones.",
    modules: ["Points System", "Leaderboards", "Achievement Badges"]
  },
  {
    id: 141,
    name: "Automated Workflow Monitoring",
    description: "Monitors workflows for bottlenecks and inefficiencies, providing actionable insights.",
    modules: ["Workflow Visualization", "Bottleneck Detection", "Optimization Suggestions"]
  },
  {
    id: 142,
    name: "Virtual Project Assistant",
    description: "AI-powered assistant that answers questions, schedules tasks, and manages reminders for projects.",
    modules: ["Chat Interface", "Task Suggestions", "Reminder System"]
  },
  {
    id: 143,
    name: "Interactive Gantt Chart",
    description: "Builds interactive Gantt charts for visual project timeline management.",
    modules: ["Task Timeline", "Dependency Management", "Drag-and-Drop Editing"]
  },
  {
    id: 144,
    name: "Project Milestone Alerts",
    description: "Sends alerts to team members when milestones are approaching or delayed.",
    modules: ["Alert Rules", "Notifications", "Milestone Tracking"]
  },
  {
    id: 145,
    name: "Automated Meeting Minutes",
    description: "Automatically generates meeting minutes from team discussions and logs them in project files.",
    modules: ["Speech-to-Text", "Summary Generation", "Document Storage"]
  },
  {
    id: 146,
    name: "Team Availability Planner",
    description: "Helps project managers plan tasks based on team member availability and leave schedules.",
    modules: ["Availability Calendar", "Task Allocation", "Conflict Detection"]
  },
  {
    id: 147,
    name: "Project Portfolio Manager",
    description: "Manages multiple projects in a portfolio and provides insights on performance and risks.",
    modules: ["Portfolio Dashboard", "Project Comparison", "Risk Aggregation"]
  },
  {
    id: 148,
    name: "Integrated Feedback Loop",
    description: "Collects and integrates continuous feedback from stakeholders and team members into projects.",
    modules: ["Feedback Collection", "Analysis Dashboard", "Action Tracker"]
  },
  {
    id: 149,
    name: "Automated Documentation Generator",
    description: "Automatically generates project documentation from task updates and meeting notes.",
    modules: ["Content Parsing", "Template Generator", "Export Options"]
  },
  {
    id: 150,
    name: "Project Success Predictor",
    description: "Uses historical data and AI to predict project success rates and risk factors.",
    modules: ["Data Analysis", "AI Modeling", "Predictive Dashboard"]
  }
];


export default function IdeaGenerator() {
  const [topic, setTopic] = useState("");
  const [projects] = useState(projectIdeas); // store projects in hook
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(false); // loading state

  // Filter projects based on topic
  const generateIdea = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setFilteredProjects([]); // clear previous results

    // simulate a delay (e.g., fetching from server or AI)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const relevantProjects = projects.filter(
      (p) =>
        p.name.toLowerCase().includes(topic.toLowerCase()) ||
        p.description.toLowerCase().includes(topic.toLowerCase()) ||
        p.modules.some((m) => m.toLowerCase().includes(topic.toLowerCase()))
    );

    setFilteredProjects(relevantProjects);
    setSelectedProject(null);
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-full">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 pt-16 p-6 bg-gray-100">
        <TopBar onLogout={() => console.log("Logout")} />

        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Project Idea Generator
        </h2>

        {/* Input Form */}
        <div className="bg-white p-6 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-3 items-start">
          <input
            type="text"
            placeholder="Enter topic or keywords..."
            className="border p-3 rounded w-full md:flex-1"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={loading}
          />
          <button
            className={`px-6 py-3 rounded text-white ${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
            onClick={generateIdea}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Idea"}
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <p className="text-gray-600 mb-4">Fetching relevant projects...</p>
        )}

        {/* Project Cards */}
        {filteredProjects.length > 0 && !selectedProject && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white p-4 rounded-xl shadow cursor-pointer hover:shadow-lg"
                onClick={() => setSelectedProject(project)}
              >
                <h3 className="font-semibold text-gray-700">{project.name}</h3>
              </div>
            ))}
          </div>
        )}

        {/* Selected Project Details */}
        {selectedProject && (
          <div className="bg-white p-6 rounded-xl shadow">
            <button
              className="text-blue-600 mb-4"
              onClick={() => setSelectedProject(null)}
            >
              ← Back
            </button>
            <h3 className="text-xl font-semibold mb-2">{selectedProject.name}</h3>
            <p className="text-gray-700 mb-2">{selectedProject.description}</p>
            <p className="font-semibold mt-2">Modules:</p>
            <ul className="list-disc list-inside">
              {selectedProject.modules.map((mod, idx) => (
                <li key={idx}>{mod}</li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </div>
  );
}
