import {
  MdDashboard,
  MdPeople,
  MdGroups,
  MdWork,
  MdFolderOpen,
  MdChecklist,
  MdManageAccounts,
  MdAccountCircle
} from "react-icons/md";

const routes = [
  {
    name: "Dashboard",
    role: [1, 2,3, 4],
    layout: "/employee",
    path: "",
    icon: <MdDashboard className="h-6 w-6" />,
  },
  {
    name: "Projects",
    role: [1,4],
    layout: "/employee",
    path: "projects",
    icon: <MdFolderOpen className="h-6 w-6" />,
  },
  {
    name: "Customer List",
    role: [1, 4],
    layout: "/employee",
    path: "customers",
    icon: <MdGroups className="h-6 w-6" />,
  },
  {
    name: "Employee List",
    role: [1, 4, 5],
    layout: "/employee",
    path: "employees",
    icon: <MdWork className="h-6 w-6" />,
  },
  {
    name: "User List",
    role: [1, 4],
    layout: "/employee",
    path: "users",
    icon: <MdManageAccounts className="h-6 w-6" />,
  },
  {
    name: "Tasks List",
    role: [1, 4],
    layout: "/employee",
    path: "tasks",
    icon: <MdChecklist className="h-6 w-6" />,
  },
  {
    name: "Profile",
    role: [1, 2, 3, 4],
    layout: "/employee",
    path: "profile",
    icon: <MdAccountCircle className="h-6 w-6" />,
  },
  {
    name: "My Workspace",
    role: [2],
    layout: "/employee",
    path: "workspace",
    icon: <MdFolderOpen className="h-6 w-6" />,
  },
  // Hidden route for project details (won't show in sidebar)
  {
    name: "Project Details",
    role: [3],
    layout: "/customer",
    path: "projects/:id",
    hidden: true, // Add this flag
  },
  {
    name: "Customer Details",
    role: [3],
    layout: "/customer",
    path: "customers/:id",
    hidden: true, // Add this flag
  },
  {
    name: "Employee Details",
    role: [3],
    layout: "/customer",
    path: "employees/:id",
    hidden: true, // Add this flag
  },
  {
    name: "Users Details",
    role: [3],
    layout: "/customer",
    path: "users/:id",
    hidden: true, // Add this flag
  }
];

export default routes;