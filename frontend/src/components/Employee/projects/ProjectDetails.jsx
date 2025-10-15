import { useState, useMemo, useEffect } from "react";
import { Search, Plus, Filter, Edit2, Save, X, User, Mail, Phone, Calendar, CheckCircle } from "lucide-react";
import { projectService } from "../../../services/projectService";
import { useParams } from "react-router";
import { taskService } from "../../../services/taskService";
import TaskDetailsPopup from "../Tasks/TasksDetailsPopup";

const ProjectDetailsPage = () => {
  const { id:projectId } = useParams();
  const [project, setProject] = useState({});
  const [developerList, setDeveloperList] = useState([]); 
  const [tasks, setTasks] = useState([]);
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 10;
  // const [loading, setLoading] = useState(true);
 
  const fetchSingleProject = async () => {
         try {
           const projectSingle = await projectService.getSingleProjectDataAdminPage(projectId);
           const developerList = await projectService.getDevelopers();
           const taskList = await taskService.getAllTasksByProjectIdAdmin(projectId);
           setProject(projectSingle.project);
           setDeveloperList(developerList.developers);
           setTasks(taskList.tasks);
         } catch (error) {
           console.error("Error fetching data:", error);
         }
       };
    
       useEffect(() => {
         fetchSingleProject();
       }, [projectId]);  

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingProject, setEditingProject] = useState(false);
  const [editedProject, setEditedProject] = useState({});
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isTaskDetailOpen, setIsTaskDetailOpen] = useState(false);
  const [isStatusChangeOpen, setIsStatusChangeOpen] = useState(false);
  const [statusChangeData, setStatusChangeData] = useState({ task_id: null, status: "", message: "" });

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.task_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (task.emp_fullname || "").toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "All" || task.tsk_sta_name === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchTerm, statusFilter]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = filteredTasks.slice(indexOfFirstTask, indexOfLastTask);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // Task counts
  const taskCounts = useMemo(() => {
    return {
      total: tasks.length,
      completed: tasks.filter((t) => t.tsk_sta_name === 'Completed').length,
      inProgress: tasks.filter((t) => t.tsk_sta_name === 'In Progress').length,
      pending: tasks.filter((t) => t.tsk_sta_name === 'Pending').length
    };
  }, [tasks]);

  const handleEditProject = () => {
    setEditedProject({ ...project });
    setEditingProject(true);
  };

  const handleSaveProject = async () => {
    // Add API call to update project
    setProject(editedProject);
    setEditingProject(false);
  };

  const handleCancelEdit = () => {
    setEditedProject({});
    setEditingProject(false);
  };

  const handleCreateTask = async (taskData) => {
    // Add API call to create task
    const newTask = {
      task_id: Date.now(),
      task_title: taskData.task_title,
      task_message: taskData.task_message,
      task_reply_message: "No reply yet",
      tsk_sta_name: 'Pending',
      tsk_pri_name: taskData.tsk_pri_name,
      employee_id: 0,
      emp_fullname: "Not Assigned",
      create_at: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
    setIsCreateTaskOpen(false);
  };

  const handleAssignEmployee = async (taskId, employeeId) => {
    // Add API call to assign employee
    const employee = developerList.find(e => e.user_id === parseInt(employeeId));
    setTasks(tasks.map(task =>
      task.task_id === taskId
        ? { ...task, employee_id: parseInt(employeeId), emp_fullname: employee ? employee.user_first_name : "Not Assigned" }
        : task
    ));
  };

  const handleStatusChange = (taskId, status) => {
    setStatusChangeData({ task_id: taskId, status, message: "" });
    setIsStatusChangeOpen(true);
  };

  const handleConfirmStatusChange = async () => {
    // Add API call to update status
    setTasks(tasks.map(task =>
      task.task_id === statusChangeData.task_id
        ? { ...task, tsk_sta_name: statusChangeData.status, task_reply_message: statusChangeData.message || task.task_reply_message }
        : task
    ));
    setIsStatusChangeOpen(false);
    setStatusChangeData({ task_id: null, status: "", message: "" });
  };

  const getBadgeColor = (status) => {
    switch (status) {
      case "On Going":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "In Progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "Completed":
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "text-red-600 dark:text-red-400";
      case "Medium":
        return "text-yellow-600 dark:text-yellow-400";
      case "Low":
        return "text-green-600 dark:text-green-400";
      default:
        return "text-gray-600 dark:text-gray-400";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  // if (loading) {
  //   return (
  //     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
  //       <div className="text-gray-600 dark:text-gray-400">Loading...</div>
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Project Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {project.pro_title}
              </h1>
              <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(project.status_name)}`}>
                {project.status_name}
              </span>
            </div>
            <button
              onClick={editingProject ? handleSaveProject : handleEditProject}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {editingProject ? (
                <>
                  <Save size={18} />
                  Save Changes
                </>
              ) : (
                <>
                  <Edit2 size={18} />
                  Edit Project
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Customer Information */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">Customer Info</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-gray-400" />
                  {editingProject ? (
                    <input
                      type="text"
                      value={editedProject.cus_first_name}
                      onChange={(e) => setEditedProject({ ...editedProject, cus_first_name: e.target.value })}
                      className="flex-1 px-2 py-1 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  ) : (
                    <span className="text-gray-900 dark:text-white">{project.cus_first_name}</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-gray-400" />
                  {editingProject ? (
                    <input
                      type="text"
                      value={editedProject.cus_phone_number}
                      onChange={(e) => setEditedProject({ ...editedProject, cus_phone_number: e.target.value })}
                      className="flex-1 px-2 py-1 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  ) : (
                    <span className="text-gray-900 dark:text-white">{project.cus_phone_number}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Developer Information */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">Assigned Developer</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-gray-400" />
                  <span className="text-gray-900 dark:text-white">{project.user_first_name || "Not Assigned"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">ID: {project.user_id || "N/A"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-gray-400" />
                  <span className="text-gray-900 dark:text-white text-sm">{project.user_email || "N/A"}</span>
                </div>
              </div>
            </div>

            {/* Project Timeline */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">Timeline</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">Start: {formatDate(project.pro_start_date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">Deadline: {formatDate(project.pro_end_date)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">Technologies</h3>
            {editingProject ? (
              <input
                type="text"
                value={editedProject.pro_technologies}
                onChange={(e) => setEditedProject({ ...editedProject, pro_technologies: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            ) : (
              <p className="text-gray-700 dark:text-gray-300">{project.pro_technologies}</p>
            )}
          </div>

          {project.pro_feactures && (
            <div className="mt-4">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">Features</h3>
              {editingProject ? (
                <textarea
                  value={editedProject.pro_feactures}
                  onChange={(e) => setEditedProject({ ...editedProject, pro_feactures: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              ) : (
                <p className="text-gray-700 dark:text-gray-300">{project.pro_feactures}</p>
              )}
            </div>
          )}

          {editingProject && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleCancelEdit}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
              >
                <X size={18} />
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Task Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{taskCounts.total}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
            <p className="text-2xl font-bold text-green-600">{taskCounts.completed}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
            <p className="text-2xl font-bold text-blue-600">{taskCounts.inProgress}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">{taskCounts.pending}</p>
          </div>
        </div>

        {/* Task Controls */}
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search by task name or developer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <button
              onClick={() => setIsCreateTaskOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 whitespace-nowrap"
            >
              <Plus size={18} />
              Create Task
            </button>
          </div>
        </div>

        {/* Tasks Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Task Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Priority</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Assigned To</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {currentTasks.map((task) => (
                  <tr key={task.task_id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{task.task_title}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{task.task_message}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(task.tsk_sta_name)}`}>
                        {task.tsk_sta_name}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${getPriorityColor(task.tsk_pri_name)}`}>
                        {task.tsk_pri_name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {task.employee_id !== 0 ? (
                        <div>
                          <div className="text-sm text-gray-900 dark:text-white">{task.emp_fullname}</div>
                          <div className="text-xs text-gray-500">ID: {task.employee_id}</div>
                        </div>
                      ) : (
                        <select
                          onChange={(e) => handleAssignEmployee(task.task_id, e.target.value)}
                          className="text-sm px-2 py-1 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        >
                          <option value="">Assign Employee</option>
                          {developerList.map(emp => (
                            <option key={emp.user_id} value={emp.user_id}>{emp.user_first_name}</option>
                          ))}
                        </select>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => {
                          setSelectedTask(task.task_id);
                          setIsTaskDetailOpen(true);
                        }}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 mr-3"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleStatusChange(task.task_id, task.tsk_sta_name)}
                        className="text-green-600 hover:text-green-900 dark:text-green-400"
                      >
                        Update Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredTasks.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 dark:text-gray-400 text-lg">No tasks found</div>
              <p className="text-gray-400 dark:text-gray-500 mt-1">
                {searchTerm || statusFilter !== "All"
                  ? "Try adjusting your search or filter"
                  : "Create your first task to get started"}
              </p>
            </div>
          )}

          {/* Pagination */}
          {filteredTasks.length > tasksPerPage && (
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                Showing {indexOfFirstTask + 1} to {Math.min(indexOfLastTask, filteredTasks.length)} of {filteredTasks.length} tasks
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700 dark:text-white"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="px-3 py-1 text-gray-700 dark:text-gray-300">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700 dark:text-white"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Task Modal */}
      {isCreateTaskOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Create New Task</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              handleCreateTask({
                task_name: formData.get('task_name'),
                task_description: formData.get('task_description'),
                priority: formData.get('priority'),
                task_status: 'Pending',
                assigned_employee: null
              });
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Task Name
                  </label>
                  <input
                    name="task_name"
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Descriptionn
                  </label>
                  <textarea
                    name="task_description"
                    rows={3}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Priority
                  </label>
                  <select
                    name="priority"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsCreateTaskOpen(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Task Detail Modal */}
      {/* {isTaskDetailOpen && selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedTask.task_title}</h2>
              <button onClick={() => setIsTaskDetailOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Description</h3>
                <p className="text-gray-900 dark:text-white">{selectedTask.task_message}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Status</h3>
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(selectedTask.task_status)}`}>
                    {selectedTask.tsk_sta_name}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Priority</h3>
                  <span className={`text-sm font-medium ${getPriorityColor(selectedTask.priority)}`}>
                    {selectedTask.tsk_pri_name}
                  </span>
                </div>
              </div>
              {selectedTask.assigned_employee && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Assigned Employee</h3>
                  <p className="text-gray-900 dark:text-white">{selectedTask.emp_fullname}</p>
                  <p className="text-sm text-gray-500">ID: {selectedTask.employee_id}</p>
                </div>
              )}
              <div>
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Created Date</h3>
                <p className="text-gray-900 dark:text-white">{selectedTask.create_at}</p>
              </div>
              {selectedTask.admin_message && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Admin Message</h3>
                  <p className="text-gray-900 dark:text-white">{selectedTask.task_reply_message}</p>
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsTaskDetailOpen(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )} */}

      <TaskDetailsPopup
                            isOpen={isTaskDetailOpen}
                            onClose={() => setIsTaskDetailOpen(false)}
                            taskId={selectedTask}
                          />

{/* Status Change Modal */}
      {isStatusChangeOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Update Task Status</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Admin Message (Optional)
                </label>
                <textarea
                  value={statusChangeData.message}
                  onChange={(e) => setStatusChangeData({ ...statusChangeData, message: e.target.value })}
                  rows={3}
                  placeholder="Add a message about this status change..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setIsStatusChangeOpen(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmStatusChange}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetailsPage;