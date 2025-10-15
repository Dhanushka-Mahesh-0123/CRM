import api from "./api";

export const taskService = {
  //Get all tasks
  getAllTasks: async () => {
    try {
      const response = await api.get(`/task/all`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch all tasks"
      );
    }
  },

  //Get all tasks By customer ID
  getAllTasksByCustomerId: async (customerId) => {
    try {
      const response = await api.get(`/task/customer-all/${customerId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch all customer tasks"
      );
    }
  },

  //create task by customer
  createTaskByCustomer: async (taskData) => {
    try {
      const response = await api.post('/task/create-customer', taskData);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to create task"
      );
    }
  },

  //Get all tasks By project ID
  getAllTasksByProjectId: async (projectId) => {
    try {
      const response = await api.get(`/task/get-all-task-single/${projectId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch all project tasks"
      );
    }
  },

  //Get all tasks By project ID in admin page
  getAllTasksByProjectIdAdmin: async (projectId) => {
    try {
      const response = await api.get(`/task/get-all-task-single-admin/${projectId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch all project tasks"
      );
    }
  },

  //Get task details
  TaskListGet: async (userId) => {
    try {
      const response = await api.get(`/task/tasks-data/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch task details"
      );
    }
  },

  //Get task details
  TasksListGetEmployee: async (emp_id) => {
    try {
      const response = await api.get(`/task/tasks-employee/${emp_id}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch task details"
      );
    }
  },

  getEmployeesDetailsWithProjects: async () => {
    try {
      const response = await api.get(`/task/get-employee-projects`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch employees and projects"
      );
    }
  },

  assignEmployeeToProject: async (data) => {
    try {
      const response = await api.post(`/task/assign-employee`, data);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to assign task"
      );
    }
  },

  createNewTaskWithAssignAdmin: async (taskData) => {
    try {
      const response = await api.post('/task/create-task-assign-admin', taskData);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to create task"
      );
    }
  },

  updateTaskReadAdmin: async (taskId) => {
    try {
      const response = await api.put(`/task/update-task-read-admin/${taskId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to update task read status"
      );
    }
  },

  updateTaskStatusWithMessage: async (taskId, data) => {
    try {
      const response = await api.put(`/task/update-status-message/${taskId}`, data);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to update task status"
      );
    }
  },


};
