import api from "./api";

export const customerService = {

updateCustomerMainDetails: async (customerId, updateData, isFormData = false) => {
  try {
    const response = await api.put(
      `/customer/main-details-with-img/${customerId}`,
      updateData,
      {
        headers: isFormData
          ? { 'Content-Type': 'multipart/form-data' } // for FormData
          : { 'Content-Type': 'application/json' }    // for normal JSON
      }
    );
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to update customer details"
    );
  }
},

getCustomerDashboardProjectDetails: async (customerId) => {
    try {
      const response = await api.get(`/project/all-customer-dashboard-projects/${customerId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch ongoing and pending project details"
      );
    }
  },

  createNewCustomer: async (customerData) => {
    try {
      const response = await api.post('/customer/new', customerData);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to create new customer account"
      );
    }
  },

  customerSidebarNavBarData: async (customerId) => {
    try {
      const response = await api.get(`/customer/nav-side-bars-data/${customerId}`);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch customer sidebar navigation data"
      );
    }
  },

};