import React, { useEffect, useState } from "react";
import {
  Clock,
  Plus,
  Search,
  Eye,
  Edit,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Circle,
} from "lucide-react";
import { taskService } from "../../../services/taskService";
import { projectService } from "../../../services/projectService";
import { authService } from "../../../services/authService";
import { useAuth } from "../../../contexts/useAuth";
import TaskDetailsPopup from "./TasksDetailsPopup";

const AdminTaskPanel = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [showNewTaskForm, setShowNewTaskForm] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [notification, setNotification] = useState("");
  const tasksPerPage = 10;
  const { user } = useAuth();


  // State for data
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [priorities, setPriorities] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [employeeSearch, setEmployeeSearch] = useState("");
  // New task form state
  const [newTask, setNewTask] = useState({
    task_project_id: "",
    task_priority_level_id: "",
    task_develop_employee_id: "",
    task_title: "",
    task_message: "",
  });

  // Update form state
  const [updateData, setUpdateData] = useState({
    status_id: "",
    admin_reply: "",
    employee_id: "",
  });

  // Project search for new task
  const [projectSearch, setProjectSearch] = useState("");

  // Fetch data on mount
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    // Replace these with your actual API calls
    try {
      const tasksData = await taskService.getAllTasks();
      const projectsData =
        await projectService.getAllOnGoingPendingProjectsList();
      const employeesData = await authService.getEmployeeListForAssignTask();
      // const prioritiesData = await priorityService.getAllPriorities();
      // const statusesData = await statusService.getAllStatuses();

      setTasks(tasksData.tasks);
      setProjects(projectsData.projects);
      setEmployees(employeesData.employees);

      setPriorities([
        { tsk_Priority_id: "1", tsk_pri_name: "Low" },
        { tsk_Priority_id: "2", tsk_pri_name: "Medium" },
        { tsk_Priority_id: "3", tsk_pri_name: "High" },
      ]);

      setStatuses([
        { pro_status_id: 1, status_name: "In Progress" },
        { pro_status_id: 2, status_name: "Done" },
        { pro_status_id: 4, status_name: "Pending" },
        { pro_status_id: 5, status_name: "Rejected" },
      ]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.pro_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.task_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.task_message.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || task.tsk_sta_name === statusFilter;
    const matchesPriority =
      priorityFilter === "all" || task.tsk_pri_name === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Filter projects for search
  const filteredProjects = projects.filter(
    (project) =>
      project.pro_title.toLowerCase().includes(projectSearch.toLowerCase()) ||
      project.cus_first_name
        .toLowerCase()
        .includes(projectSearch.toLowerCase()) ||
      project.project_id.toString().includes(projectSearch)
  );

  // Pagination
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = filteredTasks.slice(indexOfFirstTask, indexOfLastTask);
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  // Statistics
  const totalTasks = tasks.length;
  const inProgressTasks = tasks.filter(
    (t) => t.tsk_sta_name === "In Progress"
  ).length;
  const pendingTasks = tasks.filter((t) => t.tsk_sta_name === "Pending").length;
  const rejectedTasks = tasks.filter(
    (t) => t.tsk_sta_name === "Rejected"
  ).length;

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(""), 3000);
  };

  const handleCreateTask = async () => {
    if (
      !newTask.task_project_id ||
      !newTask.task_priority_level_id ||
      !newTask.task_title ||
      !newTask.task_message
    ) {
      showNotification("Please fill all required fields");
      return;
    }

    try {user
      

      const createTaskData = {
        task_project_id: newTask.task_project_id,
        task_develop_employee_id: newTask.task_develop_employee_id,
        task_title: newTask.task_title,
        task_message: newTask.task_message,
        assigned_by: user.id,
        task_priority_level_id: newTask.task_priority_level_id, // Default priority level
        task_status_id: 2, // Default status (e.g., 'New')
        is_read: true,
      };
      const response = await taskService.createNewTaskWithAssignAdmin(createTaskData);
      
      if(response.error){
        showNotification(response.error);
        return ;
      }
      console.log("Created Task Response:", response);
      // Mock creation
      const task = {
        task_id: tasks.length + 1,
        ...newTask,
        pro_title:
          projects.find((p) => p.project_id == newTask.task_project_id)
            ?.pro_title || "",
        cus_first_name:
          projects.find((p) => p.project_id == newTask.task_project_id)
            ?.cus_first_name || "",
        tsk_sta_name: "Pending",
        tsk_pri_name:
          priorities.find(
            (p) => p.tsk_Priority_id == newTask.task_priority_level_id
          )?.tsk_pri_name || "",
        create_at: new Date().toISOString(),
        is_read: false,
        admin_reply: "",
      };

      setTasks([task, ...tasks]);
      setNewTask({
        task_project_id: "",
        task_priority_level_id: "",
        task_develop_employee_id: "",
        task_title: "",
        task_message: "",
      });
      setShowNewTaskForm(false);
      setProjectSearch("");
      showNotification("Task created successfully!");
    } catch (error) {
      console.error("Error creating task:", error);
      showNotification("Error creating task");
    }
  };

  const handleUpdateTask = async () => {
    if (!updateData.status_id || !updateData.admin_reply) {
      showNotification("Please fill all required fields");
      return;
    }

    try {
      // const response = await taskService.updateTask(selectedTask.task_id, updateData);

      setTasks(
        tasks.map((task) =>
          task.task_id === selectedTask.task_id
            ? {
                ...task,
                tsk_sta_name:
                  statuses.find((s) => s.pro_status_id == updateData.status_id)
                    ?.status_name || task.tsk_sta_name,
                admin_reply: updateData.admin_reply,
                task_develop_employee_id:
                  updateData.employee_id || task.task_develop_employee_id,
              }
            : task
        )
      );

      setShowUpdateForm(false);
      setSelectedTask(null);
      setUpdateData({ status_id: "", admin_reply: "", employee_id: "" });
      showNotification("Task updated successfully!");
    } catch (error) {
      console.error("Error updating task:", error);
      showNotification("Error updating task");
    }
  };

  const handleMarkAsRead = async (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.task_id === taskId ? { ...task, is_read: true } : task
      )
    );
   const response = await taskService.updateTaskReadAdmin(taskId);

      if(response.error){
        showNotification(response.error);
        return ;
      }
      console.log("Update Task Read Response:", response);


    showNotification("Task marked as read");
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.emp_fullname.toLowerCase().includes(employeeSearch.toLowerCase()) ||
      emp.employee_id.toString().includes(employeeSearch)
  );
