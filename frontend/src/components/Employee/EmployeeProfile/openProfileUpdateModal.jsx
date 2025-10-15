import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { authService } from "../../../services/authService";

// Pass employee data to pre-fill the form
export const openEmployeeProfileUpdateModal = async (userId) => {
  try {
    const data = await authService.getAllEmployeesDetailsForUpdate(userId);
    const employeeData = data.employees;
    
    // Show SweetAlert modal with pre-filled data
    return Swal.fire({
      title: "Update Employee Profile",
      html: `
        <div class="flex flex-col gap-3 sm:gap-4 text-left px-2 sm:px-0 max-h-[60vh] overflow-y-auto">
          
          <!-- Personal Information -->
          <div class="pt-3 mt-2">
            <h3 class="text-sm font-semibold text-gray-700 mb-3">Personal Information</h3>
            
            <div class="space-y-3">
              <!-- Profile Image -->
              <div class="form-group">
                <label for="empImgUrl" class="block font-semibold text-sm text-gray-700 mb-1.5">Profile Image URL</label>
                <input id="empImgUrl" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter image URL"
                  value="${employeeData.emp_img_url || ""}" />
              </div>

              <div class="form-group">
                <label for="empFullName" class="block font-semibold text-sm text-gray-700 mb-1.5">Full Name</label>
                <input id="empFullName" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter full name"
                  value="${employeeData.emp_fullname || ""}" />
              </div>

              <div class="form-group">
                <label for="userFirstName" class="block font-semibold text-sm text-gray-700 mb-1.5">First Name</label>
                <input id="userFirstName" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter first name"
                  value="${employeeData.user_first_name || ""}" />
              </div>

              <div class="form-group">
                <label for="empNic" class="block font-semibold text-sm text-gray-700 mb-1.5">NIC Number</label>
                <input id="empNic" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter NIC number"
                  value="${employeeData.emp_nic || ""}" />
              </div>

              <div class="form-group">
                <label for="empDateOfBirth" class="block font-semibold text-sm text-gray-700 mb-1.5">Date of Birth</label>
                <input id="empDateOfBirth" type="date" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  value="${employeeData.emp_date_of_birth || ""}" />
              </div>

              <div class="form-group">
                <label for="empGender" class="block font-semibold text-sm text-gray-700 mb-1.5">Gender</label>
                <select id="empGender" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
                  <option value="">Select gender</option>
                  <option value="Male" ${employeeData.emp_gender === 'Male' ? 'selected' : ''}>Male</option>
                  <option value="Female" ${employeeData.emp_gender === 'Female' ? 'selected' : ''}>Female</option>
                  <option value="Other" ${employeeData.emp_gender === 'Other' ? 'selected' : ''}>Other</option>
                </select>
              </div>

              <div class="form-group">
                <label for="empAddress" class="block font-semibold text-sm text-gray-700 mb-1.5">Address</label>
                <textarea id="empAddress" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-20 resize-none" 
                  placeholder="Enter address">${employeeData.emp_address || ""}</textarea>
              </div>

              <div class="form-group">
                <label for="empCity" class="block font-semibold text-sm text-gray-700 mb-1.5">City</label>
                <input id="empCity" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter city"
                  value="${employeeData.emp_city || ""}" />
              </div>
            </div>
          </div>

          <!-- Contact Information -->
          <div class="border-t pt-3 mt-2">
            <h3 class="text-sm font-semibold text-gray-700 mb-3">Contact Information</h3>
            
            <div class="space-y-3">
              <div class="form-group">
                <label for="userEmail" class="block font-semibold text-sm text-gray-700 mb-1.5">Personal Email</label>
                <input id="userEmail" type="email" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter personal email"
                  value="${employeeData.user_email || ""}" />
              </div>

              <div class="form-group">
                <label for="empCompanyEmail" class="block font-semibold text-sm text-gray-700 mb-1.5">Company Email</label>
                <input id="empCompanyEmail" type="email" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter company email"
                  value="${employeeData.emp_company_email || ""}" />
              </div>
            </div>
          </div>

        </div>
      `,
      width: window.innerWidth < 640 ? "95%" : "650px",
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Update Profile",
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
        const imgUrl = document.getElementById("empImgUrl").value.trim();
        const fullName = document.getElementById("empFullName").value.trim();
        const firstName = document.getElementById("userFirstName").value.trim();
        const nic = document.getElementById("empNic").value.trim();
        const dateOfBirth = document.getElementById("empDateOfBirth").value.trim();
        const gender = document.getElementById("empGender").value.trim();
        const address = document.getElementById("empAddress").value.trim();
        const city = document.getElementById("empCity").value.trim();
        const email = document.getElementById("userEmail").value.trim();
        const companyEmail = document.getElementById("empCompanyEmail").value.trim();

        // Validation
        if (!fullName) {
          Swal.showValidationMessage("⚠️ Please enter full name!");
          return false;
        }

        if (!firstName) {
          Swal.showValidationMessage("⚠️ Please enter first name!");
          return false;
        }

        if (!nic) {
          Swal.showValidationMessage("⚠️ Please enter NIC number!");
          return false;
        }

        if (!email) {
          Swal.showValidationMessage("⚠️ Please enter personal email!");
          return false;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          Swal.showValidationMessage("⚠️ Please enter a valid email address!");
          return false;
        }

        if (companyEmail && !emailRegex.test(companyEmail)) {
          Swal.showValidationMessage("⚠️ Please enter a valid company email address!");
          return false;
        }

        // Return updated data
        return {
          emp_id: userId,
          emp_img_url: imgUrl,
          emp_fullname: fullName,
          user_first_name: firstName,
          emp_nic: nic,
          emp_date_of_birth: dateOfBirth,
          emp_gender: gender,
          emp_address: address,
          emp_city: city,
          user_email: email,
          emp_company_email: companyEmail,
        };
      },
    }).then(async (res) => {
      if (res.isConfirmed) {
        try {
          // Call API to update profile
        //   const data = await authService.updateEmployeeProfile(res.value);

          // Show success notification
          await Swal.fire({
            title: "Profile Updated!",
            html: `
              <div class="flex flex-col items-center text-center space-y-2 sm:space-y-3 px-2">
                <h2 class="text-base sm:text-lg font-semibold text-gray-800">
                  Employee profile has been successfully updated!
                </h2>
                <p class="text-sm sm:text-base text-gray-600">
                  Welcome back, <span class="font-semibold text-blue-600">${res.value.emp_fullname}</span>
                </p>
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

          return data; // return API response
        } catch (err) {
          Swal.fire({
            title: "Update Failed",
            text:
              err.response?.data?.message ||
              err.message ||
              "Failed to update employee profile. Please try again.",
            icon: "error",
            width: window.innerWidth < 640 ? "90%" : "500px",
            customClass: {
              popup: "!p-4 sm:!p-6",
            },
          });
          return null;
        }
      }
    });
  } catch (error) {
    console.error("Error opening employee profile modal:", error);
    Swal.fire({
      title: "Error",
      text: "Failed to open employee profile update form. Please try again.",
      icon: "error",
      width: window.innerWidth < 640 ? "90%" : "500px",
      customClass: {
        popup: "!p-4 sm:!p-6",
      },
    });
    return null;
  }
};