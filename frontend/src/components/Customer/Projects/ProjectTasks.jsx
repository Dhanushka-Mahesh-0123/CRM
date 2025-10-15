// export default ProjectDetails;
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MdArrowBack, MdAdd, MdSearch, MdFilterList, MdCheckCircle, MdRadioButtonUnchecked, MdAccessTime } from "react-icons/md";
import { projectService } from "../../../services/projectService";
import { taskService } from "../../../services/taskService";
import TaskDetailsPopup from "../../employee/Tasks/TasksDetailsPopup";

const ProjectDetails = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();
  // const decodedProjectName = decodeURIComponent(projectName);

  const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [selectedTaskId, setSelectedTaskId] = useState(null);

  // Mock data - Replace with actual API calls
  const [projectData,setProjectData] = useState({});
  const [projectTasks,setProjectTasks] = useState([]);
  
   const fetchSingleProject = async () => {
       try {
         const projectSingle = await projectService.getSingleProjectData(projectId);
         const projectHaveALlTasks = await taskService.getAllTasksByProjectId(projectId);
         setProjectData(projectSingle.project);
         setProjectTasks(projectHaveALlTasks.tasks);
       } catch (error) {
         console.error("Error fetching single project:", error);
       }
     };
  
     useEffect(() => {
       fetchSingleProject();
     }, [projectId]);



  const viewOneTask = (taskId) => {
    setSelectedTaskId(taskId);
    setIsPopupOpen(true);
  }


  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 10;

  const handleBack = () => {
    navigate("/customer/projects");
  };

  // Calculate task counts
  const taskCounts = {
    pending: projectTasks.filter(t => t.tsk_sta_name === 'Pending').length,
    ongoing: projectTasks.filter(t => t.tsk_sta_name === 'In Progress').length,
    completed: projectTasks.filter(t => t.tsk_sta_name === 'Done').length,
    total: projectTasks.length
  };

  // // Filter tasks
  // const filteredTasks = projectTasks.filter(task => {
  //   const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()); //||
  //                        task.assignee.toLowerCase().includes(searchTerm.toLowerCase());
  //   const matchesStatus = statusFilter === "all" || task.tsk_sta_name === statusFilter;
  //   return matchesSearch && matchesStatus;
  // });
  // Filter tasks
