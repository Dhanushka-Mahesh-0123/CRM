import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { authService } from "../../../services/authService";

const AccountDetails = (user) => {
  const { userId } = user;
  const [accountDetails, setAccountDetails] = useState({});

  const fetchAccountDetails = async () => {
    try {
      const data = await authService.employeeAccountDetails(userId);
      setAccountDetails(data.user);
    } catch (error) {
      console.error("Error fetching account details:", error);
    }
  };

  useEffect(() => {
    fetchAccountDetails();
  }, [userId]);

  const openEditModal = async () => {
    const result = await Swal.fire({
      title: "Edit Account Information",
      html: `
        <div class="flex flex-col gap-4 text-left px-2 sm:px-0 max-h-[60vh] overflow-y-auto">
          
          <!-- Contact Information -->
          <div class="pt-3">
            <h3 class="text-sm font-semibold text-gray-700 mb-3">Contact Information</h3>
            
            <div class="space-y-3">
              <div class="form-group">
                <label for="companyEmail" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Company Email Address
                </label>
                <input 
                  id="companyEmail" 
                  type="email" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter company email"
                  value="${accountDetails.user_email || ""}" 
                />
              </div>

              <div class="form-group">
                <label for="personalEmail" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Personal Email Address
                </label>
                <input 
                  id="personalEmail" 
                  type="email" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter personal email"
                  value="${accountDetails.emp_personal_email || ""}" 
                />
              </div>

              <div class="form-group">
                <label for="phoneNumber" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Phone Number
                </label>
                <input 
                  id="phoneNumber" 
                  type="tel" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter phone number"
                  value="${accountDetails.emp_phone_number || ""}" 
                />
              </div>
            </div>
          </div>

          <!-- Password Section -->
          <div class="border-t pt-3 mt-2">
            <h3 class="text-sm font-semibold text-gray-700 mb-3">Change Password (Optional)</h3>
            
            <div class="space-y-3">
              <div class="form-group">
                <label for="currentPassword" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Current Password
                </label>
                <input 
                  id="currentPassword" 
                  type="password" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter current password"
                />
              </div>

              <div class="form-group">
                <label for="newPassword" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  New Password
                </label>
                <input 
                  id="newPassword" 
                  type="password" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter new password"
                />
              </div>

              <div class="form-group">
                <label for="confirmPassword" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Confirm New Password
                </label>
                <input 
                  id="confirmPassword" 
                  type="password" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Confirm new password"
                />
              </div>
            </div>
          </div>

        </div>
      `,
      width: window.innerWidth < 640 ? "95%" : "650px",
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Update Account",
      cancelButtonText: "Cancel",
      allowOutsideClick: true,
      allowEscapeKey: true,
      customClass: {
        popup: "rounded-xl shadow-lg !p-4 sm:!p-6",
        title: "!text-lg sm:!text-xl !mb-4",
        htmlContainer: "!m-0 !overflow-visible",
        actions: "!mt-4 sm:!mt-6 flex-col sm:flex-row gap-2 sm:gap-3",
        confirmButton:
          "!w-full sm:!w-auto bg-blue-600 hover:bg-blue-700 text-white !py-2.5 sm:!py-2 !px-6 !text-sm sm:!text-base !m-0",
        cancelButton:
          "!w-full sm:!w-auto bg-gray-400 hover:bg-gray-500 text-white !py-2.5 sm:!py-2 !px-6 !text-sm sm:!text-base !m-0",
      },
      buttonsStyling: false,
      preConfirm: () => {
        const companyEmail = document.getElementById("companyEmail").value.trim();
        const personalEmail = document.getElementById("personalEmail").value.trim();
        const phoneNumber = document.getElementById("phoneNumber").value.trim();
        const currentPassword = document.getElementById("currentPassword").value.trim();
        const newPassword = document.getElementById("newPassword").value.trim();
        const confirmPassword = document.getElementById("confirmPassword").value.trim();

        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Validation
        if (!companyEmail) {
          Swal.showValidationMessage("⚠️ Please enter company email!");
          return false;
        }

        if (!emailRegex.test(companyEmail)) {
          Swal.showValidationMessage("⚠️ Please enter a valid company email!");
          return false;
        }

        if (personalEmail && !emailRegex.test(personalEmail)) {
          Swal.showValidationMessage("⚠️ Please enter a valid personal email!");
          return false;
        }

        if (!phoneNumber) {
          Swal.showValidationMessage("⚠️ Please enter phone number!");
          return false;
        }

        // Password validation (only if user wants to change password)
        if (currentPassword || newPassword || confirmPassword) {
          if (!currentPassword) {
            Swal.showValidationMessage("⚠️ Please enter current password!");
            return false;
          }

          if (!newPassword) {
            Swal.showValidationMessage("⚠️ Please enter new password!");
            return false;
          }

          if (newPassword.length < 6) {
            Swal.showValidationMessage("⚠️ New password must be at least 6 characters!");
            return false;
          }

          if (newPassword !== confirmPassword) {
            Swal.showValidationMessage("⚠️ Passwords do not match!");
            return false;
          }
        }

        // Return updated data
        const updateData = {
          user_id: userId,
          user_email: companyEmail,
          emp_personal_email: personalEmail,
          emp_phone_number: phoneNumber,
        };

        // Include password fields only if user wants to change password
        if (currentPassword && newPassword) {
          updateData.current_password = currentPassword;
          updateData.new_password = newPassword;
        }

        return updateData;
      },
    });

    if (result.isConfirmed) {
      try {
        // Call API to update account details
        const data = await authService.updateEmployeeAccount(result.value);

        // Show success notification
        await Swal.fire({
          title: "Account Updated!",
          html: `
            <div class="flex flex-col items-center text-center space-y-2 sm:space-y-3 px-2">
              <h2 class="text-base sm:text-lg font-semibold text-gray-800">
                Your account has been successfully updated!
              </h2>
              <p class="text-xs sm:text-sm text-gray-400">Your changes have been saved ✨</p>
            </div>
          `,
          width: window.innerWidth < 640 ? "90%" : "500px",
          showConfirmButton: true,
          confirmButtonText: "Great!",
          customClass: {
            popup: "rounded-xl shadow-lg !p-4 sm:!p-6",
            confirmButton:
              "bg-blue-600 hover:bg-blue-700 text-white font-semibold !py-2.5 sm:!py-2 !px-8 sm:!px-6 rounded-lg !text-sm sm:!text-base",
          },
          buttonsStyling: false,
          icon: "success",
        });

        // Refresh account details
        fetchAccountDetails();
      } catch (err) {
        Swal.fire({
          title: "Update Failed",
          text:
            err.response?.data?.message ||
            err.message ||
            "Failed to update account. Please try again.",
          icon: "error",
          width: window.innerWidth < 640 ? "90%" : "500px",
          customClass: {
            popup: "!p-4 sm:!p-6",
          },
        });
      }
    }
  };

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
              Account Information
            </h4>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  User Role
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {accountDetails.role_name?.trim() || "null"}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Company Email address
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {accountDetails.user_email}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Personal Email address
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {accountDetails.emp_personal_email}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Phone Number
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  {accountDetails.emp_phone_number}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Password
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                  **********
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={openEditModal}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
          >
            <svg
              className="fill-current"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
                fill=""
              />
            </svg>
            Edit
          </button>
        </div>
      </div>
    </>
  );
};

export default AccountDetails;