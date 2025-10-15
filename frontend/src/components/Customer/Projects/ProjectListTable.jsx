import { useState, useMemo, useEffect } from "react";
import { Search, Plus, Filter,
  AlertCircle,
  CheckCircle2,
  Clock,
  XCircle } from "lucide-react";
import { projectService } from "../../../services/projectService";
import ProjectImg from "../../../assets/img/Nft4.png";
import Badge from "./Badge";
import Modal from "./Modal";
import { openProjectModal } from "../popup/CreateProjectForm";
import { useNavigate } from "react-router-dom";

const ProjectManagementPage = (props) => {
  const navigate = useNavigate();
  const { userId } = props;
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [projects, setProjects] = useState([]);

  const fetchCustomerProject = async () => {
    try {
      const data = await projectService.customerProjects(userId);
      setProjects(data.projects);
    } catch (error) {
      console.error("Error fetching customer projects:", error);
    }
  };

  useEffect(() => {
    fetchCustomerProject();
  }, [userId]);

  // Filter and search projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.pro_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.pro_technologies
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "All" || project.status_name === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [projects, searchTerm, statusFilter]);

  // Calculate project counts
  const projectCounts = useMemo(() => {
    return {
      active: projects.filter((p) => p.status_name === "On Going").length,
      pending: projects.filter((p) => p.status_name === "Pending").length,
      incomplete: projects.filter((p) => p.status_name === "Incomplete").length,
      completed: projects.filter((p) => p.status_name === "Completed").length,
    };
  }, [projects]);

  const handleCreateProject = (formData) => {
    const newProject = {
      id: Date.now(),
      image: ProjectImg,
      projectName: formData.projectName,
      description: formData.description,
      status: formData.status,
    };
    setProjects([...projects, newProject]);
    setIsCreateModalOpen(false);
  };

  const handleProjectCreateClick = async (id) => {
    const projectData = await openProjectModal(id);
  };
  

  const handleViewProject = (projectName) => {
    console.log("Viewing project:", projectName);
    // Add your view logic here 
    const encodedName = encodeURIComponent(projectName);
    navigate(`/customer/projects/${encodedName}`);
  };

  const getBadgeColor = (status) => {
    switch (status) {
      case "On Going":
        return "success";
      case "Pending":
        return "warning";
      case "Completed":
        return "success";
      case "Incomplete":
        return "error";
      default:
        return "default";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
       
        {/* Stats Cards - Moved to top */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-yellow-100 text-sm font-medium mb-1">
                          Pending Projects
                        </p>
                        <p className="text-3xl font-bold text-white">
                          {projectCounts.pending}
                        </p>
                      </div>
                      <Clock className="w-10 h-10 text-yellow-100 opacity-80" />
                    </div>
                  </div>
        
                  <div className="bg-gradient-to-br from-blue-400 to-blue-500 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100 text-sm font-medium mb-1">
                          On Going Projects
                        </p>
                        <p className="text-3xl font-bold text-white">
                          {projectCounts.active}
                        </p>
                      </div>
                      <AlertCircle className="w-10 h-10 text-blue-100 opacity-80" />
                    </div>
                  </div>
        
                  <div className="bg-gradient-to-br from-green-400 to-green-500 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100 text-sm font-medium mb-1">
                          Completed Projects
                        </p>
                        <p className="text-3xl font-bold text-white">
                          {projectCounts.completed}
                        </p>
                      </div>
                      <CheckCircle2 className="w-10 h-10 text-green-100 opacity-80" />
                    </div>
                  </div>
        
                  <div className="bg-gradient-to-br from-red-400 to-red-500 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-red-100 text-sm font-medium mb-1">
                          Incomplete Projects
                        </p>
                        <p className="text-3xl font-bold text-white">
                          {projectCounts.incomplete}
                        </p>
                      </div>
                      <XCircle className="w-10 h-10 text-red-100 opacity-80" />
                    </div>
                  </div>
                </div>

        {/* Controls */}
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="All">All Status</option>
                <option value="On Going">On Going</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
                <option value="Incomplete">Incomplete</option>
              </select>
            </div>

            {/* Create Project Button */}
            <button
              onClick={() => handleProjectCreateClick(userId)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 whitespace-nowrap"
            >
              <Plus size={18} />
              Create Project
            </button>
          </div>
        </div>

        {/* Projects Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Project
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredProjects.map((project) => (
                  <tr
                    key={project.project_id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <img
                            className="h-10 w-10 rounded-full object-cover"
                            src={project.pro_img_url || ProjectImg}
                            alt={project.pro_title}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {project.pro_title}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="text-sm text-gray-900 dark:text-gray-300">
                        {project.pro_technologies}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <Badge
                        size="sm"
                        color={getBadgeColor(project.status_name)}
                      >
                        {project.status_name}
                      </Badge>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleViewProject(project.project_id)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 dark:text-gray-400 text-lg">
                No projects found
              </div>
              <p className="text-gray-400 dark:text-gray-500 mt-1">
                {searchTerm || statusFilter !== "All"
                  ? "Try adjusting your search or filter criteria"
                  : "Create your first project to get started"}
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ProjectManagementPage;
