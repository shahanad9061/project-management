import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Meetings() {
  const [meetings, setMeetings] = useState([
    { id: 1, title: "Team Sync", time: "10:00", date: "2025-09-27", participants: ["Alice", "Bob"] },
  ]);

  const [newMeeting, setNewMeeting] = useState({ title: "", time: "", date: "", participants: "" });

  const addMeeting = () => {
    if (!newMeeting.title || !newMeeting.time || !newMeeting.date) return;
    const participantsArray = newMeeting.participants.split(",").map(p => p.trim());
    setMeetings([...meetings, { id: Date.now(), ...newMeeting, participants: participantsArray }]);
    setNewMeeting({ title: "", time: "", date: "", participants: "" });
  };

  // Helper function to check if a meeting has ended
  const isMeetingEnded = (date, time) => {
    const meetingDateTime = new Date(`${date}T${time}`);
    return new Date() > meetingDateTime;
  };

  return (
    <div className="flex min-h-screen">
      {/* Fixed Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-full">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 p-6 bg-gray-100">
        <h2 className="text-3xl font-semibold mb-6">Meetings</h2>

        {/* Add Meeting Form */}
        <div className="mb-6 bg-white p-4 rounded-xl shadow flex flex-col gap-3">
          <input
            type="text"
            placeholder="Title"
            className="border p-2 rounded"
            value={newMeeting.title}
            onChange={(e) => setNewMeeting({ ...newMeeting, title: e.target.value })}
          />
          <input
            type="time"
            className="border p-2 rounded"
            value={newMeeting.time}
            onChange={(e) => setNewMeeting({ ...newMeeting, time: e.target.value })}
          />
          <input
            type="date"
            className="border p-2 rounded"
            value={newMeeting.date}
            onChange={(e) => setNewMeeting({ ...newMeeting, date: e.target.value })}
          />
          <input
            type="text"
            placeholder="Participants (comma separated)"
            className="border p-2 rounded"
            value={newMeeting.participants}
            onChange={(e) => setNewMeeting({ ...newMeeting, participants: e.target.value })}
          />
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded w-32"
            onClick={addMeeting}
          >
            Add Meeting
          </button>
        </div>

        {/* Meetings List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {meetings.map((m) => {
            const ended = isMeetingEnded(m.date, m.time);
            return (
              <div key={m.id} className="bg-white p-4 rounded-xl shadow">
                <h3 className="font-semibold text-gray-700">{m.title}</h3>
                <p className="text-gray-500">{m.date} | {m.time}</p>
                <p className="text-gray-600 mt-2">
                  Participants: {m.participants.join(", ")}
                </p>
                {ended ? (
                  <span className="mt-2 inline-block bg-gray-400 text-white px-3 py-1 rounded">Ended</span>
                ) : (
                  <a
                    href={`https://meet.jit.si/${m.id}`}
                    target="_blank"
                    className="mt-2 inline-block bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    Join Meeting
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
