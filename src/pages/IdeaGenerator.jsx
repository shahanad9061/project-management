import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

export default function IdeaGenerator() {
  const [topic, setTopic] = useState("");
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateIdea = async () => {
    if (!topic.trim()) return;
    setLoading(true);

    try {
      // Simulate AI response (replace this with actual API call)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const generatedIdeas = [
        `Innovative approach to ${topic}`,
        `Creative solution for ${topic}`,
        `New business idea involving ${topic}`,
      ];

      setIdeas(generatedIdeas);
    } catch (error) {
      console.error("Error generating ideas:", error);
    } finally {
      setLoading(false);
    }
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
          AI Idea Generator
        </h2>

        {/* Input Form */}
        <div className="bg-white p-6 rounded-xl shadow mb-6 flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter topic or keywords..."
            className="border p-3 rounded w-full"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <button
            className="bg-blue-600 text-white px-6 py-3 rounded w-40 hover:bg-blue-700"
            onClick={generateIdea}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Idea"}
          </button>
        </div>

        {/* Generated Ideas */}
        {ideas.length > 0 && (
          <div className="bg-white p-6 rounded-xl shadow flex flex-col gap-3">
            <h3 className="font-semibold text-gray-700 mb-2">Generated Ideas:</h3>
            <ul className="list-disc list-inside">
              {ideas.map((idea, index) => (
                <li key={index} className="text-gray-700">{idea}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
