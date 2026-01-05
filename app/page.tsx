/**
 * Dashboard page - Main landing page showing overview statistics and quick actions
 * This is the home page of the application (route: /)
 */
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Bot,
  MessageSquare,
  Clock,
  ArrowRight,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { mockDashboardStats } from "@/data/mockData";
import { getAgents, getUsers } from "@/lib/localStorage";
import { Agent } from "@/data/mockData";

export default function Dashboard() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    setAgents(getAgents());
    setUserCount(getUsers().length);
  }, []);
  // Dashboard statistics cards configuration
  const activeAgentsCount = agents.filter(a => a.status === "active").length;
  const stats = [
    {
      title: "Total Users",
      value: userCount.toLocaleString(),
      icon: Users,
      trend: "+12% this month",
    },
    {
      title: "Active Agents",
      value: activeAgentsCount,
      icon: Bot,
      trend: `${agents.filter(a => a.status === "training").length} in training`,
    },
    {
      title: "Interactions",
      value: mockDashboardStats.totalInteractions.toLocaleString(),
      icon: MessageSquare,
      trend: "+24% this week",
    },
    {
      title: "Avg Response",
      value: mockDashboardStats.avgResponseTime,
      icon: Clock,
      trend: "0.3s faster",
    },
  ];

  // Get the 3 most recent agents for the preview section
  const recentAgents = agents.slice(0, 3);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-foreground">
          Welcome back
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s what&apos;s happening with your AI agents today.
        </p>
      </div>

      {/* Statistics Grid - Shows key metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-border/50 shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-semibold text-foreground">
                      {stat.value}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <TrendingUp className="w-3 h-3 text-primary" />
                      <span>{stat.trend}</span>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-accent">
                    <Icon className="w-5 h-5 text-accent-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions Card - Common tasks users can perform */}
      <Card className="border-border/50 shadow-soft">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/deploy">
              Deploy New Agent
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/users">Manage Users</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/agents">View All Agents</Link>
          </Button>
        </CardContent>
      </Card>

      {/* Recent Agents Preview - Shows active agents */}
      <Card className="border-border/50 shadow-soft">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-lg font-medium">Active Agents</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/agents" className="text-primary">
              View all
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAgents.map((agent) => (
              <div
                key={agent.id}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-accent w-10 h-10 flex items-center justify-center overflow-hidden">
                    {agent.image ? (
                      <img
                        src={agent.image}
                        alt={agent.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <img
                        src="/logo.webp"
                        alt="Ashna AI"
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{agent.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {agent.usageCount.toLocaleString()} interactions
                    </p>
                  </div>
                </div>
                <Badge
                  variant={agent.status === "active" ? "default" : "secondary"}
                  className={
                    agent.status === "active"
                      ? "bg-primary/10 text-primary border-0"
                      : ""
                  }
                >
                  {agent.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

