// src/pages/Messaging.jsx
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

export default function Messaging() {
  const initialEmployees = [
    { id: 1, name: "Alice Johnson", email: "alice.johnson@example.com", role: "Admin" },
    { id: 2, name: "Bob Smith", email: "bob.smith@example.com", role: "SuperAdmin" },
    { id: 3, name: "Charlie Brown", email: "charlie.brown@example.com", role: "Employee" },
    { id: 4, name: "Diana Prince", email: "diana.prince@example.com", role: "Trainee" },
    { id: 5, name: "Ethan Hunt", email: "ethan.hunt@example.com", role: "Admin" },
    { id: 6, name: "Fiona Gallagher", email: "fiona.gallagher@example.com", role: "SuperAdmin" },
    { id: 7, name: "George Martin", email: "george.martin@example.com", role: "Employee" },
    { id: 8, name: "Hannah Lee", email: "hannah.lee@example.com", role: "Trainee" },
    { id: 9, name: "Ian Somerhalder", email: "ian.somerhalder@example.com", role: "Admin" },
    { id: 10, name: "Jessica Alba", email: "jessica.alba@example.com", role: "SuperAdmin" },
    { id: 11, name: "Kevin Hart", email: "kevin.hart@example.com", role: "Employee" },
    { id: 12, name: "Laura Palmer", email: "laura.palmer@example.com", role: "Trainee" },
    { id: 13, name: "Michael Scott", email: "michael.scott@example.com", role: "Admin" },
    { id: 14, name: "Nancy Drew", email: "nancy.drew@example.com", role: "SuperAdmin" },
    { id: 15, name: "Oscar Wilde", email: "oscar.wilde@example.com", role: "Employee" },
    { id: 16, name: "Pam Beesly", email: "pam.beesly@example.com", role: "Trainee" },
    { id: 17, name: "Quentin Tarantino", email: "quentin.tarantino@example.com", role: "Admin" },
    { id: 18, name: "Rachel Green", email: "rachel.green@example.com", role: "SuperAdmin" },
    { id: 19, name: "Steve Rogers", email: "steve.rogers@example.com", role: "Employee" },
    { id: 20, name: "Tina Fey", email: "tina.fey@example.com", role: "Trainee" },
    { id: 21, name: "Uma Thurman", email: "uma.thurman@example.com", role: "Admin" },
    { id: 22, name: "Victor Stone", email: "victor.stone@example.com", role: "SuperAdmin" },
    { id: 23, name: "Wanda Maximoff", email: "wanda.maximoff@example.com", role: "Employee" },
    { id: 24, name: "Xander Cage", email: "xander.cage@example.com", role: "Trainee" },
    { id: 25, name: "Yara Shahidi", email: "yara.shahidi@example.com", role: "Admin" },
  ];

  const [conversations, setConversations] = useState(
    initialEmployees.map(emp => ({ id: emp.id, name: emp.name, messages: [] }))
  );

  const [activeConversationId, setActiveConversationId] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  const sendMessage = () => {
    if (!newMessage.trim() || !activeConversationId) return;

    const updatedConversations = conversations.map(c => {
      if (c.id === activeConversationId) {
        return {
          ...c,
          messages: [...c.messages, { text: newMessage, sender: "You" }],
        };
      }
      return c;
    });

    setConversations(updatedConversations);
    setNewMessage("");
  };

  // Filter employees by search
  const filteredEmployees = conversations.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-full">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-64 pt-16 bg-gray-100 flex flex-col">
        <TopBar onLogout={() => console.log("Logout")} />

        <div className="flex flex-1 p-6 gap-6">
          {/* Employee / Conversation List */}
          <div className="w-64 bg-white rounded-xl shadow flex flex-col">
            <h3 className="p-4 font-semibold border-b">Employees</h3>

            {/* Search */}
            <div className="p-3 border-b">
              <input
                type="text"
                placeholder="Search employees..."
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <ul className="flex-1 overflow-y-auto">
              {filteredEmployees.map(emp => (
                <li
                  key={emp.id}
                  onClick={() => setActiveConversationId(emp.id)}
                  className={`p-3 cursor-pointer hover:bg-gray-100 ${
                    emp.id === activeConversationId ? "bg-gray-200" : ""
                  }`}
                >
                  {emp.name}
                </li>
              ))}
              {filteredEmployees.length === 0 && (
                <li className="p-3 text-gray-400">No employees found.</li>
              )}
            </ul>
          </div>

          {/* Chat Window */}
          <div className="flex-1 bg-white rounded-xl shadow flex flex-col">
            <div className="p-4 border-b font-semibold">
              {activeConversation ? activeConversation.name : "Select an employee to chat"}
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-2">
              {activeConversation?.messages.map((m, index) => (
                <div
                  key={index}
                  className={`p-2 rounded ${
                    m.sender === "You"
                      ? "bg-blue-600 text-white self-end"
                      : "bg-gray-200 self-start"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            {/* Input Box */}
            <div className="p-4 border-t flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 border rounded px-3 py-2"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                disabled={!activeConversationId}
              />
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                onClick={sendMessage}
                disabled={!activeConversationId}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
