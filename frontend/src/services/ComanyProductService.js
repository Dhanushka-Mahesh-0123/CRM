import api from "./api";

export const ComanyProductService = {
  companyActiveProjectList: async () => {
    try {
      const response = await api.get("/product/all-active");
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch customer projects"
      );
    }
  },


};