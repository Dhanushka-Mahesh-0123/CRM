// export default TaskProjectManager;
import React, { useEffect, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Calendar,
  User,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import { projectService } from "../../../services/projectService";
import { taskService } from "../../../services/taskService";
import { authService } from "../../../services/authService";
import TaskModal from "../popup/TaskModalPopup";

const TaskProjectManager = ({ user_data }) => {
  const [currentUser, setCurrentUser] = useState({});
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const [showModal, setShowModal] = useState(false);
  const statusValues = { 1: "Pending", 2: "In Progress", 3: "Done" };

  const fetchSingleProject = async () => {
    try {
      setLoading(true);
      setError(null);

      const userData = await authService.EmployeeDataGet(user_data.id);
      setCurrentUser(userData.employees);

      try {
        const tasksList = await taskService.TaskListGet(user_data.id);
        const ProjectList = await projectService.ProjectListGet(user_data.id);

        // Fix: Properly set the data based on API response structure
        setTasks(tasksList?.tasks || tasksList || []);
        setProjects(ProjectList?.projects || ProjectList || []);
      } catch (error) {
        console.error("Error fetching tasks/projects:", error);
        setTasks([]);
        setProjects([]);
        setError("Failed to load tasks and projects");
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      setError("Failed to load user data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user_data?.id) {
      fetchSingleProject();
    }
  }, [user_data?.id, showModal]);

  const newTaskCreateDeveloper = async (projectId) => {
    // console.log("New Task for Project ID:", projectId, user_data.id);
    setShowModal({ employee_id: null, project_id: projectId });
  };

  const [taskSearch, setTaskSearch] = useState("");
  const [projectSearch, setProjectSearch] = useState("");
  const [taskPage, setTaskPage] = useState(1);
  const [projectPage, setProjectPage] = useState(1);
  const [statusMessage, setStatusMessage] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);

  const itemsPerPage = 5;

  // Filter and paginate tasks
  const filteredTasks = tasks.filter((task) => {
    const title = task.task_title ? task.task_title.toLowerCase() : "";
    const project = task.pro_title ? task.pro_title.toLowerCase() : "";
    const search = taskSearch.toLowerCase();

    return title.includes(search) || project.includes(search);
  });

  const totalTaskPages = Math.ceil(filteredTasks.length / itemsPerPage);
  const paginatedTasks = filteredTasks.slice(
    (taskPage - 1) * itemsPerPage,
    taskPage * itemsPerPage
  );

  // Filter and paginate projects
  const filteredProjects = projects.filter((project) => {
    const title = project.pro_title ? project.pro_title.toLowerCase() : "";
    return title.includes(projectSearch.toLowerCase());
  });

  const totalProjectPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const paginatedProjects = filteredProjects.slice(
    (projectPage - 1) * itemsPerPage,
    projectPage * itemsPerPage
  );

  const handleStatusChange = async (taskId, newStatus) => {
    if (!statusMessage.trim()) {
      alert("Please enter a status message");
      return;
    }

    const response = await taskService.updateTaskStatusWithMessage(taskId, {
      task_status_id: newStatus,
      task_reply_message: statusMessage,
    });

    if (response.error) {
      return;
    }
    console.log("Update Task Status Response:", response);

    // Here you would make an API call to update the task status
    console.log(
      `Task ${taskId} status changed to ${newStatus} with message: ${statusMessage}`
    );
    alert(`Status updated to ${newStatus}`);
    setSelectedTask(null);
    setStatusMessage("");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Done":
        return "bg-green-100 text-green-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Done":
        return <CheckCircle className="w-4 h-4" />;
      case "In Progress":
        return <Clock className="w-4 h-4" />;
      case "Pending":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  // Add loading and error states
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">{error}</p>
          <button
            onClick={fetchSingleProject}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <p className="text-gray-600 mt-2">
            Welcome, {currentUser.user_first_name} (
            {currentUser.emp_job_title?.replace("_", " ").toUpperCase() +
              " - " +
              currentUser.role_name}
            )
          </p>
        </div>

        {/* Tasks Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              My Tasks ({tasks.length})
            </h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={taskSearch}
                onChange={(e) => {
                  setTaskSearch(e.target.value);
                  setTaskPage(1);
                }}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {tasks.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No tasks found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedTasks.map((task) => (
                <div
                  key={task.task_id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {task.task_title || "No Title"}
                      </h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {task.pro_title || "No Project"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {task.create_at?.split("T")[0] || "No Date"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        Assigned by:{" "}
                        {task.user_first_name + "( " + task.assigned_by + " )"}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(
                          task.tsk_sta_name
                        )}`}
                      >
                        {getStatusIcon(task.tsk_sta_name)}
                        {task.tsk_sta_name?.replace("_", " ")}
                      </span>
                      <button
                        onClick={() => setSelectedTask(task.task_id)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Change Status
                      </button>
                    </div>
                  </div>

                  {selectedTask === task.task_id && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <textarea
                        value={statusMessage}
                        onChange={(e) => setStatusMessage(e.target.value)}
                        placeholder="Enter status message..."
                        className="w-full p-2 border border-gray-300 rounded-lg mb-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows="2"
                      />
                      {/* <div className="flex gap-2">
                        <button
                          onClick={() => handleStatusChange(task.task_id, 1)}
                          className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 text-sm"
                        >
                          Pending
                        </button>
                        <button
                          onClick={() =>
                            handleStatusChange(task.task_id, 2)
                          }
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
                        >
                          In Progress
                        </button>
                        <button
                          onClick={() => handleStatusChange(task.task_id, 3)}
                          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm"
                        >
                          Completed
                        </button>
                        <button
                          onClick={() => {
                            setSelectedTask(null);
                            setStatusMessage("");
                          }}
                          className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 text-sm"
                        >
                          Cancel
                        </button>
                      </div> */}
                      <div className="flex gap-2">
                        {Object.entries(statusValues).map(
                          ([statusId, label]) => (
                            <button
                              key={statusId}
                              onClick={() =>
                                handleStatusChange(
                                  task.task_id,
                                  parseInt(statusId)
                                )
                              }
                              className={`px-4 py-2 text-white rounded-lg text-sm ${
                                statusId === "1"
                                  ? "bg-yellow-500 hover:bg-yellow-600"
                                  : statusId === "2"
                                  ? "bg-blue-500 hover:bg-blue-600"
                                  : "bg-green-500 hover:bg-green-600"
                              }`}
                            >
                              {label}
                            </button>
                          )
                        )}

                        <button
                          onClick={() => {
                            setSelectedTask(null);
                            setStatusMessage("");
                          }}
                          className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Task Pagination */}
          {totalTaskPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-6">
              <button
                onClick={() => setTaskPage((p) => Math.max(1, p - 1))}
                disabled={taskPage === 1}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-gray-600">
                Page {taskPage} of {totalTaskPages}
              </span>
              <button
                onClick={() =>
                  setTaskPage((p) => Math.min(totalTaskPages, p + 1))
                }
                disabled={taskPage === totalTaskPages}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Projects Section - Show for all users, not just Developers */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              Assigned Projects ({projects.length})
            </h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search projects..."
                value={projectSearch}
                onChange={(e) => {
                  setProjectSearch(e.target.value);
                  setProjectPage(1);
                }}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {projects.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No projects found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {paginatedProjects.map((project) => (
                <div
                  key={project.project_id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {project.pro_title || "No Title"}
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total Tasks:</span>
                      <span className="font-medium text-gray-800">
                        {project.task_count || 0}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Completed:</span>
                      <span className="font-medium text-green-600">
                        {project.complete_task_count || 0}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${
                            project.task_count > 0
                              ? (project.complete_task_count /
                                  project.task_count) *
                                100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                    <div className="pt-2">
                      <p className="text-sm text-gray-600 mb-1">
                        Team Members:
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {project.employees && project.employees.length > 0 ? (
                          project.employees.map((emp) => (
                            <span
                              key={emp.employee_id}
                              className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs mr-1"
                            >
                              {emp.emp_fullname}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-gray-500">
                            No team members assigned
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 text-right">
                    <button
                      onClick={() => newTaskCreateDeveloper(project.project_id)}
                      className="px-3 py-1 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition"
                    >
                      + Task
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {showModal && (
        <TaskModal
          employee_id={showModal.employee_id}
          project_id={showModal.project_id}
          // employees={employees}
          // projects={projects}
          onClose={() => setShowModal(false)}
          // onAssign={fetchTaskList}
          
        />
      )}

          {/* Project Pagination */}
          {totalProjectPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-6">
              <button
                onClick={() => setProjectPage((p) => Math.max(1, p - 1))}
                disabled={projectPage === 1}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-gray-600">
                Page {projectPage} of {totalProjectPages}
              </span>
              <button
                onClick={() =>
                  setProjectPage((p) => Math.min(totalProjectPages, p + 1))
                }
                disabled={projectPage === totalProjectPages}
                className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskProjectManager;
