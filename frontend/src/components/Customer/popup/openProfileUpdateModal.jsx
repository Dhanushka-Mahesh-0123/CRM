import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { authService } from "../../../services/authService";

// Pass customer data to pre-fill the form
export const openProfileUpdateModal = async (userId) => {
  try {
    const data = await authService.getAllCustomersDetailsForUpdate(userId);
    const customerData = data.customers;
    
    // Show SweetAlert modal with pre-filled data
    return Swal.fire({
      title: "Update Profile",
      html: `
        <div class="flex flex-col gap-3 sm:gap-4 text-left px-2 sm:px-0 max-h-[60vh] overflow-y-auto">
          
          <!-- Personal Information -->
          <div class=" pt-3 mt-2">
            <h3 class="text-sm font-semibold text-gray-700 mb-3">Personal Information</h3>
            
            <div class="space-y-3">
              <div class="form-group">
                <label for="cusFirstName" class="block font-semibold text-sm text-gray-700 mb-1.5">Full Name</label>
                <input id="cusFirstName" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter full name"
                  value="${customerData.cus_first_name || ""}" />
              </div>


              <div class="form-group">
                <label for="lastName" class="block font-semibold text-sm text-gray-700 mb-1.5">Last Name</label>
                <input id="lastName" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter Last Name"
                  value="${customerData.cus_last_name || ""}" />
              </div>

              <!-- Profile Image -->
          <div class="form-group">
            <label for="cusImgUrl" class="block font-semibold text-sm text-gray-700 mb-1.5">Profile Image URL</label>
            <input id="cusImgUrl" type="text" 
              class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
              placeholder="Enter image URL"
              value="${customerData.cus_img_url || ""}" />
          </div>

          

              <div class="form-group">
                <label for="cusDesignation" class="block font-semibold text-sm text-gray-700 mb-1.5">Designation</label>
                <input id="cusDesignation" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter designation"
                  value="${customerData.cus_designation || ""}" />
              </div>

              

              <div class="form-group">
                <label for="cusNic" class="block font-semibold text-sm text-gray-700 mb-1.5">NIC Number</label>
                <input id="cusNic" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter NIC number"
                  value="${customerData.cus_nic || ""}" />
              </div>

              <div class="form-group">
                <label for="cusCity" class="block font-semibold text-sm text-gray-700 mb-1.5">City</label>
                <input id="cusCity" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter city"
                  value="${customerData.cus_company_city || ""}" />
              </div>
            </div>
          </div>

          <!-- Company Information -->
          <div class="border-t pt-3 mt-2">
            <h3 class="text-sm font-semibold text-gray-700 mb-3">Company Information</h3>
            
            <div class="space-y-3">
              <div class="form-group">
                <label for="cusCompanyName" class="block font-semibold text-sm text-gray-700 mb-1.5">Company Name</label>
                <input id="cusCompanyName" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter company name"
                  value="${customerData.cus_company_name || ""}" />
              </div>

              <div class="form-group">
                <label for="cusCompanyAddress" class="block font-semibold text-sm text-gray-700 mb-1.5">Company Address</label>
                <textarea id="cusCompanyAddress" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-20 resize-none" 
                  placeholder="Enter company address">${
                    customerData.cus_company_address || ""
                  }</textarea>
              </div>

              <div class="form-group">
                <label for="cusCompanyCity" class="block font-semibold text-sm text-gray-700 mb-1.5">Company City</label>
                <input id="cusCompanyCity" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter company city"
                  value="${customerData.cus_company_city || ""}" />
              </div>

              <div class="form-group">
                <label for="cusCompanyPhone" class="block font-semibold text-sm text-gray-700 mb-1.5">Company Phone</label>
                <input id="cusCompanyPhone" type="tel" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="Enter company phone number"
                  value="${customerData.cus_company_phone_number || ""}" />
              </div>
            </div>
          </div>

          <!-- Social Media -->
          <div class="border-t pt-3 mt-2">
            <h3 class="text-sm font-semibold text-gray-700 mb-3">Social Media</h3>
            
            <div class="space-y-3">
              <div class="form-group">
                <label for="cusFacebookUrl" class="block font-semibold text-sm text-gray-700 mb-1.5">Facebook URL</label>
                <input id="cusFacebookUrl" type="url" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="https://facebook.com/..."
                  value="${customerData.cus_facebook_url || ""}" />
              </div>

              <div class="form-group">
                <label for="cusLinkedinUrl" class="block font-semibold text-sm text-gray-700 mb-1.5">LinkedIn URL</label>
                <input id="cusLinkedinUrl" type="url" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                  placeholder="https://linkedin.com/in/..."
                  value="${customerData.cus_linkedin_url || ""}" />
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
        const imgUrl = document.getElementById("cusImgUrl").value.trim();
        const firstName = document.getElementById("cusFirstName").value.trim();
        const designation = document
          .getElementById("cusDesignation")
          .value.trim();
        const nic = document.getElementById("cusNic").value.trim();
        const city = document.getElementById("cusCity").value.trim();
        const companyName = document
          .getElementById("cusCompanyName")
          .value.trim();
        const companyAddress = document
          .getElementById("cusCompanyAddress")
          .value.trim();
          const cus_last_name = document
          .getElementById("lastName")
          .value.trim();
        const companyPhone = document
          .getElementById("cusCompanyPhone")
          .value.trim();
        const facebookUrl = document
          .getElementById("cusFacebookUrl")
          .value.trim();
        const linkedinUrl = document
          .getElementById("cusLinkedinUrl")
          .value.trim();

        // Validation
        if (!firstName) {
          Swal.showValidationMessage("⚠️ Please enter your full name!");
          return false;
        }

        if (!nic) {
          Swal.showValidationMessage("⚠️ Please enter your NIC number!");
          return false;
        }

        // Return updated data
        return {
          cus_id: userId,
          cus_img_url: imgUrl,
          cus_first_name: firstName,

cus_last_name: cus_last_name,

          cus_designation: designation,
          cus_company_city: city,
          cus_facebook_url: facebookUrl,
          cus_linkedin_url: linkedinUrl,
          cus_nic: nic,
          cus_company_name: companyName,
          cus_company_address: companyAddress,
          cus_company_phone_number: companyPhone,
        };
      },
    }).then(async (res) => {
      if (res.isConfirmed) {
        try {
          // Call API to update profile
            const data = await authService.updateCustomerProfile(res.value);

          // Show success notification
          await Swal.fire({
            title: "Profile Updated!",
            html: `
              <div class="flex flex-col items-center text-center space-y-2 sm:space-y-3 px-2">
                <h2 class="text-base sm:text-lg font-semibold text-gray-800">
                  Your profile has been successfully updated!
                </h2>
                <p class="text-sm sm:text-base text-gray-600">
                  Welcome back, <span class="font-semibold text-blue-600">${res.value.cus_first_name}</span>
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
              "Failed to update profile. Please try again.",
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
    console.error("Error opening profile modal:", error);
    Swal.fire({
      title: "Error",
      text: "Failed to open profile update form. Please try again.",
      icon: "error",
      width: window.innerWidth < 640 ? "90%" : "500px",
      customClass: {
        popup: "!p-4 sm:!p-6",
      },
    });
    return null;
  }
};
