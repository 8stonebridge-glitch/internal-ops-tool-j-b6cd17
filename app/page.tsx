"use client";

import { Card, CardHeader, CardContent } from "@aes/ui";
import { useAuth } from "@clerk/nextjs";

const features = [
  { name: "User Dashboard", route: "/user-dashboard", description: "User dashboard" },
  { name: "Settings Page", route: "/settings-page", description: "Settings page" },
  { name: "Role-based Access Control", route: "/role-based-access-control", description: "Role-based access control" },
  { name: "User Authentication", route: "/user-authentication", description: "User Authentication" },
  { name: "Task Board", route: "/task-board", description: "Task Board" },
  { name: "Manage App Settings", route: "/manage-app-settings", description: "Manage App Settings" },
  { name: "Manage Application", route: "/manage-application", description: "Manage Application" },
  { name: "System Management", route: "/system-management", description: "System Management" },
  { name: "Clerk Authentication", route: "/clerk-authentication", description: "Clerk Authentication" },
  { name: "Task Management", route: "/task-management", description: "Task Management" },
  { name: "View Tasks", route: "/view-tasks", description: "View Tasks" },
  { name: "Create Task", route: "/create-task", description: "Create Task" },
  { name: "Create/Edit Task Form", route: "/create-edit-task-form", description: "Create/Edit Task Form" },
];

export default function DashboardPage() {
  const { orgId } = useAuth();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Welcome to Internal Ops Tool</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feature) => (
          <Card key={feature.name}>
            <CardHeader>
              <h2 className="text-xl font-semibold">{feature.name}</h2>
            </CardHeader>
            <CardContent>
              <p>{feature.description}</p>
              <a href={feature.route} className="text-blue-500 hover:underline">
                Go to {feature.name}
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}