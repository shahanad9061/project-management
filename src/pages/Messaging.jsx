import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

export default function Messaging() {
  const [conversations, setConversations] = useState([
    { id: 1, name: "Alice", messages: [{ text: "Hi there!", sender: "Alice" }] },
    { id: 2, name: "Bob", messages: [{ text: "Hello!", sender: "Bob" }] },
  ]);

  const [activeConversationId, setActiveConversationId] = useState(1);
  const [newMessage, setNewMessage] = useState("");

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const updatedConversations = conversations.map(c => {
      if (c.id === activeConversationId) {
        return {
          ...c,
          messages: [...c.messages, { text: newMessage, sender: "You" }]
        };
      }
      return c;
    });

    setConversations(updatedConversations);
    setNewMessage("");
  };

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
          {/* Conversation List */}
          <div className="w-64 bg-white rounded-xl shadow flex flex-col">
            <h3 className="p-4 font-semibold border-b">Conversations</h3>
            <ul className="flex-1 overflow-y-auto">
              {conversations.map(c => (
                <li
                  key={c.id}
                  onClick={() => setActiveConversationId(c.id)}
                  className={`p-3 cursor-pointer hover:bg-gray-100 ${
                    c.id === activeConversationId ? "bg-gray-200" : ""
                  }`}
                >
                  {c.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Chat Window */}
          <div className="flex-1 bg-white rounded-xl shadow flex flex-col">
            <div className="p-4 border-b font-semibold">
              {activeConversation ? activeConversation.name : "Select a conversation"}
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-2">
              {activeConversation?.messages.map((m, index) => (
                <div
                  key={index}
                  className={`p-2 rounded ${
                    m.sender === "You" ? "bg-blue-600 text-white self-end" : "bg-gray-200 self-start"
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
              />
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                onClick={sendMessage}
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
