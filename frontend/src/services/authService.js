import api from "./api";

export const authService = {
  // Employee login
  employeeLogin: async (email, password) => {
    try {
      const response = await api.post("/employee/login", {
        user_email: email,
        user_password: password,
      });
      return response.data;
      // data = await res.json();
    } catch (error) {
      throw new Error(error.response?.data?.message || "Login failed");
    }
  },
  //Get employee account details
  employeeAccountDetails: async (userId) => {
    try {
      const response = await api.get(`/employee/account-info/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch account details"
      );
    }
  },
  //Get employee company details
  employeeCompanyDetails: async (userId) => {
    try {
      const response = await api.get(`/employee/company-info/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch company details"
      );
    }
  },
  //Get employee personal details
  employeePersonalDetails: async (userId) => {
    try {
      const response = await api.get(`/employee/personal-info/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch personal details"
      );
    }
  },

  //Get employee  details
  getAllEmployeeList: async () => {
    try {
      const response = await api.get(`/employee/list`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch employee list"
      );
    }
  },

  //Get users details
  getAllUsersList: async () => {
    try {
      const response = await api.get(`/employee/user-list`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch user list"
      );
    }
  },

  //get all employee details for update
  getAllEmployeesDetailsForUpdate: async (employeeId) => {
    try {
      const response = await api.get(
        `/employee/details-for-update/${employeeId}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch employee details"
      );
    }
  },

  // Customer login
  customerLogin: async (username, password) => {
    try {
      const response = await api.post("/customer/login", {
        cus_username: username,
        cus_password: password,
      });
      return response.data;
      // data = await res.json();
    } catch (error) {
      throw new Error(error.response?.data?.message || "Login failed");
    }
  },
  //Get customer account details
  accountDetails: async (userId) => {
    try {
      const response = await api.get(`/customer/account-info/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch account details"
      );
    }
  },
  //Get customer company details
  companyDetails: async (userId) => {
    try {
      const response = await api.get(`/customer/company-info/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch company details"
      );
    }
  },
  //Get customer personal details
  personalDetails: async (userId) => {
    try {
      const response = await api.get(`/customer/personal-info/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch personal details"
      );
    }
  },
  //Get all customers details
  getAllCustomers: async () => {
    try {
      const response = await api.get(`/customer/all-info`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch customer list"
      );
    }
  },
  updateCustomerProfile: async (profileData) => {
    try {
      const response = await api.put("/customer/update-profile", profileData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || "Profile update failed");
    }
  },
  // Update customer profile get all details
  getAllCustomersDetailsForUpdate: async (customerId) => {
    try {
      const response = await api.get(
        `/customer/all-personal-info/${customerId}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch customer list"
      );
    }
  },

  updateCustomerAccount: async (customerId, updateData) => {
    try {
      const response = await api.put(
        `/customer/account-details/${customerId}`,
        updateData
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch customer list"
      );
    }
  },

  updateCustomerDetails: async (customerId, updateData) => {
    try {
      const response = await api.put(
        `/customer/personal-details/${customerId}`,
        updateData
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch customer list"
      );
    }
  },

  //other Functions can be added here
  otherCustomerService: async () => {
    //localhost:3000/api/customer/new
    //localhost:3000/api/customer/account-details/1
    //localhost:3000/api/customer/otp
  },

  //Get user details
  EmployeeDataGet: async (userId) => {
    try {
      const response = await api.get(`/employee/employee-data/${userId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch user details"
      );
    }
  },

  //Get user roles
  GetUserRoles: async (userId) => {
    try {
      const response = await api.get(`/employee/roles`);
      return response.data; 
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch user role"
      );
    }
  },

  //Get user details
  GetWithoutLogEmployeeList: async (userId) => {
    try {
      const response = await api.get(`/employee/without-users`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch employee list"
      );
    }
  },

  //Get user roles
  getEmployeeAAllDataAdminUsage: async (userId) => {
    try {
      const response = await api.get(`/employee/admin-page-emp-data/${userId}`);
     

      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch admin page employee data"
      );
    }
  },

  updateEmployeeAdminPage: async (employeeId, updateData) => {
    try {
      const response = await api.put(
        `employee/admin-page-emp-data-update/${employeeId}`,
        updateData
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch customer list"
      );
    }
  },

  //Get all customers details
  getEmployeeListForAssignTask: async () => {
    try {
      const response = await api.get(`/employee/admin-page-emp-list-task-assigned`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch employee list"
      );
    }
  },
};
