import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const socket = useMemo(() => {
    return io({
      path: "/api/socket_io",
    });
  }, []);

  useEffect(() => {
    fetch("/api/socket");

    function onMessage(text) {
      setMessages((prev) => [...prev, String(text ?? "")]);
    }

    socket.on("message", onMessage);

    return () => {
      socket.off("message", onMessage);
      socket.disconnect();
    };
  }, [socket]);

  function send() {
    const text = input.trim();
    if (!text) return;
    socket.emit("message", text);
    setInput("");
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-10">
        <h1 className="text-2xl font-semibold">Socket.IO chat</h1>

        <div className="flex gap-2">
          <input
            className="h-11 flex-1 rounded-md border border-zinc-200 bg-white px-3 outline-none focus:border-zinc-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") send();
            }}
            placeholder="Type a message…"
          />
          <button
            className="h-11 rounded-md bg-zinc-900 px-4 font-medium text-white hover:bg-zinc-800"
            onClick={send}
            type="button"
          >
            Send
          </button>
        </div>

        <div className="min-h-[280px] rounded-md border border-zinc-200 bg-white p-3">
          <div className="flex flex-col gap-2">
            {messages.map((m, idx) => (
              <div
                key={`${idx}-${m}`}
                className="w-fit max-w-full rounded-md bg-zinc-100 px-3 py-2 text-sm"
              >
                {m}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
