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

export default function Analytics() {
  // Sample Data
  const totalWorkers = 25;
  const completedProjectRate = 78; // in %

  const projectData = [
    { name: "Project 1", progress: 80 },
    { name: "Project 2", progress: 45 },
    { name: "Project 3", progress: 60 },
    { name: "Project 4", progress: 90 },
  ];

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
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="progress" fill="#8884d8" />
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
