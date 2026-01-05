/**
 * Local Storage Utilities
 * Manages users and agents data in browser local storage
 */

import { User, Agent } from "@/data/mockData";
import { mockUsers, mockAgents } from "@/data/mockData";

const USERS_STORAGE_KEY = "ashna_ai_users";
const AGENTS_STORAGE_KEY = "ashna_ai_agents";

// Initialize local storage with mock data if empty
function initializeStorage() {
  if (typeof window === "undefined") return;

  if (!localStorage.getItem(USERS_STORAGE_KEY)) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(mockUsers));
  }

  if (!localStorage.getItem(AGENTS_STORAGE_KEY)) {
    localStorage.setItem(AGENTS_STORAGE_KEY, JSON.stringify(mockAgents));
  }
}

// Get users from local storage
export function getUsers(): User[] {
  if (typeof window === "undefined") return mockUsers;
  
  initializeStorage();
  const stored = localStorage.getItem(USERS_STORAGE_KEY);
  if (!stored) return mockUsers;
  
  try {
    return JSON.parse(stored);
  } catch {
    return mockUsers;
  }
}

// Add a new user
export function addUser(user: Omit<User, "id" | "lastActive" | "createdAt">): User {
  if (typeof window === "undefined") {
    throw new Error("Cannot add user: window is not available");
  }

  initializeStorage();
  const users = getUsers();
  
  const newUser: User = {
    ...user,
    id: Date.now().toString(),
    lastActive: "Just now",
    createdAt: new Date().toISOString().split("T")[0],
  };

  users.push(newUser);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  
  return newUser;
}

// Delete a user
export function deleteUser(userId: string): void {
  if (typeof window === "undefined") return;

  const users = getUsers();
  const filtered = users.filter((u) => u.id !== userId);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(filtered));
}

// Get agents from local storage
export function getAgents(): Agent[] {
  if (typeof window === "undefined") return mockAgents;
  
  initializeStorage();
  const stored = localStorage.getItem(AGENTS_STORAGE_KEY);
  if (!stored) return mockAgents;
  
  try {
    return JSON.parse(stored);
  } catch {
    return mockAgents;
  }
}

// Add a new agent
export function addAgent(agent: Omit<Agent, "id" | "usageCount" | "lastUsed" | "createdAt" | "status"> & { image?: string }): Agent {
  if (typeof window === "undefined") {
    throw new Error("Cannot add agent: window is not available");
  }

  initializeStorage();
  const agents = getAgents();
  
  const newAgent: Agent = {
    ...agent,
    id: Date.now().toString(),
    usageCount: 0,
    lastUsed: "Just now",
    createdAt: new Date().toISOString().split("T")[0],
    status: "active",
    image: agent.image || undefined, // Use uploaded image or default to undefined (will show logo)
  };

  agents.push(newAgent);
  localStorage.setItem(AGENTS_STORAGE_KEY, JSON.stringify(agents));
  
  return newAgent;
}

// Delete an agent
export function deleteAgent(agentId: string): void {
  if (typeof window === "undefined") return;

  const agents = getAgents();
  const filtered = agents.filter((a) => a.id !== agentId);
  localStorage.setItem(AGENTS_STORAGE_KEY, JSON.stringify(filtered));
}

