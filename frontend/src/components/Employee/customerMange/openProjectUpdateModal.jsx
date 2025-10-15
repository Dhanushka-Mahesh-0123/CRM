import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { projectService } from "../../../services/projectService";

// Pass project data to pre-fill the form
export const openProjectUpdateModal = async (projectId) => {
  try {
    // Fetch all required data in parallel
    const [projectResponse, categoriesResponse, statusesResponse, developersResponse] = await Promise.all([
      projectService.getSingleProjectData(projectId),
      fetch('http://localhost:3000/api/project/categories').then(r => r.json()),
      fetch('http://localhost:3000/api/project/status').then(r => r.json()),
      fetch('http://localhost:3000/api/employee/developers').then(r => r.json())
    ]);

    const projectData = projectResponse.project;
    const categories = categoriesResponse.projectCategory || [];
    const statuses = statusesResponse.projectStatus || [];
    const developers = developersResponse.developers || [];
    
    // Format dates for input fields (convert from ISO to YYYY-MM-DD)
    const formatDateForInput = (isoDate) => {
      if (!isoDate) return '';
      return new Date(isoDate).toISOString().split('T')[0];
    };

    // Generate options for select dropdowns
    const developerOptions = developers
      .map(dev => `<option value="${dev.user_id}" ${projectData.pro_developer_id === dev.user_id ? 'selected' : ''}>${dev.user_first_name}</option>`)
      .join('');
    
    const statusOptions = statuses
      .map(status => `<option value="${status.pro_status_id}" ${projectData.pro_status_id === status.pro_status_id ? 'selected' : ''}>${status.status_name}</option>`)
      .join('');
    
    const categoryOptions = categories
      .map(cat => ` <option value="${cat.pro_category_id}" 
      ${projectData.pro_category_id === cat.pro_category_id ? 'selected' : ''}>
      ${cat.category_name}
    </option>`)
      .join('');
    
    // Show SweetAlert modal with pre-filled data
    return Swal.fire({
      title: "Update Project Details",
      html: `
        <div class="flex flex-col gap-3 sm:gap-4 text-left px-2 sm:px-0 max-h-[65vh] overflow-y-auto">
          
          <!-- Project Information -->
          <div class="pt-3 mt-2">
            <h3 class="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span class="w-1 h-4 bg-blue-600 rounded"></span>
              Project Information
            </h3>
            
            <div class="space-y-3">
              <!-- Project Image -->
              <div class="form-group">
                <label for="proImgUrl" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Project Image URL
                </label>
                <input id="proImgUrl" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" 
                  placeholder="https://example.com/image.jpg"
                  value="${projectData.pro_img_url || ""}" />
              </div>

              <!-- Project Title -->
              <div class="form-group">
                <label for="proTitle" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Project Title <span class="text-red-500">*</span>
                </label>
                <input id="proTitle" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" 
                  placeholder="Enter project title"
                  value="${projectData.pro_title || ""}" />
              </div>

              <!-- Project Description -->
              <div class="form-group">
                <label for="proDescription" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Description <span class="text-red-500">*</span>
                </label>
                <textarea id="proDescription" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-24 resize-none transition-all" 
                  placeholder="Describe the project...">${projectData.pro_description || ""}</textarea>
              </div>

              <!-- Category -->
              <div class="form-group">
                <label for="categoryName" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Category <span class="text-red-500">*</span>
                </label>
                <select id="categoryName" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all">
                  <option value="">Select category</option>
                  ${categoryOptions}
                </select>
              </div>

              <!-- Technologies -->
              <div class="form-group">
                <label for="proTechnologies" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Technologies
                </label>
                <input id="proTechnologies" type="text" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" 
                  placeholder="e.g., React, Node.js, MongoDB"
                  value="${projectData.pro_technologies || ""}" />
                <p class="text-xs text-gray-500 mt-1">Separate multiple technologies with commas</p>
              </div>

              <!-- Features -->
              <div class="form-group">
                <label for="proFeatures" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Key Features
                </label>
                <textarea id="proFeatures" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-20 resize-none transition-all" 
                  placeholder="List key features...">${projectData.pro_feactures || ""}</textarea>
              </div>
            </div>
          </div>

          <!-- Timeline & Status -->
          <div class="border-t pt-3 mt-2">
            <h3 class="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span class="w-1 h-4 bg-green-600 rounded"></span>
              Timeline & Status
            </h3>
            
            <div class="space-y-3">
              <!-- Start Date -->
              <div class="form-group">
                <label for="proStartDate" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Start Date <span class="text-red-500">*</span>
                </label>
                <input id="proStartDate" type="date" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" 
                  value="${formatDateForInput(projectData.pro_start_date)}" />
              </div>

              <!-- End Date -->
              <div class="form-group">
                <label for="proEndDate" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  End Date
                </label>
                <input id="proEndDate" type="date" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" 
                  value="${formatDateForInput(projectData.pro_end_date)}" />
              </div>

              <!-- Status -->
              <div class="form-group">
                <label for="proStatusId" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Project Status <span class="text-red-500">*</span>
                </label>
                <select id="proStatusId" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all">
                  <option value="">Select status</option>
                  ${statusOptions}
                </select>
              </div>
            </div>
          </div>

          <!-- Team Assignment -->
          <div class="border-t pt-3 mt-2">
            <h3 class="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <span class="w-1 h-4 bg-purple-600 rounded"></span>
              Team Assignment
            </h3>
            
            <div class="space-y-3">
              <!-- Developer -->
              <div class="form-group">
                <label for="proDeveloperId" class="block font-semibold text-sm text-gray-700 mb-1.5">
                  Assigned Developer <span class="text-red-500">*</span>
                </label>
                <select id="proDeveloperId" 
                  class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all">
                  <option value="">Select developer</option>
                  ${developerOptions}
                </select>
              </div>
            </div>
          </div>

        </div>
      `,
      width: window.innerWidth < 640 ? "95%" : "700px",
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "💾 Update Project",
      cancelButtonText: "Cancel",
      allowOutsideClick: true,
      allowEscapeKey: true,
      customClass: {
        popup: "rounded-xl shadow-2xl !p-4 sm:!p-6",
        title: "!text-lg sm:!text-xl !mb-4 !font-bold !text-gray-800",
        htmlContainer: "!m-0 !overflow-visible",
        actions: "!mt-5 sm:!mt-6 flex-col sm:flex-row gap-2 sm:gap-3",
        confirmButton:
          "!w-full sm:!w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold !py-2.5 sm:!py-2 !px-6 !text-sm sm:!text-base !m-0 rounded-lg shadow-md transition-all",
        cancelButton:
          "!w-full sm:!w-auto bg-gray-400 hover:bg-gray-500 text-white font-semibold !py-2.5 sm:!py-2 !px-6 !text-sm sm:!text-base !m-0 rounded-lg shadow-md transition-all",
      },
      buttonsStyling: false,
      preConfirm: () => {
        const imgUrl = document.getElementById("proImgUrl").value.trim();
        const title = document.getElementById("proTitle").value.trim();
        const description = document.getElementById("proDescription").value.trim();
        const startDate = document.getElementById("proStartDate").value.trim();
        const endDate = document.getElementById("proEndDate").value.trim();
        const developerId = document.getElementById("proDeveloperId").value;
        const statusId = document.getElementById("proStatusId").value;
        const categoryId = document.getElementById("categoryName").value;
        const technologies = document.getElementById("proTechnologies").value.trim();
        const features = document.getElementById("proFeatures").value.trim();

        // Validation
        if (!title) {
          Swal.showValidationMessage("⚠️ Please enter project title!");
          return false;
        }

        if (!description) {
          Swal.showValidationMessage("⚠️ Please enter project description!");
          return false;
        }

        if (!categoryId) {
          Swal.showValidationMessage("⚠️ Please select a category!");
          return false;
        }

        if (!startDate) {
          Swal.showValidationMessage("⚠️ Please select start date!");
          return false;
        }

        if (!statusId) {
          Swal.showValidationMessage("⚠️ Please select project status!");
          return false;
        }

        if (!developerId) {
          Swal.showValidationMessage("⚠️ Please select a developer!");
          return false;
        }

        // Date validation
        if (endDate && new Date(endDate) < new Date(startDate)) {
          Swal.showValidationMessage("⚠️ End date cannot be before start date!");
          return false;
        }

        // Return updated data matching your API structure
        return {
          project_id: projectId,
          pro_img_url: imgUrl,
          pro_title: title,
          pro_description: description,
          pro_technologies: technologies,
          pro_status_id: statusId,
          pro_category_id: categoryId,
          pro_developer_id: developerId,
          pro_start_date: startDate,
          pro_end_date: endDate,
          pro_features: features,
        };
      },
    }).then(async (res) => {
      if (res.isConfirmed) {
        try {
          // Show loading state
          Swal.fire({
            title: "Updating...",
            html: "Please wait while we update the project details",
            allowOutsideClick: false,
            allowEscapeKey: false,
            didOpen: () => {
              Swal.showLoading();
            },
          });

          // Call API to update project
          const data = await projectService.updateProjectDetails(res.value);

          // Show success notification
          await Swal.fire({
            title: "Project Updated! 🎉",
            html: `
              <div class="flex flex-col items-center text-center space-y-3 px-2">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h2 class="text-base sm:text-lg font-semibold text-gray-800">
                  Project details updated successfully!
                </h2>
                <p class="text-sm sm:text-base text-gray-600">
                  <span class="font-semibold text-blue-600">${res.value.pro_title}</span> has been updated
                </p>
                <p class="text-xs sm:text-sm text-gray-400">All changes have been saved ✨</p>
              </div>
            `,
            width: window.innerWidth < 640 ? "90%" : "500px",
            showConfirmButton: true,
            confirmButtonText: "Great!",
            customClass: {
              popup: "rounded-xl shadow-lg !p-4 sm:!p-6",
              confirmButton:
                "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold !py-2.5 sm:!py-2 !px-8 sm:!px-6 rounded-lg !text-sm sm:!text-base shadow-md",
            },
            buttonsStyling: false,
            timer: 3000,
            timerProgressBar: true,
          });

          return data; // return API response
        } catch (err) {
          Swal.fire({
            title: "Update Failed ❌",
            html: `
              <div class="text-center">
                <p class="text-sm sm:text-base text-gray-700 mb-2">
                  ${err.response?.data?.message || err.message || "Failed to update project details."}
                </p>
                <p class="text-xs sm:text-sm text-gray-500">Please try again or contact support if the issue persists.</p>
              </div>
            `,
            icon: "error",
            width: window.innerWidth < 640 ? "90%" : "500px",
            customClass: {
              popup: "rounded-xl !p-4 sm:!p-6",
              confirmButton:
                "bg-red-600 hover:bg-red-700 text-white font-semibold !py-2 !px-6 rounded-lg",
            },
            buttonsStyling: false,
          });
          return null;
        }
      }
    });
  } catch (error) {
    console.error("Error opening project update modal:", error);
    Swal.fire({
      title: "Error ⚠️",
      text: "Failed to open project update form. Please try again.",
      icon: "error",
      width: window.innerWidth < 640 ? "90%" : "500px",
      customClass: {
        popup: "rounded-xl !p-4 sm:!p-6",
        confirmButton:
          "bg-blue-600 hover:bg-blue-700 text-white font-semibold !py-2 !px-6 rounded-lg",
      },
      buttonsStyling: false,
    });
    return null;
  }
};