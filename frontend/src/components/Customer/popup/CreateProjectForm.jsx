import Swal from "sweetalert2";
import { projectService } from "../../../services/projectService";

export const openProjectModal = async (id) => {
  return Swal.fire({
    title: "Create New Project",
    html: `
      <div class="flex flex-col gap-4 text-left">
        <label for="projectName" class="font-semibold text-sm text-gray-700">Project Name</label>
        <input id="projectName" type="text" 
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
          placeholder="Enter project name" />

        <label for="ProjectDescription" class="font-semibold text-sm text-gray-700">Description</label>
        <textarea id="ProjectDescription" 
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-28 resize-none" 
          placeholder="Enter description"></textarea>
      </div>
    `,
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: "Save Project",
    cancelButtonText: "Cancel",
    customClass: {
      popup: "rounded-xl shadow-lg",
      confirmButton: "bg-blue-600",
      cancelButton: "bg-gray-400",
    },
    preConfirm: () => {
      const name = document.getElementById("projectName").value.trim();
      const description = document.getElementById("ProjectDescription").value.trim();

      if (!name) {
        Swal.showValidationMessage("Please enter a project name!");
        return false;
      }
      if (!description) {
        Swal.showValidationMessage("Please enter a description!");
        return false;
      }

      return { pro_title: name, pro_description: description, customerId: id }; // prepare JSON body
    },
  }).then(async (res) => {
    if (res.isConfirmed) {
      try {
        // Call API with proper JSON
        const data = await projectService.createProjectCustomer(res.value);

        // Success popup
        await Swal.fire({
          title: "Project Saved!",
          html: `
            <div class="flex flex-col items-center text-center space-y-3">
              <h2 class="text-lg font-semibold text-gray-800">
                Thank you for choosing us!
              </h2>
              <p class="text-gray-600">
                We will contact you about the <span class="font-semibold text-blue-600">${res.value.pro_title}</span> project within 24 hours.
              </p>
              <p class="text-sm text-gray-400">Our team is excited to work with you.</p>
            </div>
          `,
          showConfirmButton: true,
          confirmButtonText: "Awesome!",
          customClass: {
            popup: "rounded-xl shadow-lg p-6",
            confirmButton:
              "bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg",
          },
          icon: "success",
        });

        return res.value; // return the submitted data if needed
      } catch (err) {
        Swal.fire({
          title: "Error",
          text: err.message,
          icon: "error",
        });
        return null;
      }
    }
  });
};