const filteredTasks = projectTasks.filter(task => {
  const title = task.task_title || "";       // fallback to empty string
  const assignee = task.assignee_name || ""; // fallback to empty string

  const matchesSearch =
    title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assignee.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === "all" || task.tsk_sta_name === statusFilter;

  return matchesSearch && matchesStatus;
});


  // Pagination
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = filteredTasks.slice(indexOfFirstTask, indexOfLastTask);
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Done': return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case 'In Progress': return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case 'Pending': return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "Done": return <MdCheckCircle className="h-5 w-5" />;
      case "In Progress": return <MdAccessTime className="h-5 w-5" />;
      case "Pending": return <MdRadioButtonUnchecked className="h-5 w-5" />;
      default: return null;
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return "text-red-600 dark:text-red-400";
      case "Medium": return "text-orange-600 dark:text-orange-400";
      case "Low": return "text-green-600 dark:text-green-400";
      default: return "text-gray-600 dark:text-gray-400";
    }
  };

  return (
    <div className="mt-5 h-full pb-8">
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="mb-5 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-navy-700 shadow-md transition-all hover:bg-gray-50 dark:bg-navy-800 dark:text-white dark:hover:bg-navy-700"
      >
        <MdArrowBack className="h-5 w-5" />
        <span>Back to Projects</span>
      </button>

      {/* Task Statistics Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 p-4 shadow-md">
          <p className="text-sm font-medium text-blue-100">Total Tasks</p>
          <p className="mt-2 text-3xl font-bold text-white">{taskCounts.total}</p>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-yellow-500 to-yellow-600 p-4 shadow-md">
          <p className="text-sm font-medium text-yellow-100">Pending</p>
          <p className="mt-2 text-3xl font-bold text-white">{taskCounts.pending}</p>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 p-4 shadow-md">
          <p className="text-sm font-medium text-purple-100">Ongoing</p>
          <p className="mt-2 text-3xl font-bold text-white">{taskCounts.ongoing}</p>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-green-500 to-green-600 p-4 shadow-md">
          <p className="text-sm font-medium text-green-100">Completed</p>
          <p className="mt-2 text-3xl font-bold text-white">{taskCounts.completed}</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-6 flex flex-col gap-4 rounded-lg bg-white p-4 shadow-md dark:bg-navy-800 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 dark:border-navy-600 dark:bg-navy-900">
          <MdSearch className="h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-navy-700 outline-none dark:text-white"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <MdFilterList className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-navy-700 outline-none dark:border-navy-600 dark:bg-navy-900 dark:text-white"
          >
            <option value="all">All Status</option>
            <option value={1}>Pending</option>
            <option value={2}>Ongoing</option>
            <option value={3}>Completed</option>
          </select>
        </div>

        <button className="flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-white transition-all hover:bg-brand-600">
          <MdAdd className="h-5 w-5" />
          <span>New Task</span>
        </button>
      </div>

      {/* Tasks List */}
      <div className="mb-6 space-y-4">
        {currentTasks.map((task) => (
          <div
            key={task.task_id}
            className="rounded-lg bg-white p-4 shadow-md transition-all hover:shadow-lg dark:bg-navy-800 md:p-6"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold text-navy-700 dark:text-white">
                    {task.task_title}
                  </h3>
                  <span className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(task.tsk_sta_name)}`}>
                    {getStatusIcon(task.tsk_sta_name)}
                    {task.tsk_sta_name.charAt(0).toUpperCase() + task.tsk_sta_name.slice(1)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>
                    <strong>Assignee:</strong> {task.assignee_name}
                  </span>
                  <span>
                    <strong>Create at:</strong> {task.create_at}
                  </span>
                  <span className={`font-semibold ${getPriorityColor(task.tsk_pri_name)}`}>
                    Priority: {task.tsk_pri_name.toUpperCase()}
                  </span>
                </div>
              </div>
              <button 
              onClick={()=> viewOneTask(task.task_id)}
              className="rounded-lg border border-brand-500 px-4 py-2 text-brand-500 transition-all hover:bg-brand-500 hover:text-white md:self-start">
                View Details
              </button>
            </div>
          </div>
        ))}

        {/* <TaskDetailsPopup 
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
          taskId={selectedTaskId}
        /> */}
        <TaskDetailsPopup
            isOpen={isPopupOpen}
            onClose={() => setIsPopupOpen(false)}
            taskId={selectedTaskId}
          />
        

        {currentTasks.length === 0 && (
          <div className="rounded-lg bg-white p-8 text-center shadow-md dark:bg-navy-800">
            <p className="text-gray-600 dark:text-gray-400">No tasks found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="rounded-lg bg-white px-4 py-2 text-navy-700 shadow-md disabled:opacity-50 dark:bg-navy-800 dark:text-white"
          >
            Previous
          </button>
          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`h-10 w-10 rounded-lg ${
                  currentPage === index + 1
                    ? "bg-brand-500 text-white"
                    : "bg-white text-navy-700 dark:bg-navy-800 dark:text-white"
                } shadow-md transition-all hover:bg-brand-400 hover:text-white`}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="rounded-lg bg-white px-4 py-2 text-navy-700 shadow-md disabled:opacity-50 dark:bg-navy-800 dark:text-white"
          >
            Next
          </button>
        </div>
      )}

      {/* Project Details Section */}
      <div className="mt-8 rounded-lg bg-white p-6 shadow-md dark:bg-navy-800">
        <h2 className="mb-4 text-xl font-bold text-navy-700 dark:text-white">
          Project Information
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Project ID</p>
            <p className="mt-1 text-navy-700 dark:text-white">{projectData.project_id}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Project Name</p>
            <p className="mt-1 text-navy-700 dark:text-white">{projectData.pro_title}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Status</p>
            <p className="mt-1 text-navy-700 dark:text-white">{projectData.pro_status_id}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Project Category</p>
            <p className="mt-1 text-navy-700 dark:text-white">{projectData.pro_category_id}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Start Date</p>
            <p className="mt-1 text-navy-700 dark:text-white">{projectData.pro_start_date
    ? new Date(projectData.pro_start_date).toISOString().split('T')[0]
    : ""}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">End Date</p>
            <p className="mt-1 text-navy-700 dark:text-white">{projectData.pro_end_date
    ? new Date(projectData.pro_end_date).toISOString().split('T')[0]
    : ""}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Project Details</p>
            <p className="mt-1 text-navy-700 dark:text-white">{projectData.pro_description || "" + " | "+ projectData.pro_technologies|| "" + " | " + projectData.pro_feactures || ""}</p>
          </div>
          {/* <div className="md:col-span-2">
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">Description</p>
            <p className="mt-1 text-navy-700 dark:text-white">{projectData.description}</p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;