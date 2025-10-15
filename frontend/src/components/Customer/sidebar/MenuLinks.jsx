import {
  MdDashboard,
  MdFolderOpen,
  MdChecklist,
  MdAccountCircle,
  MdShoppingCart 
} from "react-icons/md";

const routes = [
  {
    name: "Dashboard",
    role: [3],
    layout: "/customer",
    path: "",
    icon: <MdDashboard className="h-6 w-6" />,
  },
  {
    name: "Projects",
    role: [3],
    layout: "/customer",
    path: "projects",
    icon: <MdFolderOpen className="h-6 w-6" />,
  },
  {
    name: "Tasks List",
    role: [3],
    layout: "/customer",
    path: "tasks",
    icon: <MdChecklist className="h-6 w-6" />,
  },
  {
    name: "Products Services",
    role: [3],
    layout: "/customer",
    path: "product-services",
    icon: <MdShoppingCart  className="h-6 w-6" />,
  },
  {
    name: "Profile",
    role: [3],
    layout: "/customer",
    path: "profile",
    icon: <MdAccountCircle className="h-6 w-6" />,
  },
  // Hidden route for project details (won't show in sidebar)
  {
    name: "Project Details",
    role: [3],
    layout: "/customer",
    path: "projects/:projectId",
    hidden: true, // Add this flag
  }
];

export default routes;