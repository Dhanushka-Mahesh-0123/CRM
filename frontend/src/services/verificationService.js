import api from "./api";

export const VerificationService = {
  userForgetPassword: async (email, type) => {
    try {
      const response = await api.post("/verification/user-forget-password", {
        email,
        type,
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch customer projects"
      );
    }
  },

  sendOTP: async (email, type, otp) => {
    try {
      const response = await api.post("/verification/otp-send-forget-password", {
        email,
        type,
        otp
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.message || "Failed to send OTP"
      );
    }
  }
};
