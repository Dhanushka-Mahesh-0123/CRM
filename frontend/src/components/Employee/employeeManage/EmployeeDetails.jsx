import { useEffect, useState } from "react";
import {
  MdArrowBack,
  MdEmail,
  MdWork,
  MdCalendarToday,
  MdPerson,
  MdCake,
  MdWc,
  MdBusiness,
  MdAssignment,
  MdSearch,
  MdAssignmentAdd,
  MdCheckCircle,
  MdAccessTime,
  MdRadioButtonUnchecked,
  MdEdit,
  MdSave,
  MdClose,
  MdPhone,
  MdLocationOn,
  MdCardMembership,
  MdSchool,
} from "react-icons/md";
import { useParams } from "react-router";
import { taskService } from "../../../services/taskService";
import TaskDetailsPopup from "../Tasks/TasksDetailsPopup";
import { authService } from "../../../services/authService";
import TaskModal from "../popup/TaskModalPopup";


const EmployeeDetails = () => {
  const { id: employee_id } = useParams();
  const [showModal, setShowModal] = useState(false);

  const [employee, setEmployee] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [editedEmployee, setEditedEmployee] = useState({ ...employee });
  const [tasks, setTasks] = useState([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  const fetchTaskList = async () => {
    try {
      
      const data = await taskService.TasksListGetEmployee(employee_id);
      const emp_data = await authService.getEmployeeAAllDataAdminUsage(
        employee_id
      );
      setTasks(data.tasks);
      setEmployee(emp_data.employees);
      setEditedEmployee(emp_data.employees);
    } catch (error) {
      console.error("Error fetching task details:", error);
    }
  };

  useEffect(() => {
    fetchTaskList();
  }, [employee_id, showModal]);

  const handleRead = (id) => {
    setSelectedTaskId(id);
    setIsPopupOpen(true);
  };

  const uniqueProjects = [...new Set(tasks.map((task) => task.pro_title))];

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.task_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.pro_title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = !dateFilter || task.create_at === dateFilter;
    const matchesProject =
      projectFilter === "all" || task.pro_title === projectFilter;
    return matchesSearch && matchesDate && matchesProject;
  });

  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = filteredTasks.slice(indexOfFirstTask, indexOfLastTask);
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  const getStatusColor = (status) => {
    switch (status) {
      case "Done":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "In Progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Done":
        return <MdCheckCircle className="h-4 w-4" />;
      case "In Progress":
        return <MdAccessTime className="h-4 w-4" />;
      case "Pending":
        return <MdRadioButtonUnchecked className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return "text-red-600 dark:text-red-400";
      case 'Medium':
        return "text-orange-600 dark:text-orange-400";
      case 'Low':
        return "text-green-600 dark:text-green-400";
      default:
        return "text-gray-600";
    }
  };

  const handleCreateNewTask = () => {
    setShowModal({ employee_id: employee.employee_id, project_id: null });
  };

  const handleBack = () => {
    window.history.back();
  };

  const handleEditToggle = () => {
    if (isEditing) {
      setEditedEmployee({ ...employee });
    }
    setIsEditing(!isEditing);
  };

  const handleSaveChanges = async () => {
    await authService.updateEmployeeAdminPage(employee_id, editedEmployee);
    setEmployee({ ...editedEmployee });
    setIsEditing(false);
    await fetchTaskList();
  };

  const handleInputChange = (field, value) => {
    setEditedEmployee((prev) => ({ ...prev, [field]: value }));
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 dark:bg-navy-900 sm:p-4 md:p-6">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="mb-4 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-navy-700 shadow-sm transition-all hover:bg-gray-50 dark:bg-navy-800 dark:text-white dark:hover:bg-navy-700 sm:mb-6"
        >
          <MdArrowBack className="h-5 w-5" />
          <span>Back</span>
        </button>

        {/* Employee Profile Section */}
        <div className="mb-6 overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-navy-800">
          {/* Header with Gradient */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-4 py-8 sm:px-6 md:px-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              {/* Profile Picture */}
              <div className="relative flex-shrink-0">
                <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-white shadow-xl sm:h-32 sm:w-32 md:h-36 md:w-36">
                  {employee.emp_img_url ? (
                    <img
                      src={employee.emp_img_url}
                      alt={employee.emp_fullname}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <MdPerson className="h-16 w-16 text-blue-600 sm:h-20 sm:w-20 md:h-24 md:w-24" />
                  )}
                </div>
              </div>

              {/* Employee Info */}
              <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
                <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                  {employee.emp_fullname || employee.user_first_name}
                </h1>
                <p className="mt-2 text-base text-white/90 sm:text-lg md:text-xl">
                  {employee.emp_job_title}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm sm:text-sm">
                    {employee.emp_department}
                  </span>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm sm:text-sm">
                    {employee.role_name}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start md:gap-3">
                  {/* {!employee.has_user && ( */}
                  <button
                    onClick={handleCreateNewTask}
                    className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-blue-600 shadow-md transition-all hover:bg-gray-100"
                  >
                    <MdAssignmentAdd className="h-4 w-4 md:h-5 md:w-5" />
                    <span>+ new task</span>
                  </button>
                  {/* )} */}
                  {isEditing ? (
                    <>
                      <button
                        onClick={handleSaveChanges}
                        className="flex items-center gap-2 rounded-lg bg-green-500 px-3 py-2 text-sm font-medium text-white shadow-md transition-all hover:bg-green-600"
                      >
                        <MdSave className="h-4 w-4 md:h-5 md:w-5" />
                        <span>Save</span>
                      </button>
                      <button
                        onClick={handleEditToggle}
                        className="flex items-center gap-2 rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white shadow-md transition-all hover:bg-red-600"
                      >
                        <MdClose className="h-4 w-4 md:h-5 md:w-5" />
                        <span>Cancel</span>
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={handleEditToggle}
                      className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-blue-600 shadow-md transition-all hover:bg-gray-100"
                    >
                      <MdEdit className="h-4 w-4 md:h-5 md:w-5" />
                      <span>Edit</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

         

            {/* Task Statistics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-4 sm:gap-4">
              <div className="rounded-xl bg-white/10 p-4 text-center backdrop-blur-sm">
                <p className="text-2xl font-bold text-white md:text-3xl">
                  {employee.total_tasks || 0}
                </p>
                <p className="mt-1 text-xs text-white/80 sm:text-sm">
                  Total Tasks
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-4 text-center backdrop-blur-sm">
                <p className="text-2xl font-bold text-white md:text-3xl">
                  {employee.complete_tasks || 0}
                </p>
                <p className="mt-1 text-xs text-white/80 sm:text-sm">
                  Completed
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-4 text-center backdrop-blur-sm">
                <p className="text-2xl font-bold text-white md:text-3xl">
                  {employee.ongoing_tasks || 0}
                </p>
                <p className="mt-1 text-xs text-white/80 sm:text-sm">Ongoing</p>
              </div>
              <div className="rounded-xl bg-white/10 p-4 text-center backdrop-blur-sm">
                <p className="text-2xl font-bold text-white md:text-3xl">
                  {employee.pending_tasks || 0}
                </p>
                <p className="mt-1 text-xs text-white/80 sm:text-sm">Pending</p>
              </div>
            </div>
          </div>

          {/* Employee Details */}
          <div className="p-4 sm:p-6 md:p-8">
            <h2 className="mb-4 text-lg font-bold text-navy-700 dark:text-white sm:mb-6 sm:text-xl">
              Personal Information
            </h2>

            <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
              {/* Company Email */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700">
                <div className="flex-shrink-0 rounded-lg bg-blue-50 p-2 dark:bg-blue-900/30">
                  <MdEmail className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Company Email
                  </p>
                  {isEditing ? (
                    <input
                      type="email"
                      value={
                        editedEmployee.emp_company_email ||
                        ""
                      }
                      onChange={(e) =>
                        handleInputChange("emp_company_email", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 break-all text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {employee.emp_company_email ||
                        employee.user_email ||
                        "N/A"}
                    </p>
                  )}
                </div>
              </div>

              {/* Personal Email */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700">
                <div className="flex-shrink-0 rounded-lg bg-purple-50 p-2 dark:bg-purple-900/30">
                  <MdEmail className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Personal Email
                  </p>
                  {isEditing ? (
                    <input
                      type="email"
                      value={editedEmployee.emp_personal_email || ""}
                      onChange={(e) =>
                        handleInputChange("emp_personal_email", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 break-all text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {employee.emp_personal_email || "N/A"}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700">
                <div className="flex-shrink-0 rounded-lg bg-green-50 p-2 dark:bg-green-900/30">
                  <MdPhone className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Phone Number
                  </p>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editedEmployee.emp_phone_number || ""}
                      onChange={(e) =>
                        handleInputChange("emp_phone_number", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {employee.emp_phone_number || "N/A"}
                    </p>
                  )}
                </div>
              </div>

              {/* full name */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700">
                <div className="flex-shrink-0 rounded-lg bg-green-50 p-2 dark:bg-green-900/30">
                  <MdPhone className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Full Name
                  </p>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editedEmployee.emp_fullname || ""}
                      onChange={(e) =>
                        handleInputChange("emp_fullname", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {employee.emp_fullname || "N/A"}
                    </p>
                  )}
                </div>
              </div>

              {/* Job Title */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700">
                <div className="flex-shrink-0 rounded-lg bg-green-50 p-2 dark:bg-green-900/30">
                  <MdPhone className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Job Title
                  </p>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editedEmployee.emp_job_title || ""}
                      onChange={(e) =>
                        handleInputChange("emp_job_title", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {employee.emp_job_title || "N/A"}
                    </p>
                  )}
                </div>
              </div>

              {/* NIC */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700">
                <div className="flex-shrink-0 rounded-lg bg-indigo-50 p-2 dark:bg-indigo-900/30">
                  <MdCardMembership className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    NIC Number
                  </p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedEmployee.emp_nic || ""}
                      onChange={(e) =>
                        handleInputChange("emp_nic", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {employee.emp_nic || "N/A"}
                    </p>
                  )}
                </div>
              </div>

              {/* Date of Birth */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700">
                <div className="flex-shrink-0 rounded-lg bg-orange-50 p-2 dark:bg-orange-900/30">
                  <MdCake className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Date of Birth
                  </p>
                  {isEditing ? (
                    <input
                      type="date"
                      value={
                        editedEmployee.emp_date_of_birth
                          ? editedEmployee.emp_date_of_birth.split("T")[0]
                          : ""
                      }
                      onChange={(e) =>
                        handleInputChange("emp_date_of_birth", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {formatDate(employee.emp_date_of_birth)}
                    </p>
                  )}
                </div>
              </div>

              {/* Hire Date */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700">
                <div className="flex-shrink-0 rounded-lg bg-teal-50 p-2 dark:bg-teal-900/30">
                  <MdCalendarToday className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Hire Date
                  </p>
                  {isEditing ? (
                    <input
                      type="date"
                      value={
                        editedEmployee.emp_date_of_hire
                          ? editedEmployee.emp_date_of_hire.split("T")[0]
                          : ""
                      }
                      onChange={(e) =>
                        handleInputChange("emp_date_of_hire", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {formatDate(employee.emp_date_of_hire)}
                    </p>
                  )}
                </div>
              </div>

              {/* Gender */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700">
                <div className="flex-shrink-0 rounded-lg bg-pink-50 p-2 dark:bg-pink-900/30">
                  <MdWc className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Gender
                  </p>
                  {isEditing ? (
                    <select
                      value={editedEmployee.emp_gender || ""}
                      onChange={(e) =>
                        handleInputChange("emp_gender", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {employee.emp_gender || "N/A"}
                    </p>
                  )}
                </div>
              </div>

              {/* Department */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700">
                <div className="flex-shrink-0 rounded-lg bg-cyan-50 p-2 dark:bg-cyan-900/30">
                  <MdBusiness className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Department
                  </p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedEmployee.emp_department || ""}
                      onChange={(e) =>
                        handleInputChange("emp_department", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {employee.emp_department || "N/A"}
                    </p>
                  )}
                </div>
              </div>

              {/* Address - Full Width */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4 dark:border-navy-700 md:col-span-2">
                <div className="flex-shrink-0 rounded-lg bg-red-50 p-2 dark:bg-red-900/30">
                  <MdLocationOn className="h-5 w-5 text-red-600 dark:text-red-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Address
                  </p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedEmployee.emp_address || ""}
                      onChange={(e) =>
                        handleInputChange("emp_address", e.target.value)
                      }
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {employee.emp_address || "N/A"}, {employee.emp_city || ""}
                    </p>
                  )}
                </div>
              </div>

              {/* Qualifications - Full Width */}
              <div className="flex items-start gap-3 pb-4 md:col-span-2">
                <div className="flex-shrink-0 rounded-lg bg-yellow-50 p-2 dark:bg-yellow-900/30">
                  <MdSchool className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Qualifications / Skills
                  </p>
                  {isEditing ? (
                    <textarea
                      value={editedEmployee.emp_qualification || ""}
                      onChange={(e) =>
                        handleInputChange("emp_qualification", e.target.value)
                      }
                      rows="2"
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-navy-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                    />
                  ) : (
                    <p className="mt-1 text-sm font-medium text-navy-700 dark:text-white sm:text-base">
                      {employee.emp_qualification || "N/A"}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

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

        {/* Tasks Section */}
        {/* <div className="rounded-2xl bg-white p-4 shadow-lg dark:bg-navy-800 sm:p-6 md:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <MdAssignment className="h-6 w-6 text-blue-600 sm:h-7 sm:w-7" />
              <h2 className="text-xl font-bold text-navy-700 dark:text-white sm:text-2xl">
                Assigned Tasks
              </h2>
            </div>
            <button
              onClick={handleAssignTask}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-md transition-all hover:bg-blue-700"
            >
              <MdAdd className="h-5 w-5" />
              <span>Assign New Task</span>
            </button>
          </div>
        </div> */}

        {/* Tasks Section */}
        <div className="rounded-xl bg-white p-6 shadow-md dark:bg-navy-800">
          <div className="mb-6 flex items-center gap-2">
            <MdAssignment className="h-6 w-6 text-brand-500" />
            <h2 className="text-2xl font-bold text-navy-700 dark:text-white">
              Assigned Tasks
            </h2>
          </div>

          {/* Search and Filters */}
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 dark:border-navy-600 dark:bg-navy-900">
              <MdSearch className="h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-transparent text-navy-700 outline-none dark:text-white"
              />
            </div>

            <input
              type="date"
              value={dateFilter}
              onChange={(e) => {
                setDateFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-navy-700 outline-none dark:border-navy-600 dark:bg-navy-900 dark:text-white"
            />

            <select
              value={projectFilter}
              onChange={(e) => {
                setProjectFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-navy-700 outline-none dark:border-navy-600 dark:bg-navy-900 dark:text-white"
            >
              <option value="all">All Projects</option>
              {uniqueProjects.map((project, index) => (
                <option key={index} value={project}>
                  {project}
                </option>
              ))}
            </select>
          </div>

          {/* Tasks List */}
          <div className="space-y-4">
            {currentTasks.map((task) => (
              <div
                key={task.task_id}
                className="rounded-lg border border-gray-200 bg-gray-50 p-4 transition-all hover:shadow-md dark:border-navy-700 dark:bg-navy-900"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-navy-700 dark:text-white">
                        {task.task_title}
                      </h3>
                      <span
                        className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(
                          task.status
                        )}`}
                      >
                        {getStatusIcon(task.tsk_sta_name)}
                        {task.tsk_sta_name.charAt(0).toUpperCase() +
                          task.tsk_sta_name.slice(1)}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>
                        <strong>Project:</strong> {task.pro_title}
                      </span>
                      <span>
                        <strong>Create At:</strong> {task.create_at}
                      </span>
                      <span
                        className={`font-semibold ${getPriorityColor(
                          task.tsk_pri_name
                        )}`}
                      >
                        Priority: {task.tsk_pri_name.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRead(task.task_id)}
                    className="rounded-lg border border-brand-500 px-4 py-2 text-brand-500 transition-all hover:bg-brand-500 hover:text-white"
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

            {currentTasks.length === 0 && (
              <div className="rounded-lg bg-gray-50 p-8 text-center dark:bg-navy-900">
                <p className="text-gray-600 dark:text-gray-400">
                  No tasks found matching your criteria.
                </p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="rounded-lg bg-gray-100 px-4 py-2 text-navy-700 transition-all hover:bg-gray-200 disabled:opacity-50 dark:bg-navy-700 dark:text-white dark:hover:bg-navy-600"
              >
                Previous
              </button>
              <div className="flex gap-2">
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`h-10 w-10 rounded-lg transition-all ${
                      currentPage === index + 1
                        ? "bg-brand-500 text-white"
                        : "bg-gray-100 text-navy-700 hover:bg-gray-200 dark:bg-navy-700 dark:text-white dark:hover:bg-navy-600"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="rounded-lg bg-gray-100 px-4 py-2 text-navy-700 transition-all hover:bg-gray-200 disabled:opacity-50 dark:bg-navy-700 dark:text-white dark:hover:bg-navy-600"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