const [selectedTaskId, setSelectedTaskId] = useState(null);
const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleViewTask = (task) => {
    setSelectedTaskId(task.task_id);
    setIsPopupOpen(true);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200";
      case "Medium":
        return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200";
      case "Low":
        return "text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200";
      default:
        return "text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "In Progress":
        return "text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-200";
      case "Done":
        return "text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200";
      case "Pending":
        return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200";
      case "Rejected":
        return "text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200";
      default:
        return "text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Manage and track all customer tasks
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{totalTasks}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Total Tasks
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-purple-600">
              {inProgressTasks}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              In Progress
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-yellow-600">
              {pendingTasks}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Pending
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-red-600">
              {rejectedTasks}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Rejected
            </div>
          </div>
        </div>

        {/* Create New Task Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowNewTaskForm(!showNewTaskForm)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-medium transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create New Task
          </button>
        </div>

        {/* New Task Form */}
        {showNewTaskForm && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Create New Task
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Project Selection with Search
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Project *
                </label>
                <input
                  type="text"
                  placeholder="Search by project title, customer name, or ID..."
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-2"
                />
                <select
                  value={newTask.task_project_id}
                  onChange={(e) => setNewTask({ ...newTask, task_project_id: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select a project</option>
                  {filteredProjects.map(project => (
                    <option key={project.project_id} value={project.project_id}>
                      ID: {project.project_id} - {project.pro_title} ({project.cus_first_name})
                    </option>
                  ))}
                </select>
              </div> */}
              {/* Project Selection with Search */}
              <div className="md:col-span-2 relative">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Project <span className="text-red-500">*</span>
                </label>

                {/* Searchable input */}
                <input
                  type="text"
                  placeholder="Search by project title, customer name, or ID..."
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />

                {/* Dropdown suggestion list (only appears when typing) */}
                {projectSearch && (
                  <ul className="absolute z-10 w-full max-h-48 overflow-y-auto mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg">
                    {filteredProjects.length > 0 ? (
                      filteredProjects.map((project) => (
                        <li
                          key={project.project_id}
                          onClick={() => {
                            setNewTask({
                              ...newTask,
                              task_project_id: project.project_id,
                            });
                            setProjectSearch(
                              `${project.pro_title} (${project.cus_first_name})`
                            );
                          }}
                          className={`px-4 py-2 cursor-pointer hover:bg-blue-100 dark:hover:bg-gray-700 ${
                            newTask.task_project_id === project.project_id
                              ? "bg-blue-50 dark:bg-gray-700"
                              : ""
                          }`}
                        >
                          <span className="font-medium text-gray-800 dark:text-gray-100">
                            {project.pro_title}
                          </span>{" "}
                          <span className="text-gray-500 text-sm">
                            (ID: {project.project_id}, {project.cus_first_name})
                          </span>
                        </li>
                      ))
                    ) : (
                      <li className="px-4 py-2 text-gray-500 dark:text-gray-400">
                        No matching projects found
                      </li>
                    )}
                  </ul>
                )}

                {/* Selected project info */}
                {newTask.task_project_id && (
                  <p className="mt-1 text-xs text-green-600 dark:text-green-400">
                    Selected Project:{" "}
                    {filteredProjects.find(
                      (p) =>
                        String(p.project_id) === String(newTask.task_project_id)
                    )?.pro_title || "N/A"}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Priority Level *
                </label>
                <select
                  value={newTask.task_priority_level_id}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      task_priority_level_id: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select priority</option>
                  {priorities.map((priority) => (
                    <option
                      key={priority.tsk_Priority_id}
                      value={priority.tsk_Priority_id}
                    >
                      {priority.tsk_pri_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Assign Employee with Search */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Assign Employee{" "}
                  <span className="text-gray-400 text-xs">(Optional)</span>
                </label>

                {/* Search input */}
                <input
                  type="text"
                  placeholder="Search by employee name or ID..."
                  value={employeeSearch}
                  onChange={(e) => setEmployeeSearch(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />

                {/* Dropdown suggestion list */}
                {employeeSearch && (
                  <ul className="absolute z-10 w-full max-h-48 overflow-y-auto mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg">
                    {filteredEmployees.length > 0 ? (
                      filteredEmployees.map((employee) => (
                        <li
                          key={employee.employee_id}
                          onClick={() => {
                            setNewTask({
                              ...newTask,
                              task_develop_employee_id: employee.employee_id,
                            });
                            setEmployeeSearch(
                              `${employee.emp_fullname} (ID: ${employee.employee_id})`
                            );
                          }}
                          className={`px-4 py-2 cursor-pointer hover:bg-blue-100 dark:hover:bg-gray-700 ${
                            newTask.task_develop_employee_id ===
                            employee.employee_id
                              ? "bg-blue-50 dark:bg-gray-700"
                              : ""
                          }`}
                        >
                          <span className="font-medium text-gray-800 dark:text-gray-100">
                            {employee.emp_fullname}
                          </span>{" "}
                          <span className="text-gray-500 text-sm">
                            (ID: {employee.employee_id})
                          </span>
                        </li>
                      ))
                    ) : (
                      <li className="px-4 py-2 text-gray-500 dark:text-gray-400">
                        No matching employees found
                      </li>
                    )}
                  </ul>
                )}

                {/* Selected employee confirmation */}
                {newTask.task_develop_employee_id && (
                  <p className="mt-1 text-xs text-green-600 dark:text-green-400">
                    Selected Employee:{" "}
                    {filteredEmployees.find(
                      (e) =>
                        String(e.employee_id) ===
                        String(newTask.task_develop_employee_id)
                    )?.emp_fullname || "N/A"}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Task Title *
                </label>
                <input
                  type="text"
                  value={newTask.task_title}
                  onChange={(e) =>
                    setNewTask({ ...newTask, task_title: e.target.value })
                  }
                  placeholder="Enter task title"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Task Message *
                </label>
                <textarea
                  value={newTask.task_message}
                  onChange={(e) =>
                    setNewTask({ ...newTask, task_message: e.target.value })
                  }
                  placeholder="Enter task description..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleCreateTask}
                className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-medium transition-colors"
              >
                Create Task
              </button>
              <button
                onClick={() => {
                  setShowNewTaskForm(false);
                  setNewTask({
                    task_project_id: "",
                    task_priority_level_id: "",
                    task_develop_employee_id: "",
                    task_title: "",
                    task_message: "",
                  });
                  setProjectSearch("");
                }}
                className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                {statuses.map((status) => (
                  <option key={status.pro_status_id} value={status.status_name}>
                    {status.status_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">All Priorities</option>
                {priorities.map((priority) => (
                  <option
                    key={priority.tsk_Priority_id}
                    value={priority.tsk_pri_name}
                  >
                    {priority.tsk_pri_name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Update Task Form */}
        {showUpdateForm && selectedTask && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Update Task: {selectedTask.task_title}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Status *
                </label>
                <select
                  value={updateData.status_id}
                  onChange={(e) =>
                    setUpdateData({ ...updateData, status_id: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select status</option>
                  {statuses.map((status) => (
                    <option
                      key={status.pro_status_id}
                      value={status.pro_status_id}
                    >
                      {status.status_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Assign Employee (Optional)
                </label>
                <select
                  value={updateData.employee_id}
                  onChange={(e) => setUpdateData({ ...updateData, employee_id: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select employee</option>
                  {employees.map(employee => (
                    <option key={employee.employee_id} value={employee.employee_id}>
                      {employee.emp_fullname}
                    </option>
                  ))}
                </select>
              </div> */}
              {/* Assign Employee with Search */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Assign Employee{" "}
                  <span className="text-gray-400 text-xs">(Optional)</span>
                </label>

                {/* Search input */}
                <input
                  type="text"
                  placeholder="Search by employee name or ID..."
                  value={employeeSearch}
                  onChange={(e) => setEmployeeSearch(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />

                {/* Dropdown suggestion list */}
                {employeeSearch && (
                  <ul className="absolute z-10 w-full max-h-48 overflow-y-auto mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg">
                    {filteredEmployees.length > 0 ? (
                      filteredEmployees.map((employee) => (
                        <li
                          key={employee.employee_id}
                          onClick={() => {
                            setNewTask({
                              ...newTask,
                              task_develop_employee_id: employee.employee_id,
                            });
                            setEmployeeSearch(
                              `${employee.emp_fullname} (ID: ${employee.employee_id})`
                            );
                          }}
                          className={`px-4 py-2 cursor-pointer hover:bg-blue-100 dark:hover:bg-gray-700 ${
                            newTask.task_develop_employee_id ===
                            employee.employee_id
                              ? "bg-blue-50 dark:bg-gray-700"
                              : ""
                          }`}
                        >
                          <span className="font-medium text-gray-800 dark:text-gray-100">
                            {employee.emp_fullname}
                          </span>{" "}
                          <span className="text-gray-500 text-sm">
                            (ID: {employee.employee_id})
                          </span>
                        </li>
                      ))
                    ) : (
                      <li className="px-4 py-2 text-gray-500 dark:text-gray-400">
                        No matching employees found
                      </li>
                    )}
                  </ul>
                )}

                {/* Selected employee confirmation */}
                {newTask.task_develop_employee_id && (
                  <p className="mt-1 text-xs text-green-600 dark:text-green-400">
                    Selected Employee:{" "}
                    {filteredEmployees.find(
                      (e) =>
                        String(e.employee_id) ===
                        String(newTask.task_develop_employee_id)
                    )?.emp_fullname || "N/A"}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Admin Reply Message *
                </label>
                <textarea
                  value={updateData.admin_reply}
                  onChange={(e) =>
                    setUpdateData({
                      ...updateData,
                      admin_reply: e.target.value,
                    })
                  }
                  placeholder="Enter your reply message..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleUpdateTask}
                className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-medium transition-colors"
              >
                Update Task
              </button>
              <button
                onClick={() => {
                  setShowUpdateForm(false);
                  setSelectedTask(null);
                  setUpdateData({
                    status_id: "",
                    admin_reply: "",
                    employee_id: "",
                  });
                }}
                className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Tasks Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Project
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Task Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {currentTasks.map((task) => (
                  <tr
                    key={task.task_id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {!task.is_read && (
                          <Circle className="w-3 h-3 fill-green-500 text-green-500" />
                        )}
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {task.pro_title}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          task.tsk_sta_name
                        )}`}
                      >
                        {task.tsk_sta_name}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                          task.tsk_pri_name
                        )}`}
                      >
                        {task.tsk_pri_name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-900 dark:text-white">
                        {task.task_title}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex gap-2">
                        {!task.is_read && (
                          <button
                            onClick={() => handleMarkAsRead(task.task_id)}
                            className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900 rounded"
                            title="Mark as Read"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleViewTask(task)}
                          className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900 rounded"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedTask(task);
                            setUpdateData({
                              status_id:
                                statuses.find(
                                  (s) => s.status_name === task.tsk_sta_name
                                )?.pro_status_id || "",
                              admin_reply: task.admin_reply || "",
                              employee_id: task.task_develop_employee_id || "",
                            });
                            setShowUpdateForm(true);
                          }}
                          className="p-2 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900 rounded"
                          title="Update"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-gray-200 dark:divide-gray-700">
            {currentTasks.map((task) => (
              <div key={task.task_id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {!task.is_read && (
                      <Circle className="w-3 h-3 fill-green-500 text-green-500" />
                    )}
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {task.task_title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Project:
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {task.pro_title}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Status:
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        task.tsk_sta_name
                      )}`}
                    >
                      {task.tsk_sta_name}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Priority:
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                        task.tsk_pri_name
                      )}`}
                    >
                      {task.tsk_pri_name}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {!task.is_read && (
                    <button
                      onClick={() => handleMarkAsRead(task.task_id)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-green-600 bg-green-50 dark:bg-green-900 hover:bg-green-100 dark:hover:bg-green-800 rounded text-sm font-medium"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Read
                    </button>
                  )}
                  <button
                    onClick={() => handleViewTask(task)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-blue-600 bg-blue-50 dark:bg-blue-900 hover:bg-blue-100 dark:hover:bg-blue-800 rounded text-sm font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                  <button
                    onClick={() => {
                      setSelectedTask(task);
                      setUpdateData({
                        status_id:
                          statuses.find(
                            (s) => s.status_name === task.tsk_sta_name
                          )?.pro_status_id || "",
                        admin_reply: task.admin_reply || "",
                        employee_id: task.task_develop_employee_id || "",
                      });
                      setShowUpdateForm(true);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-purple-600 bg-purple-50 dark:bg-purple-900 hover:bg-purple-100 dark:hover:bg-purple-800 rounded text-sm font-medium"
                  >
                    <Edit className="w-4 h-4" />
                    Update
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <TaskDetailsPopup
                      isOpen={isPopupOpen}
                      onClose={() => setIsPopupOpen(false)}
                      taskId={selectedTaskId}
                    />

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing {indexOfFirstTask + 1} to{" "}
              {Math.min(indexOfLastTask, filteredTasks.length)} of{" "}
              {filteredTasks.length} tasks
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="px-4 py-2 bg-cyan-500 text-white rounded-lg font-medium">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Notification Toast */}
        {notification && (
          <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in">
            {notification}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTaskPanel;
