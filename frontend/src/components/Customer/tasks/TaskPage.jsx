import React, { Fragment, useEffect, useState } from "react";
import {
  Plus,
  Search,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { taskService } from "../../../services/taskService";
import Swal from "sweetalert2";
import { openTaskModal } from "../popup/NewTaskDialogLox";
import TaskDetailsPopup from "../../employee/Tasks/TasksDetailsPopup";

const TaskPage = ({ userId }) => {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const data = await taskService.getAllTasksByCustomerId(userId);
      setTasks(data.tasks || []);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [userId]);

  const handleSave = () => {
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Your work has been saved",
      showConfirmButton: false,
      timer: 1500,
    });
  };

  const handleTaskCreateClick = async (id) => {
    const taskData = await openTaskModal(id);
  };

  const handleRead = (id) => {
    setSelectedTaskId(id);
    setIsPopupOpen(true);
  };

  // const [isOpenn, setIsOpenn] = useState(false);

  // const openModall = () => setIsOpenn(true);
  // const closeModall = () => setIsOpenn(false);

  // Filter + Search
  const filteredTasks = tasks.filter((t) => {
    const searchMatch =
      t.pro_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.task_title.toLowerCase().includes(searchTerm.toLowerCase());

    const statusMatch =
      statusFilter === "all" || t.tsk_sta_name.toLowerCase() === statusFilter;

    return searchMatch && statusMatch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredTasks.length / pageSize);
  const paginatedTasks = filteredTasks.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Stats
  const countByStatus = (status) =>
    tasks.filter((t) => t.tsk_sta_name.toLowerCase() === status).length;

  // Status badge styling
  const getStatusBadge = (status) => {
    const statusLower = status.toLowerCase();
    const styles = {
      pending:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      "in progress":
        "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      complete:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    };
    return (
      styles[statusLower] ||
      "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
    );
  };

  // Priority badge styling
  const getPriorityBadge = (priority) => {
    const priorityLower = priority.toLowerCase();
    const styles = {
      high: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200",
      medium:
        "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-200",
      low: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200",
    };
    return (
      styles[priorityLower] ||
      "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header with gradient */}
        {/* <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            Task Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage and track your tasks efficiently
          </p>
        </div> */}

        {/* Stats Cards - Moved to top */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm font-medium mb-1">
                  Pending
                </p>
                <p className="text-3xl font-bold text-white">
                  {countByStatus("pending")}
                </p>
              </div>
              <Clock className="w-10 h-10 text-yellow-100 opacity-80" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-400 to-blue-500 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">
                  In Progress
                </p>
                <p className="text-3xl font-bold text-white">
                  {countByStatus("in progress")}
                </p>
              </div>
              <AlertCircle className="w-10 h-10 text-blue-100 opacity-80" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-400 to-green-500 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">
                  Completed
                </p>
                <p className="text-3xl font-bold text-white">
                  {countByStatus("complete")}
                </p>
              </div>
              <CheckCircle2 className="w-10 h-10 text-green-100 opacity-80" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-400 to-red-500 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm font-medium mb-1">
                  Rejected
                </p>
                <p className="text-3xl font-bold text-white">
                  {countByStatus("rejected")}
                </p>
              </div>
              <XCircle className="w-10 h-10 text-red-100 opacity-80" />
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <button
              onClick={() => handleTaskCreateClick(userId)}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 font-medium"
            >
              <Plus className="w-5 h-5" />
              <span>New Task</span>
            </button>

            <div className="flex flex-col sm:flex-row gap-3 flex-1 md:max-w-xl">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by Project or Title..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all font-medium"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in progress">In Progress</option>
                <option value="complete">Completed</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

       

 {/* Cards Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {paginatedTasks.map((task) => (
    <div
      key={task.task_id}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden flex flex-col"
    >
      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 flex-1">
            {task.task_title}
          </h3>
        </div>
        {/* Project */}
        <div className="mb-3">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Project</p>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {task.pro_title}
          </p>
        </div>
        {/* Priority & Status */}
        <div className="flex gap-2 mb-4">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getPriorityBadge(
              task.tsk_pri_name
            )}`}
          >
            {task.tsk_pri_name}
          </span>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
              task.tsk_sta_name
            )}`}
          >
            {task.tsk_sta_name}
          </span>
        </div>
        {/* Created Date */}
        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-4">
          <Calendar className="w-4 h-4 mr-2" />
          {new Date(task.create_at).toLocaleDateString()}
        </div>
        {/* Admin Reply */}
        {task.task_reply_message && (
          <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-green-800 dark:text-green-200 mb-1">
                  Admin Reply
                </p>
                <p className="text-xs text-green-700 dark:text-green-300">
                  {task.task_reply_message.split(' ').slice(0, 10).join(' ')}
                  {task.task_reply_message.split(' ').length > 10 && '...'}
                </p>
              </div>
            </div>
          </div>
        )}
        {/* Spacer to push button to bottom */}
        <div className="flex-1"></div>
        {/* Action Button */}
        <button
          onClick={() => handleRead(task.task_id)}
          className="w-full px-4 py-2 bg-cyan-500 text-white rounded-lg text-sm font-medium hover:bg-cyan-600 transition-colors shadow-sm hover:shadow-md mt-auto"
        >
          View Details
        </button>
      </div>
    </div>
  ))}
  <TaskDetailsPopup
    isOpen={isPopupOpen}
    onClose={() => setIsPopupOpen(false)}
    taskId={selectedTaskId}
  />
  
  {paginatedTasks.length === 0 && (
    <div className="col-span-full flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 py-12">
      <AlertCircle className="w-12 h-12 mb-3 opacity-50" />
      <p className="text-lg font-medium">No tasks found</p>
      <p className="text-sm">Try adjusting your search or filters</p>
    </div>
  )}
</div>

        {/* Pagination */}
        {/* <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-md px-6 py-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
            Showing page <span className="text-cyan-600 dark:text-cyan-400 font-bold">{currentPage}</span> of{" "}
            <span className="text-cyan-600 dark:text-cyan-400 font-bold">{totalPages || 1}</span>
          </p>
          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-5 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Previous
            </button>
            <button
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg hover:from-cyan-600 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-sm"
            >
              Next
            </button>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default TaskPage;
