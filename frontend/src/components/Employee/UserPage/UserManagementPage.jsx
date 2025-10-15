import React, { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Users,
  UserCheck,
  UserX,
  MoreHorizontal,
  X,
  Save,
  CheckCircle,
  XCircle,
  Clock,
  Mail,
  Phone,
  MapPin,
  Calendar,
} from "lucide-react";
import { authService } from "../../../services/authService";
import UserModal from "./UserModalUpdateAdd";
import AssignProjectModal from "./AssignProjectModal";

const UserManagementPage = () => {
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  // const [showEditModal, setShowEditModal] = useState(false);
  const [showAssignTaskModal, setShowAssignTaskModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const [newUser, setNewUser] = useState({
    user_first_name: "",
    user_email: "",
    user_staff_id: "",
    user_role_id: "",
    user_password: "",
    user_password_com: "",
  });

  // Sample users data
  const [users, setUsers] = useState([]);

  const fetchAllUsers = async () => {
    try {
      const data = await authService.getAllUsersList();
      setUsers(data.users);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchAllUsers();
  }, []);

  // Statistics calculations
  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.user_status === 1).length;
  const inactiveUsers = users.filter((user) => user.user_status === 0).length;
  const pendingUsers = users.filter((user) => user.user_status === 2).length;

  const [showUserModal, setShowUserModal] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const handleAddClick = () => {
    setEditUser(null);
    setShowUserModal(true);
  };

  const handleEditClick = (user) => {
    setEditUser(user);
    setShowUserModal(true);
  };

  const handleSaved = () => {
    fetchAllUsers();
  };

  // const handleAddUser = () => {
  //   if (newUser.user_first_name && newUser.email && newUser.mobile && (newUser.user_password === newUser.user_password_com) ) {
  //     const user = {
  //       user_first_name: newUser.user_first_name,
  //       user_email: newUser.user_email,
  //       user_staff_id: newUser.user_staff_id,
  //       user_role_id: newUser.user_role_id,
  //       user_password: newUser.user_password,
  //     };
  //     setUsers([...users, user]);
  //     setNewUser({
  //       user_first_name: '',
  //       user_email: '',
  //       user_staff_id: '',
  //       user_role_id: '',
  //       user_password: ''
  //     });
  //     setShowAddUserModal(false);
  //   }
  // };

  // const handleEditUser = (userId) => {
  //   console.log("Editing user IDD:", userId);
  // };

  // const handleStatusChange = (userId, newStatus) => {
  //   console.log(`Changing status of user ID ${userId} to ${newStatus}`);

  //   setUsers(
  //     users.map((user) =>
  //       user.user_id === userId ? { ...user, user_status: newStatus } : user
  //     )
  //   );
  // };

  const handleAssignTasks = (userId) => {
    console.log("Assigning tasks to user ID:", userId);

    // if (selectedUser && selectedTasks.length > 0) {
    //   setUsers(users.map(user =>
    //     user.user_id === selectedUser.user_id
    //       ? { ...user, tasksAssigned: user.project_count + selectedTasks.length }
    //       : user
    //   ));
    //   setSelectedTasks([]);
    //   setShowAssignTaskModal(false);
    //   setSelectedUser(null);
    // }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 1:
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case 0:
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case 2:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 1:
        return <CheckCircle className="w-4 h-4" />;
      case 0:
        return <XCircle className="w-4 h-4" />;
      case 2:
        return <Clock className="w-4 h-4" />;
      default:
        return <Users className="w-4 h-4" />;
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.user_first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.user_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.emp_phone_number.includes(searchTerm)
    // user.user_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-3 sm:p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            User Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage users, assign tasks, and track user activities
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Users
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  {totalUsers}
                </p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-300" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Active Users
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400">
                  {activeUsers}
                </p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
                <UserCheck className="w-6 h-6 text-green-600 dark:text-green-300" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Inactive Users
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-red-600 dark:text-red-400">
                  {inactiveUsers}
                </p>
              </div>
              <div className="p-3 bg-red-100 dark:bg-red-900 rounded-full">
                <UserX className="w-6 h-6 text-red-600 dark:text-red-300" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Pending Users
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                  {pendingUsers}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-full">
                <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-300" />
              </div>
            </div>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <button
            // onClick={() => setShowAddUserModal(true)}
            onClick={handleAddClick}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors text-sm sm:text-base"
          >
            <Plus className="w-4 h-4" />
            Add New User
          </button>

          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            />
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Contact Info
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">
                    Department
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden sm:table-cell">
                    Projects
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.user_id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
                            <span className="text-sm font-medium text-white">
                              {user.user_first_name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {user.user_first_name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            ID: {user.user_id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center text-sm text-gray-900 dark:text-white">
                          <Mail className="w-3 h-3 mr-1 text-gray-400" />
                          <span className="truncate max-w-[150px] sm:max-w-none">
                            {user.user_email}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                          <Phone className="w-3 h-3 mr-1" />
                          {user.emp_phone_number}
                        </div>
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                          <MapPin className="w-3 h-3 mr-1" />
                          <span className="truncate max-w-[150px] sm:max-w-none">
                            {user.emp_address}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap hidden md:table-cell">
                      <div className="text-sm text-gray-900 dark:text-white">
                        {user.emp_job_title}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {user.emp_department}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          user.status
                        )}`}
                      >
                        {getStatusIcon(user.emp_status)}
                        {user.emp_status === 1 ? "Active" : "Inactive"}
                      </span>
                      {/* .charAt(0).toUpperCase()  + user.emp_status.slice(1)*/}
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 hidden sm:table-cell">
                      <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full text-xs">
                        {user.project_count} projects
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            // handleEditUser(user.user_id);
                            handleEditClick(user);
                            setSelectedUser({ ...user });
                            // setShowEditModal(true);
                          }}
                          className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 p-1"
                          title="Edit User"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        {/* <select
                          value={user.user_status || 0}
                          onChange={(e) =>
                            handleStatusChange(user.user_id, e.target.value)
                          }
                          className="text-xs border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                          <option value={1}>Active</option>
                          <option value={0}>Inactive</option>
                          <option value={2}>Pending</option>
                        </select> */}
                        <button
                          onClick={() => {
                            // handleAssignTasks(user.user_id);
                            setSelectedUser(user);
                    setShowAssignTaskModal(true);
                          }}
                          className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 px-2 py-1 text-xs bg-green-100 dark:bg-green-900 rounded"
                          title="Assign Tasks"
                        >
                          Assign
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>


{/* ✅ Modal */}
      <AssignProjectModal
        isOpen={showAssignTaskModal}
        onClose={() => setShowAssignTaskModal(false)}
        user={selectedUser}
      />


        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No users found matching your search.
            </p>
          </div>
        )}

        {/* Add User Modal */}
        {showAddUserModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Add New User
                  </h2>
                  <button
                    onClick={() => setShowAddUserModal(false)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        value={newUser.user_first_name}
                        onChange={(e) =>
                          setNewUser({
                            ...newUser,
                            user_first_name: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Dhanushka"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Company Email Address *
                      </label>
                      <input
                        type="email"
                        value={newUser.user_email}
                        onChange={(e) =>
                          setNewUser({ ...newUser, user_email: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="dhanushka@tritcal.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Select Employee *
                      </label>
                      <input
                        type="tel"
                        value={newUser.mobile}
                        onChange={(e) =>
                          setNewUser({ ...newUser, mobile: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="id:'8' ,name:'Eranga'"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Select User Role
                      </label>
                      <input
                        type="text"
                        value={newUser.role}
                        onChange={(e) =>
                          setNewUser({ ...newUser, role: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Manager, Developer, HR."
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Password *
                      </label>
                      <input
                        type="password"
                        value={newUser.user_password}
                        onChange={(e) =>
                          setNewUser({
                            ...newUser,
                            user_password: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="***********"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Conform Password *
                      </label>
                      <input
                        type="password"
                        value={newUser.user_password_com}
                        onChange={(e) =>
                          setNewUser({
                            ...newUser,
                            user_password_com: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder=""
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      onClick={handleAddUser}
                      disabled={
                        !newUser.name || !newUser.email || !newUser.mobile
                      }
                      className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                      Add User
                    </button>
                    <button
                      onClick={() => setShowAddUserModal(false)}
                      className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <UserModal
          isOpen={showUserModal}
          onClose={() => setShowUserModal(false)}
          onSaved={handleSaved}
          editUser={editUser}
        />
      </div>
    </div>
  );
};

export default UserManagementPage;
