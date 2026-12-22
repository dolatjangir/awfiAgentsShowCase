"use client";

import React, { createContext, useContext, useState } from "react";

export interface AIAgent {
  id: string;
  name: string;
  description: string;
  type: string;
  status: string;
  campaign?: string;
  targetSegment?: string;
}
     
interface AIAgentContextValue {
  selectedAgent: AIAgent | null;
  setSelectedAgent: React.Dispatch<React.SetStateAction<AIAgent | null>>;
}

const AIAgentContext = createContext<AIAgentContextValue | null>(null);

/** Lightweight state provider. It does not render dialogs, popups or workspaces. */
export function AIAgentDialogProvider({ children }: { children: React.ReactNode }) {
  const [selectedAgent, setSelectedAgent] = useState<AIAgent | null>({
    id: "demo-mining-agent",
    name: "Social Mining Agent",
    description: "Discover demand signals and market opportunities.",
    type: "Mining",
    status: "active",
  });

  return (
    <AIAgentContext.Provider value={{ selectedAgent, setSelectedAgent }}>
      {children}
    </AIAgentContext.Provider>
  );
}

export function useAIAgentDialog() {
  const context = useContext(AIAgentContext);
  if (!context) throw new Error("useAIAgentDialog must be used inside AIAgentDialogProvider");
  return context;
}
