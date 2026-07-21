"use client";

import { useState } from "react";
import { useRole } from "@/components/layout/RoleContext";
import { getAiResponse } from "@/lib/mockData";
import { ChatMessage } from "@/lib/types";
import WorkspaceHeader from "./WorkspaceHeader";
import ChatWindow from "./ChatWindow";
import WorkspaceSidebar from "./WorkspaceSidebar";

let idCounter = 0;
function nextId() {
  idCounter += 1;
  return `msg-${idCounter}`;
}

export default function AiWorkspace() {
  const { role } = useRole();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    const userMsg: ChatMessage = { id: nextId(), role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);

    const delay = 700 + Math.random() * 500;
    window.setTimeout(() => {
      const { content, richContent } = getAiResponse(trimmed, role);
      const aiMsg: ChatMessage = {
        id: nextId(),
        role: "assistant",
        content,
        richContent,
        animate: true,
      };
      setThinking(false);
      setMessages((prev) => [...prev, aiMsg]);
    }, delay);
  };

  return (
    <div>
      <WorkspaceHeader />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px]">
        <ChatWindow messages={messages} input={input} thinking={thinking} onInputChange={setInput} onSend={send} />
        <WorkspaceSidebar onSelect={send} />
      </div>
    </div>
  );
}
