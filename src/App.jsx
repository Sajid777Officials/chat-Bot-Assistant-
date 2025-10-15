import { useState } from "react";
import "./App.css";
import "./index.css";

function App() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);

  const handleAsk = () => {
    if (!query.trim()) return;
    setMessages([...messages, { role: "user", text: query }]);
    setQuery("");
  };

  return (
    <div className="grid grid-cols-5 h-screen text-center">
      {/* Sidebar - Query History */}
      <div className="col-span-1 bg-zinc-800 text-white p-4 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Query History</h2>
        {messages.length === 0 ? (
          <p className="text-gray-400 text-sm">No queries yet</p>
        ) : (
          <ul className="space-y-2 text-left">
            {messages.map((msg, i) => (
              <li
                key={i}
                className="bg-zinc-700 p-2 rounded-md text-sm truncate"
                title={msg.text}
              >
                {msg.text}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Main Section */}
      <div className="col-span-4 flex flex-col justify-between bg-zinc-900">
        {/* Content Area */}
        <div className="flex-grow flex items-center justify-center text-white">
          {messages.length === 0 ? (
            <h1 className="text-4xl font-semibold tracking-wide">
              Welcome to Your Assistant
            </h1>
          ) : (
            <div className="flex flex-col space-y-4 p-6 w-full max-w-2xl">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className="self-end bg-amber-500 text-black px-4 py-2 rounded-xl max-w-md"
                >
                  {msg.text}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Input Section */}
        <div className="bg-zinc-800 w-3/5 p-2 text-white m-auto mb-10 rounded-3xl border border-zinc-600 flex items-center shadow-lg">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAsk()}
            className="w-full h-12 p-4 bg-transparent outline-none text-lg"
            placeholder="Ask me anything..."
          />
          <button
            onClick={handleAsk}
            className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-6 py-2 rounded-2xl transition-all duration-200"
          >
            Ask
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;