import { useState, useEffect, useMemo } from "react";
import { taskService } from "../../../services/taskService";
import { useAuth } from "../../../contexts/useAuth";

const TaskModal = ({ employee_id, project_id, onClose }) => {
  // Existing state for selected values
  const [selectedEmployee, setSelectedEmployee] = useState(employee_id || "");
  const [selectedProject, setSelectedProject] = useState(project_id || "");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskMessage, setTaskMessage] = useState("");
  const { user } = useAuth();

  // State for searchable inputs
  const [employeeSearchTerm, setEmployeeSearchTerm] = useState("");
  const [projectSearchTerm, setProjectSearchTerm] = useState("");

  // Data state
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);

  // --- Utility Functions ---

  const handleAssignTask = async (taskData) => {
    try {
      if (!taskData) {
        console.warn("No task data provided");
        return;
      }
      const updatedTaskData = {
        ...taskData,
        assigned_by: user.id,
      };

      // Call your service function to assign the task
      // NOTE: Assuming assignEmployeeToProject expects a single task object
      const response = await taskService.assignEmployeeToProject(
        updatedTaskData
      );

      // Check if the response is successful
      if (response?.error === false) {
        console.log("Task assigned successfully:", response.message);
      } else {
        // Use an error alert if API call failed
        console.error("Failed to assign task:", response.message);
      }
    } catch (error) {
      alert("Error assigning task. Check console for details.");
      console.error("Error assigning task:", error);
    }
  };

  const fetchEmployeeAndProjects = async () => {
    try {
      // NOTE: Call the service function to get employees and projects
      const data = await taskService.getEmployeesDetailsWithProjects();
      setEmployees(data.employees || []);
      setProjects(data.projects || []);

      // If props were passed, find and set initial search terms for display
      if (employee_id && data.employees) {
          const emp = data.employees.find(e => e.employee_id === employee_id);
          if (emp) setEmployeeSearchTerm(emp.emp_fullname);
      }
      if (project_id && data.projects) {
          const proj = data.projects.find(p => p.project_id === project_id);
          if (proj) setProjectSearchTerm(proj.pro_title);
      }

    } catch (error) {
      console.error("Error fetching task details:", error);
    }
  };

  // Use useEffect for initial data fetching and cleanup 
  useEffect(() => {
    fetchEmployeeAndProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filtered lists for searchable dropdowns
  const filteredEmployees = useMemo(() => {
    if (!employeeSearchTerm) return employees;
    const lowerSearchTerm = employeeSearchTerm.toLowerCase();
    return employees.filter(
      (emp) =>
        emp.employee_id.toString().toLowerCase().includes(lowerSearchTerm) ||
        emp.emp_fullname.toLowerCase().includes(lowerSearchTerm)
    );
  }, [employees, employeeSearchTerm]);

  const filteredProjects = useMemo(() => {
    if (!projectSearchTerm) return projects;
    const lowerSearchTerm = projectSearchTerm.toLowerCase();
    return projects.filter(
      (proj) =>
        proj.project_id.toString().toLowerCase().includes(lowerSearchTerm) ||
        proj.pro_title.toLowerCase().includes(lowerSearchTerm)
    );
  }, [projects, projectSearchTerm]);
  
  // --- Handlers ---
  
  const handleSelectEmployee = (employeeId, employeeName) => {
    setSelectedEmployee(employeeId);
    setEmployeeSearchTerm(employeeName); // Set search term to name for display
  };

  const handleSelectProject = (projectId, projectName) => {
    setSelectedProject(projectId);
    setProjectSearchTerm(projectName); // Set search term to title for display
  };

  const handleAssign = () => {
    if (!selectedEmployee || !selectedProject || !taskTitle || !taskMessage) {
      alert("All fields are required!");
      return;
    }

    const taskData = {
      employee_id: selectedEmployee,
      project_id: selectedProject,
      task_title: taskTitle,
      task_message: taskMessage,
    };
    
    // Call service function to assign task
    handleAssignTask(taskData);
    
    onClose(); // Close modal immediately upon successful validation/attempt
    // NOTE: Removed the success alert here, as it's now handled conditionally inside handleAssignTask for API success/fail.
  };

  // Close modal if clicked outside
  const handleOutsideClick = (e) => {
    if (e.target.id === "modal-overlay") onClose();
  };

  // --- Render ---

  return (
    <div
  id="modal-overlay"
  onClick={handleOutsideClick}
  className="fixed inset-0 backdrop-blur-sm bg-black/20 flex justify-center items-center z-50"
>
  <div className="bg-white rounded-xl shadow-2xl p-8 w-1/3 max-h-4/5 overflow-y-auto relative">
    <h2 className="text-2xl font-extrabold text-gray-800 mb-6 border-b pb-2">
      🚀 Assign New Task
    </h2>

        {/* --- Employee Selection (Searchable) --- */}
        {!employee_id && (
          <div className="mb-6 relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Employee:
            </label>
            <input
              type="text"
              placeholder="Search by ID or Name..."
              value={employeeSearchTerm}
              onChange={(e) => {
                setEmployeeSearchTerm(e.target.value);
                setSelectedEmployee(""); // Clear selection on new search
              }}
              className="border border-gray-300 rounded-lg p-3 w-full focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            />
            
            {employeeSearchTerm && !selectedEmployee && (
              <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-lg mt-1 max-h-48 overflow-y-auto shadow-lg">
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((emp) => (
                    <li
                      key={emp.employee_id}
                      onClick={() => handleSelectEmployee(emp.employee_id, emp.emp_fullname)}
                      className="p-3 cursor-pointer hover:bg-blue-100 flex justify-between items-center text-sm"
                    >
                      <span className="font-semibold">{emp.emp_fullname}</span>
                      <span className="text-gray-500 text-xs">ID: {emp.employee_id}</span>
                    </li>
                  ))
                ) : (
                  <li className="p-3 text-sm text-gray-500">No employee found.</li>
                )}
              </ul>
            )}
            
            {selectedEmployee && (
                 <p className="mt-2 text-sm text-green-600">Selected: {employeeSearchTerm} (ID: {selectedEmployee})</p>
            )}
          </div>
        )}

        {/* --- Project Selection (Searchable) --- */}
        {!project_id && (
          <div className="mb-6 relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Project:
            </label>
            <input
              type="text"
              placeholder="Search by ID or Title..."
              value={projectSearchTerm}
              onChange={(e) => {
                setProjectSearchTerm(e.target.value);
                setSelectedProject(""); // Clear selection on new search
              }}
              className="border border-gray-300 rounded-lg p-3 w-full focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            />
            
            {projectSearchTerm && !selectedProject && (
              <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-lg mt-1 max-h-48 overflow-y-auto shadow-lg">
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((proj) => (
                    <li
                      key={proj.project_id}
                      onClick={() => handleSelectProject(proj.project_id, proj.pro_title)}
                      className="p-3 cursor-pointer hover:bg-blue-100 flex justify-between items-center text-sm"
                    >
                      <span className="font-semibold">{proj.pro_title}</span>
                      <span className="text-gray-500 text-xs">ID: {proj.project_id}</span>
                    </li>
                  ))
                ) : (
                  <li className="p-3 text-sm text-gray-500">No project found.</li>
                )}
              </ul>
            )}
            
             {selectedProject && (
                 <p className="mt-2 text-sm text-green-600">Selected: {projectSearchTerm} (ID: {selectedProject})</p>
            )}
          </div>
        )}

        {/* --- Task title --- */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Title:
          </label>
          <input
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="e.g., Implement user authentication"
            className="border border-gray-300 rounded-lg p-3 w-full focus:ring-blue-500 focus:border-blue-500 transition duration-150"
          />
        </div>

        {/* --- Task message --- */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Message:
          </label>
          <textarea
            value={taskMessage}
            onChange={(e) => setTaskMessage(e.target.value)}
            rows="4"
            placeholder="Detailed instructions for the task..."
            className="border border-gray-300 rounded-lg p-3 w-full resize-none focus:ring-blue-500 focus:border-blue-500 transition duration-150"
          />
        </div>

        {/* --- Actions --- */}
        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 font-medium transition duration-150"
          >
            Cancel
          </button>
          <button
            onClick={handleAssign}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold transition duration-150 disabled:opacity-50"
            disabled={!selectedEmployee || !selectedProject || !taskTitle || !taskMessage}
          >
            Assign Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;