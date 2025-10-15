import api from "./api";

export const projectService = {
  //Get customer projects
  customerProjects: async (userId) => {
    try {
      const response = await api.get(`/project/customer/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch customer projects"
      );
    }
  },
  // Get single customer projects
  singleCustomerProjects: async (userId) => {
    try {
      const response = await api.get(`/project/single-customer-page/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch customer projects"
      );
    }
  },

  //Get all projects
  getAllProjects: async () => {
    try {
      const response = await api.get(`/project/all`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch all projects"
      );
    }
  },

  //create project by customer
  createProjectCustomer: async (projectData) => {
    try {
      const response = await api.post("/project/create-customer", projectData);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to create project"
      );
    }
  },

  //Get project by ID
  getProjectCurrentCustomerHave: async (customerId) => {
    try {
      const response = await api.get(`/project/current-ongoing/${customerId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch project by ID"
      );
    }
  },

  //Get single project data by ID
  getSingleProjectData: async (projectId) => {
    try {
      const response = await api.get(
        `/project/single-project-get-by/${projectId}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch project by ID"
      );
    }
  },

  //Get project details for update
  updateProjectDetails: async (projectData) => {
    console.log('Updating project with data:', projectData);
    try {
      const response = await api.put(
        "/project/project-details-update",
        projectData
      );
      return response.data; 
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to update project"
      );
    }
  },
  // Add to projectService
  getCategories: async () => {
    const response = await api.get("/project/categories");
    return response.data;
  },

  getStatuses: async () => {
    const response = await api.get("/project/status");
    return response.data;
  },

  getDevelopers: async () => {
    const response = await api.get("/employee/developers");
    return response.data;
  },

  //Get single project data by ID for admin page
  getSingleProjectDataAdminPage: async (projectId) => {
    try {
      const response = await api.get(
        `/project/single-project-get-by-admin/${projectId}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch project by ID"
      );
    }
  },

  //Get project list details
  ProjectListGet: async (userId) => {
    try {
      const response = await api.get(`/project/project-data/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch project details"
      );
    }
  },

  //Get pending project list details
  getPendingProjects: async () => {
    try {
      const response = await api.get(`/project/pending-projects`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch pending project details"
      );
    }
  },
  createNewProject: async (data) => {
    try {
      const response = await api.post("/project/create-admin", data);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to create project"
      );
    }
  },
  getAllOnGoingPendingProjectsList: async () => {
    try {
      const response = await api.get(`/project/ongoing-pending-projects`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch ongoing and pending project details"
      );
    }
  },

};
