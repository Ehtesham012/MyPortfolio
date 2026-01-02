"use client";
import { useState } from "react";

export default function Chatbot() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setReply("");

    try {
      const res = await fetch(
        "https://myportfolio-backend-l7o0.onrender.com/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ message })
        }
      );

      const data = await res.json();
      setReply(data.reply || "No response from chatbot.");
    } catch (error) {
      setReply("Chatbot error: backend not responding.");
    } finally {
      setLoading(false);
      setMessage("");
    }
  };

  return (
    <div className="fixed bottom-4 left-4 bg-gray-900 text-white p-4 rounded-lg shadow-lg w-72 border border-gray-700">
      <h3 className="font-bold mb-2">Ask about me</h3>

      <input
        className="border border-gray-600 bg-gray-800 text-white w-full p-2 text-sm rounded"
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Type your question..."
      />

      <button
        onClick={sendMessage}
        className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-1 rounded"
      >
        {loading ? "Thinking..." : "Send"}
      </button>

      {reply && (
        <p className="mt-3 text-sm text-gray-200">
          {reply}
        </p>
      )}
    </div>
  );
}
