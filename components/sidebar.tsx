```typescript
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, LayoutDashboard, Settings, Shield, User, ClipboardList, Sliders, Server, Lock, List, PlusCircle, Edit } from "lucide-react";
import { Card, CardHeader, CardContent } from "@aes/ui";

export function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Dashboard", route: "/", icon: <Home /> },
    { name: "User Dashboard", route: "/user-dashboard", icon: <LayoutDashboard /> },
    { name: "Settings Page", route: "/settings-page", icon: <Settings /> },
    { name: "Role-based Access Control", route: "/role-based-access-control", icon: <Shield /> },
    { name: "User Authentication", route: "/user-authentication", icon: <User /> },
    { name: "Task Board", route: "/task-board", icon: <ClipboardList /> },
    { name: "Manage App Settings", route: "/manage-app-settings", icon: <Sliders /> },
    { name: "Manage Application", route: "/manage-application", icon: <Server /> },
    { name: "System Management", route: "/system-management", icon: <Lock /> },
    { name: "Clerk Authentication", route: "/clerk-authentication", icon: <User /> },
    { name: "Task Management", route: "/task-management", icon: <List /> },
    { name: "View Tasks", route: "/view-tasks", icon: <List /> },
    { name: "Create Task", route: "/create-task", icon: <PlusCircle /> },
    { name: "Create/Edit Task Form", route: "/create-edit-task-form", icon: <Edit /> },
  ];

  return (
    <Card className="bg-gray-950 text-white w-64 min-h-screen">
      <CardHeader>
        <h1 className="text-xl font-bold">Internal Ops Tool</h1>
      </CardHeader>
      <CardContent>
        <nav>
          <ul>
            {links.map((link) => (
              <li key={link.route} className={pathname === link.route ? "bg-gray-800" : ""}>
                <Link href={link.route} className="flex items-center p-2 hover:bg-gray-800">
                  {link.icon}
                  <span className="ml-3">{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </CardContent>
    </Card>
  );
}
```