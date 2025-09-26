import Sidebar from "../components/Sidebar";
import TopBar from "../components/Topbar";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      {/* Fixed Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-full">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 p-6 bg-gray-100">
        <TopBar/>
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Dashboard</h2>

        {/* Example Widgets */}
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-gray-700">Active Projects</h3>
            <p className="text-2xl text-blue-600">5</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-gray-700">Meetings Today</h3>
            <p className="text-2xl text-green-600">3</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold text-gray-700">New Messages</h3>
            <p className="text-2xl text-red-600">12</p>
          </div>
        </div>
      </div>
    </div>
  );
}
