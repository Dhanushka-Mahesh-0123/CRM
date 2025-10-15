// import React, { useEffect, useState } from "react";
// import { projectService } from "../../../services/projectService";

// export default function AssignProjectModal({ isOpen, onClose, user }) {
//   const [projects, setProjects] = useState([]);
//   const [selectedProject, setSelectedProject] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
// const loadData = async () => {
//   try {
//     const projectsData = await projectService.getPendingProjects();
//     setProjects(projectsData.projects || []);
//   } catch (error) {
//     console.error("Failed to load projects:", error.message);
//     setProjects([]);
//   }
// };


//   // ✅ Fetch project list when modal opens
//   useEffect(() => {
//     if (isOpen) {
//       loadData();
//     }
//   }, [isOpen]);

//   // ✅ Submit handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!selectedProject) return alert("Please select a project.");

//     setLoading(true);
//     try {
//       const response = await fetch("http://localhost:3000/api/project/assign-developer", {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           pro_developer_id: user?.user_id,
//           project_id: selectedProject,
//         }),
//       });

//       const result = await response.json();
//       if (response.ok) {
//         setSuccess(true);
//         setTimeout(() => {
//           setSuccess(false);
//           onClose(); // close popup after success
//         }, 1200);
//       } else {
//         alert(result.message || "Failed to assign project.");
//       }
//     } catch (error) {
//       console.error("Error assigning project:", error);
//       alert("An error occurred while assigning project.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Close on background click
//   const handleOverlayClick = (e) => {
//     if (e.target === e.currentTarget) onClose();
//   };

//   if (!isOpen) return null;

//   return (
//     <div
//       onClick={handleOverlayClick}
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
//     >
//       <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg w-[400px] p-6 relative">
//         <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
//           Assign Project to {user?.username || user?.user_name || "User"}
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
//               Select Project
//             </label>
//             <select
//               value={selectedProject || ""}
//               onChange={(e) => setSelectedProject(e.target.value)}
//               className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 text-gray-900 dark:text-white bg-white dark:bg-gray-700"
//             >
//               <option value="">-- Select Project --</option>
//               {projects.map((p) => (
//                 <option key={p.project_id} value={p.project_id}>
//                   {p.pro_title}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
//           >
//             {loading ? "Assigning..." : "Assign Project"}
//           </button>

//           {success && (
//             <p className="text-green-600 text-center font-medium">
//               ✅ Project Assigned Successfully!
//             </p>
//           )}
//         </form>

//         {/* ❌ Close button */}
//         <button
//           onClick={onClose}
//           className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
//         >
//           ✕
//         </button>
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState, useMemo } from "react";
import { projectService } from "../../../services/projectService";

export default function AssignProjectModal({ isOpen, onClose, user }) {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [projectSearchTerm, setProjectSearchTerm] = useState(""); // New state for search input
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const loadData = async () => {
    try {
      // NOTE: Assuming this service returns an object with a 'projects' array
      const projectsData = await projectService.getPendingProjects();
      setProjects(projectsData.projects || []);
    } catch (error) {
      console.error("Failed to load projects:", error.message);
      setProjects([]);
    }
  };

  // ✅ Fetch project list when modal opens
  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  // --- NEW: Filtering Logic ---
  const filteredProjects = useMemo(() => {
    if (!projectSearchTerm) return projects;

    const lowerSearchTerm = projectSearchTerm.toLowerCase();

    return projects.filter(
      (p) =>
        p.project_id.toString().toLowerCase().includes(lowerSearchTerm) ||
        p.pro_title.toLowerCase().includes(lowerSearchTerm)
    );
  }, [projects, projectSearchTerm]);

  // --- NEW: Selection Handler ---
  const handleSelectProject = (projectId, projectTitle) => {
    setSelectedProject(projectId);
    setProjectSearchTerm(projectTitle); // Set search input to the full title
  };

  // ✅ Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedProject) return alert("Please select a project.");

    setLoading(true);
    try {
      // NOTE: Ensure your service method is used if available, otherwise fetch is fine.
      const response = await fetch("http://localhost:3000/api/project/assign-developer", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pro_developer_id: user?.user_id,
          project_id: selectedProject,
        }),
      });

      const result = await response.json();
      if (response.ok) {
        setSuccess(true);
        // Reset state after successful assignment and close modal
        setTimeout(() => {
          setSuccess(false);
          setSelectedProject("");
          setProjectSearchTerm("");
          onClose();
        }, 1200);
      } else {
        alert(result.message || "Failed to assign project.");
      }
    } catch (error) {
      console.error("Error assigning project:", error);
      alert("An error occurred while assigning project.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Close on background click
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
    >
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg w-[400px] p-6 relative">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
          Assign Project to {user?.username || user?.user_name || "User"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* --- UPDATED Project Selection with Search --- */}
          <div className="relative">
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
              Select Project (Search by ID or Title)
            </label>
            
            <input
              type="text"
              placeholder="Start typing to search projects..."
              value={projectSearchTerm}
              onChange={(e) => {
                setProjectSearchTerm(e.target.value);
                setSelectedProject(""); // Clear selection when search changes
              }}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2 text-gray-900 dark:text-white bg-white dark:bg-gray-700 focus:ring-blue-500 focus:border-blue-500"
            />
            
            {/* Display search results if the search term is active and no project is selected */}
            {projectSearchTerm && !selectedProject && (
              <ul className="absolute z-10 w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg mt-1 max-h-48 overflow-y-auto shadow-lg">
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((p) => (
                    <li
                      key={p.project_id}
                      onClick={() => handleSelectProject(p.project_id, p.pro_title)}
                      className="p-2 cursor-pointer hover:bg-blue-100 dark:hover:bg-gray-600 flex justify-between items-center text-sm"
                    >
                      <span className="font-medium text-gray-900 dark:text-white">{p.pro_title}</span>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">ID: {p.project_id}</span>
                    </li>
                  ))
                ) : (
                  <li className="p-2 text-sm text-gray-500 dark:text-gray-400">No project found matching "{projectSearchTerm}".</li>
                )}
              </ul>
            )}

            {/* Confirmation of selection */}
            {selectedProject && (
                 <p className="mt-2 text-sm text-green-600 dark:text-green-400">
                    Selected: {projectSearchTerm} (ID: {selectedProject})
                 </p>
            )}
          </div>
          {/* --- END UPDATED Project Selection --- */}

          <button
            type="submit"
            // Disable if loading or if no project has been selected
            disabled={loading || !selectedProject} 
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition duration-150"
          >
            {loading ? "Assigning..." : "Assign Project"}
          </button>

          {success && (
            <p className="text-green-600 dark:text-green-400 text-center font-medium">
              ✅ Project Assigned Successfully!
            </p>
          )}
        </form>

        {/* ❌ Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
        >
          ✕
        </button>
      </div>
    </div>
  );
}