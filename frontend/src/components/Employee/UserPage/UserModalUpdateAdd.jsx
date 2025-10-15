import React, { useState, useEffect, useMemo } from "react";
import { authService } from "../../../services/authService";
// Use a library like 'react-select' for a richer, searchable select box in a real application,
// but for a quick change using the existing structure, we'll implement a basic filter/search in the options.

const UserModal = ({ isOpen, onClose, onSaved, editUser }) => {
  const [newUser, setNewUser] = useState({
    user_first_name: "",
    user_email: "",
    user_password: "",
    user_password_com: "",
    user_staff_id: "",
    user_role_id: "",
    user_status: 1, // Default to Active for new users
  });
  const [employees, setEmployees] = useState([]);
  const [roles, setRoles] = useState([]);
  const [error, setError] = useState("");
  const [employeeSearchTerm, setEmployeeSearchTerm] = useState("");

  // Fetch employees and roles when modal opens
  const loadData = async () => {
    try {
      // Assuming GetWithoutLogEmployeeList returns a list of employees not yet linked to a user account
      const employeesData = await authService.GetWithoutLogEmployeeList();
      setEmployees(employeesData.employees || []);
    } catch (error) {
      console.error("Failed to load employees:", error.message);
      setEmployees([]);
    }

    try {
      const rolesData = await authService.GetUserRoles();
      setRoles(rolesData.roles || []);
    } catch (error) {
      console.error("Failed to load roles:", error.message);
      setRoles([]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadData();
      setError("");

      // If editing, prefill form with editUser data
      if (editUser) {
        setNewUser({
          user_first_name: editUser.user_first_name || "",
          user_email: editUser.user_email || "",
          user_password: "", // Passwords are never prefilled for security
          user_password_com: "",
          user_status:
            editUser.user_status === 0 || editUser.user_status === 1
              ? editUser.user_status
              : 1, // Ensure status is set
          user_staff_id: editUser.user_staff_id || "", // Keep staff ID for display/context if needed
          user_role_id: editUser.user_role_id || "", // Auto-select user role
        });
      } else {
        setNewUser({
          user_first_name: "",
          user_email: "",
          user_password: "",
          user_password_com: "",
          user_staff_id: "",
          user_role_id: "",
          user_status: 1,
        });
        setEmployeeSearchTerm(""); // Reset search term for new user
      }
    }
  }, [isOpen, editUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({ ...prev, [name]: value }));
  };

  // Filter employees based on search term (case-insensitive)
  const filteredEmployees = useMemo(() => {
    if (!employeeSearchTerm) return employees;
    const lowerCaseSearch = employeeSearchTerm.toLowerCase();
    return employees.filter(
      (emp) =>
        (emp.emp_fullname &&
          emp.emp_fullname.toLowerCase().includes(lowerCaseSearch)) ||
        (emp.employee_id &&
          String(emp.employee_id).toLowerCase().includes(lowerCaseSearch))
    );
  }, [employees, employeeSearchTerm]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (
      !newUser.user_first_name ||
      !newUser.user_email ||
      !newUser.user_role_id ||
      !newUser.user_password
    ) {
      setError(
        "Please fill all required fields: First Name, Email, and User Role."
      );
      return;
    }

    if (newUser.user_password || newUser.user_password_com) {
      setError(
        "To change password, both password fields must be filled and match."
      );
    }

    // Only require password for *new* users and check for match
    if (!editUser) {
      if (!newUser.user_staff_id) {
        setError("Please select an employee.");
        return;
      }
      if (
        !newUser.user_password ||
        newUser.user_password !== newUser.user_password_com
      ) {
        setError("Passwords must match and cannot be empty for a new user.");
        return;
      }
    }

    try {
      let response;
      if (editUser) {
        // Update user details API call
        const updatePayload = {
          user_first_name: newUser.user_first_name,
          user_email: newUser.user_email,
          user_role_id: newUser.user_role_id,
          user_status: newUser.user_status,
          // user_password and user_password_com are intentionally excluded from update payload unless needed
        };
        // You might want to include password update logic here if the user enters one
        if (
          newUser.user_password &&
          newUser.user_password === newUser.user_password_com
        ) {
          updatePayload.user_password = newUser.user_password;
        } else if (newUser.user_password || newUser.user_password_com) {
          setError(
            "If updating password, both fields must be filled and match."
          );
          return;
        }

        response = await fetch(
          `http://localhost:3000/api/employee/update-user/${editUser.user_id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatePayload),
          }
        );
      } else {
        // Add new user API call
        const addPayload = {
          user_first_name: newUser.user_first_name,
          user_email: newUser.user_email,
          user_password: newUser.user_password,
          user_role_id: newUser.user_role_id,
          user_staff_id: newUser.user_staff_id,
        };
        response = await fetch("http://localhost:3000/api/employee/user-new", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(addPayload),
        });
      }

      if (!response.ok) {
        // Attempt to read the error message from the response body
        const errorData = await response
          .json()
          .catch(() => ({ message: `HTTP error! status: ${response.status}` }));
        throw new Error(
          errorData.message ||
            `Failed to save user (Status: ${response.status}).`
        );
      }

      onSaved(); // callback to refresh user list
      onClose(); // close modal
    } catch (err) {
      setError(err.message || "Error saving user. Please try again.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[1000] p-4 backdrop-blur-sm bg-black/20">
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[95vh] overflow-y-auto transform transition-all duration-300 scale-100 p-6 sm:p-8 border border-blue-500/30">
    <div className="flex items-center justify-between border-b pb-3 mb-6 border-gray-200 dark:border-gray-700">
<h2 className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
            {editUser ? "Edit User Account" : "Create New User Account"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 transition duration-150 ease-in-out p-1 rounded-full"
            aria-label="Close Modal"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        {error && (
          <div
            className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded"
            role="alert"
          >
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* User Details Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                name="user_first_name"
                type="text"
                value={newUser.user_first_name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                placeholder="Dhanushka"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Company Email Address <span className="text-red-500">*</span>
              </label>
              <input
                name="user_email"
                type="email"
                value={newUser.user_email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                placeholder="dhanushka@tritcal.com"
                required
              />
            </div>
          </div>

          {/* Employee/Status/Role Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {!editUser ? (
              <div className="space-y-1 relative">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Select Employee <span className="text-red-500">*</span>
                </label>

                {/* Single searchable input */}
                <input
                  type="text"
                  value={employeeSearchTerm}
                  onChange={(e) => setEmployeeSearchTerm(e.target.value)}
                  placeholder="Search and select employee..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />

                {/* Dropdown suggestion list (appears when typing) */}
                {employeeSearchTerm && (
                  <ul className="absolute z-10 w-full max-h-48 overflow-y-auto mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg">
                    {filteredEmployees.length > 0 ? (
                      filteredEmployees.map((emp) => (
                        <li
                          key={emp.employee_id}
                          onClick={() => {
                            setNewUser({
                              ...newUser,
                              user_staff_id: emp.employee_id,
                            });
                            setEmployeeSearchTerm(emp.emp_fullname); // show selected name
                          }}
                          className={`px-4 py-2 cursor-pointer hover:bg-blue-100 dark:hover:bg-gray-700 ${
                            newUser.user_staff_id === emp.employee_id
                              ? "bg-blue-50 dark:bg-gray-700"
                              : ""
                          }`}
                        >
                          {emp.emp_fullname}{" "}
                          <span className="text-green-500 text-sm">
                            (ID: {emp.employee_id})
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

                {/* Selected employee info */}
                {newUser.user_staff_id && (
                  <p className="mt-1 text-xs text-green-600 dark:text-green-400">
                    Selected:{" "}
                    {employees.find(
                      (e) =>
                        String(e.employee_id) === String(newUser.user_staff_id)
                    )?.emp_fullname || "N/A"}
                  </p>
                )}
              </div>
            ) : (
              // <div className="space-y-1">
              //   <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Select Employee <span className="text-red-500">*</span></label>
              //   {/* Search Input for Employees */}
              //   <input
              //     type="text"
              //     value={employeeSearchTerm}
              //     onChange={(e) => setEmployeeSearchTerm(e.target.value)}
              //     placeholder="Search by name or ID..."
              //     className="w-full px-4 py-2 mb-2 border border-gray-300 rounded-lg focus:ring-yellow-500 focus:border-yellow-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              //   />

              //   {/* Employee Select Dropdown (now using filtered list) */}
              //   <select
              //     name="user_staff_id"
              //     value={newUser.user_staff_id}
              //     onChange={handleChange}
              //     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              //     required
              //   >
              //     <option value="" disabled>Select Employee</option>
              //     {filteredEmployees.length > 0 ? (
              //       filteredEmployees.map(emp => (
              //         <option key={emp.employee_id} value={emp.employee_id}>
              //           {`${emp.emp_fullname} (ID: ${emp.employee_id})`}
              //         </option>
              //       ))
              //     ) : (
              //       <option value="" disabled>No matching employees found</option>
              //     )}
              //   </select>
              //   {/* Optional: Show selected employee name if one is selected */}
              //   {newUser.user_staff_id && !editUser && (
              //       <p className="mt-1 text-xs text-green-600 dark:text-green-400">
              //           Selected: {employees.find(e => String(e.employee_id) === String(newUser.user_staff_id))?.emp_fullname || 'N/A'}
              //       </p>
              //   )}
              // </div>
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  User Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="user_status"
                  value={newUser.user_status}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  required
                >
                  <option value={1}>Active</option>
                  <option value={0}>Inactive</option>
                </select>
              </div>
            )}

            <div className="space-y-1">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                User Role <span className="text-red-500">*</span>
              </label>
              <select
                name="user_role_id"
                value={newUser.user_role_id}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                required
              >
                <option value="" disabled>
                  Select Role
                </option>
                {roles.map((role) => (
                  <option key={role.role_id} value={role.role_id}>
                    {role.role_name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Password Section (Only for New User / Optional Update for Edit User) */}
          <div className="border-t pt-6 border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">
              {editUser ? "Change Password (Optional)" : "Set Password"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Password{" "}
                  {editUser ? "" : <span className="text-red-500">*</span>}
                </label>
                <input
                  name="user_password"
                  type="password"
                  value={newUser.user_password}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="********"
                  required={!editUser}
                />
                {editUser && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Leave blank to keep current password.
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Confirm Password{" "}
                  {editUser ? "" : <span className="text-red-500">*</span>}
                </label>
                <input
                  name="user_password_com"
                  type="password"
                  value={newUser.user_password_com}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="********"
                  required={!editUser}
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition duration-200 ease-in-out shadow-md hover:shadow-lg"
            >
              {editUser ? "Save Changes" : "Create User"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-bold transition duration-200 ease-in-out shadow-md hover:shadow-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserModal;
