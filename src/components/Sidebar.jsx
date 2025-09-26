import { Link } from "react-router-dom";
import { BarChart2, FolderKanban, Users, MessageSquare, Lightbulb, User } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white shadow-lg flex flex-col">
      <h1 className="text-2xl font-bold text-blue-600 p-6 border-b">PM Tool</h1>

      <nav className="flex-1 p-4 space-y-2">
        <Link to="/analytics" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 text-gray-700">
          <BarChart2 className="w-5 h-5" /> Analytics
        </Link>
        <Link to="/projects" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 text-gray-700">
          <FolderKanban className="w-5 h-5" /> Projects
        </Link>
        <Link to="/meetings" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 text-gray-700">
          <Users className="w-5 h-5" /> Meetings
        </Link>
        <Link to="/messenger" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 text-gray-700">
          <MessageSquare className="w-5 h-5" /> Messenger
        </Link>
        <Link to="/ideas" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 text-gray-700">
          <Lightbulb className="w-5 h-5" /> Idea Generation
        </Link>
        <Link to="/employees" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 text-gray-700">
          <User className="w-5 h-5" /> Employees
        </Link>
      </nav>
    </div>
  );
}