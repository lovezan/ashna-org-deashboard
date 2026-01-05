/**
 * Mock Data for Ashna AI Admin Dashboard
 * 
 * This file contains sample data structures and mock data used for development and testing.
 * In production, this would be replaced with API calls to fetch real data.
 */

// User interface - represents a user in the system
export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "teacher" | "staff";
  status: "active" | "inactive";
  avatar?: string;
  lastActive: string;
  createdAt: string;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  type: "tutor" | "assistant" | "grader" | "counselor";
  status: "active" | "inactive" | "training";
  usageCount: number;
  lastUsed: string;
  createdAt: string;
  image?: string; // Optional image URL or base64 data URL
}

export interface DashboardStats {
  totalUsers: number;
  activeAgents: number;
  totalInteractions: number;
  avgResponseTime: string;
}

export const mockUsers: User[] = [
  {
    id: "1",
    name: "Talib Hassan",
    email: "talib@gmail.com",
    role: "student",
    status: "active",
    lastActive: "2 hours ago",
    createdAt: "2024-09-15",
  },
  {
    id: "2",
    name: "Ansh Sharma",
    email: "ansh.sharma@gmail.com",
    role: "teacher",
    status: "active",
    lastActive: "30 minutes ago",
    createdAt: "2024-08-01",
  },
  {
    id: "3",
    name: "Ritik Kumar",
    email: "ritik.kumar@gmail.com",
    role: "student",
    status: "active",
    lastActive: "1 hour ago",
    createdAt: "2024-09-20",
  },
  {
    id: "4",
    name: "Priya Singh",
    email: "priya.singh@gmail.com",
    role: "staff",
    status: "active",
    lastActive: "5 hours ago",
    createdAt: "2024-07-10",
  },
  {
    id: "5",
    name: "Rahul Verma",
    email: "rahul.verma@gmail.com",
    role: "teacher",
    status: "inactive",
    lastActive: "2 days ago",
    createdAt: "2024-06-15",
  },
  {
    id: "6",
    name: "Kavya Patel",
    email: "kavya.patel@gmail.com",
    role: "student",
    status: "active",
    lastActive: "45 minutes ago",
    createdAt: "2024-10-01",
  },
  {
    id: "7",
    name: "Arjun Mehta",
    email: "arjun.mehta@gmail.com",
    role: "student",
    status: "active",
    lastActive: "3 hours ago",
    createdAt: "2024-09-25",
  },
  {
    id: "8",
    name: "Sneha Reddy",
    email: "sneha.reddy@gmail.com",
    role: "teacher",
    status: "active",
    lastActive: "1 day ago",
    createdAt: "2024-08-20",
  },
];

export const mockAgents: Agent[] = [
  {
    id: "1",
    name: "Math Tutor Pro",
    description: "Advanced mathematics tutoring agent for algebra, calculus, and statistics",
    type: "tutor",
    status: "active",
    usageCount: 1247,
    lastUsed: "10 minutes ago",
    createdAt: "2024-08-01",
  },
  {
    id: "2",
    name: "Essay Grader",
    description: "AI-powered essay grading with detailed feedback and suggestions",
    type: "grader",
    status: "active",
    usageCount: 892,
    lastUsed: "1 hour ago",
    createdAt: "2024-08-15",
  },
  {
    id: "3",
    name: "Study Buddy",
    description: "General learning assistant for homework help and study planning",
    type: "assistant",
    status: "active",
    usageCount: 2103,
    lastUsed: "5 minutes ago",
    createdAt: "2024-07-20",
  },
  {
    id: "4",
    name: "Career Guide",
    description: "Academic counseling and career path recommendations",
    type: "counselor",
    status: "training",
    usageCount: 156,
    lastUsed: "3 days ago",
    createdAt: "2024-10-01",
  },
  {
    id: "5",
    name: "Science Lab Assistant",
    description: "Lab procedure guidance and scientific concept explanations",
    type: "tutor",
    status: "active",
    usageCount: 634,
    lastUsed: "2 hours ago",
    createdAt: "2024-09-01",
  },
];

export const mockDashboardStats: DashboardStats = {
  totalUsers: 1247,
  activeAgents: 5,
  totalInteractions: 45678,
  avgResponseTime: "1.2s",
};
