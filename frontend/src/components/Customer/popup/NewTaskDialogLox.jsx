import Swal from "sweetalert2";
import { taskService } from "../../../services/taskService";
import { projectService } from "../../../services/projectService";

// Pass customerId to fetch projects
export const openTaskModal = async (customerId) => {
  try {
    // Fetch projects first
    const projectData = await projectService.getProjectCurrentCustomerHave(
      customerId
    );
    const projects = projectData.projects || [];

    // Build options HTML for the dropdown
    const projectOptions = projects
      .map(
        (project) =>
          `<option value="${project.project_id}">${project.pro_title}</option>`
      )
      .join("");

    // Show SweetAlert modal
    return Swal.fire({
      title: "Create New Task",
      html: `
        <div class="flex flex-col gap-3 sm:gap-4 text-left px-2 sm:px-0">
          <div class="form-group">
            <label for="taskName" class="block font-semibold text-sm text-gray-700 mb-1.5">Task Name</label>
            <input id="taskName" type="text" 
              class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
              placeholder="Enter task name" />
          </div>

          <div class="form-group">
            <label for="taskPriority" class="block font-semibold text-sm text-gray-700 mb-1.5">Priority Level</label>
            <select id="taskPriority" 
              
              class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none bg-white bg-no-repeat bg-right pr-10" 
              style="background-image: url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e'); background-size: 20px; background-position: right 10px center;">
              <option value="" disabled selected>Select priority level</option>
              <option value="1">Low</option>
              <option value="2">Medium</option>
              <option value="3">High</option>
            </select>
          </div>

          <div class="form-group">
            <label for="taskProjectId" class="block font-semibold text-sm text-gray-700 mb-1.5">Project Name</label>
            <select id="taskProjectId" 
              class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none bg-white bg-no-repeat bg-right pr-10" 
              style="background-image: url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e'); background-size: 20px; background-position: right 10px center;">
              <option value="" class="w-12" disabled selected>Select project</option>
              ${projectOptions}
            </select>
          </div>

          <div class="form-group">
            <label for="taskDescription" class="block font-semibold text-sm text-gray-700 mb-1.5">Description</label>
            <textarea id="taskDescription" 
              class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-24 sm:h-28 resize-none" 
              placeholder="Enter description"></textarea>
          </div>
        </div>
      `,
      width: window.innerWidth < 640 ? "95%" : "600px",
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Send Task",
      cancelButtonText: "Cancel",
      customClass: {
        popup: "rounded-xl shadow-lg !p-4 sm:!p-6",
        title: "!text-lg sm:!text-xl !mb-4",
        htmlContainer: "!m-0",
        actions: "!mt-4 sm:!mt-6 flex-col sm:flex-row gap-2 sm:gap-3",
        confirmButton:
          "!w-full sm:!w-auto bg-blue-600 hover:bg-blue-700 text-white !py-2.5 sm:!py-2 !px-6 !text-sm sm:!text-base !m-0",
        cancelButton:
          "!w-full sm:!w-auto bg-gray-400 hover:bg-gray-500 text-white !py-2.5 sm:!py-2 !px-6 !text-sm sm:!text-base !m-0",
      },
      buttonsStyling: false,
      preConfirm: () => {
        const name = document.getElementById("taskName").value.trim();
        const description = document
          .getElementById("taskDescription")
          .value.trim();
        const priority_level = document.getElementById("taskPriority").value;
        const project_id = document.getElementById("taskProjectId").value;

        if (!name) {
          Swal.showValidationMessage("⚠️ Please enter a task name!");
          return false;
        }
        if (!description) {
          Swal.showValidationMessage("⚠️ Please enter a description!");
          return false;
        }
        if (!priority_level) {
          Swal.showValidationMessage("⚠️ Please select a priority level!");
          return false;
        }
        if (!project_id) {
          Swal.showValidationMessage("⚠️ Please select a project!");
          return false;
        }

        return {
          task_project_id: project_id,
          task_priority_level_id: priority_level,
          task_title: name,
          task_message: description,
        };
      },
    }).then(async (res) => {
      if (res.isConfirmed) {
        try {
          // Call API
          const data = await taskService.createTaskByCustomer(res.value);

          // Show success popup
          await Swal.fire({
            title: "Task Saved!",
            html: `
              <div class="flex flex-col items-center text-center space-y-2 sm:space-y-3 px-2">
                <h2 class="text-base sm:text-lg font-semibold text-gray-800">
                  Task successfully created!
                </h2>
                <p class="text-sm sm:text-base text-gray-600">
                  You created: <span class="font-semibold text-blue-600">${res.value.task_title}</span>
                </p>
                <p class="text-xs sm:text-sm text-gray-400">Our team is excited to work with you 🚀</p>
              </div>
            `,
            width: window.innerWidth < 640 ? "90%" : "500px",
            showConfirmButton: true,
            confirmButtonText: "Awesome!",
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
            title: "Error",
            text:
              err.response?.data?.message ||
              err.message ||
              "Something went wrong",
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
    console.error("Error fetching projects:", error);
    Swal.fire({
      title: "Error",
      text: "Failed to load projects. Please try again.",
      icon: "error",
      width: window.innerWidth < 640 ? "90%" : "500px",
      customClass: {
        popup: "!p-4 sm:!p-6",
      },
    });
    return null;
  }
};
