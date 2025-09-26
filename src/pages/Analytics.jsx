import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";

// Sample Projects Array
const projects = [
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

// Status color mapping
const STATUS_COLORS = {
  Pending: "#FFBB28",
  Started: "#0088FE",
  Completed: "#00C49F",
};

export default function Analytics() {
  // Sample Data
  const totalWorkers = 25;
  const completedProjectRate = 78; // in %

  // Compute project progress based on module completion
  const projectData = projects.map((proj) => {
    const totalModules = proj.modules.length;
    const completedModules = proj.modules.filter((m) => m.completed).length;
    const progress = Math.round((completedModules / totalModules) * 100);
    return { name: proj.name, progress, status: proj.status };
  });

  const workerDistribution = [
    { name: "Team A", value: 10 },
    { name: "Team B", value: 8 },
    { name: "Team C", value: 7 },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-full">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 pt-16 p-6 bg-gray-100">
        <TopBar onLogout={() => console.log("Logout")} />

        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Analytics</h2>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-gray-700">Total Workers</h3>
            <p className="text-3xl font-bold text-blue-600">{totalWorkers}</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-gray-700">Completed Project Rate</h3>
            <p className="text-3xl font-bold text-green-600">{completedProjectRate}%</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Bar Chart */}
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-gray-700 mb-4">Project Progress</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={projectData}>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="progress">
                  {projectData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={STATUS_COLORS[entry.status] || "#8884d8"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-gray-700 mb-4">Worker Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={workerDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {workerDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart */}
        <div className="bg-white p-4 rounded-xl shadow mt-6">
          <h3 className="font-semibold text-gray-700 mb-4">Projects Completed Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={[
                { month: "Jan", completed: 2 },
                { month: "Feb", completed: 5 },
                { month: "Mar", completed: 7 },
                { month: "Apr", completed: 3 },
                { month: "May", completed: 8 },
              ]}
            >
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="completed" stroke="#82ca9d" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
