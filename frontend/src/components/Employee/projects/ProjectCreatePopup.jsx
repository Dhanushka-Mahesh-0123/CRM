import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Calendar } from 'lucide-react';

export default function ProjectCreatePopup({cus_id, isOpen, setIsOpen}) {
//   const [isOpen, setIsOpen] = useState(true);
const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const colors = [
    'bg-purple-100 text-purple-700 border-purple-300',
    'bg-blue-100 text-blue-700 border-blue-300',
    'bg-green-100 text-green-700 border-green-300',
    'bg-yellow-100 text-yellow-700 border-yellow-300',
    'bg-pink-100 text-pink-700 border-pink-300',
    'bg-indigo-100 text-indigo-700 border-indigo-300',
    'bg-red-100 text-red-700 border-red-300',
    'bg-orange-100 text-orange-700 border-orange-300',
  ];

  const [categories, setCategories] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [featureInput, setFeatureInput] = useState('');
  const [features, setFeatures] = useState([]);
  
const onClose = () => {
  setIsOpen(false);
};

  const [formData, setFormData] = useState({
    pro_title: '',
    pro_description: '',
    pro_start_date: '',
    pro_end_date: '',
    pro_customer_id: cus_id,
    pro_status_id: '',
    pro_category_id: '',
    pro_technologies: ''
  });

  useEffect(() => {
    fetchCategories();
    fetchStatuses();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/project/categories');
      const data = await response.json();
      setCategories(data.projectCategory || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  
  const fetchStatuses = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/project/status');
      const data = await response.json();
      setStatuses(data.projectStatus || []);
    } catch (error) {
      console.error('Error fetching statuses:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddFeature = () => {
    if (featureInput.trim()) {
      setFeatures(prev => [...prev, featureInput.trim()]);
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (index) => {
    setFeatures(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setLoading(true);

    const submitData = {
      ...formData,
      pro_feactures: features.join(', '),
      pro_customer_id: cus_id,
      pro_status_id: parseInt(formData.pro_status_id),
      pro_category_id: parseInt(formData.pro_category_id)
    };

    try {
      const response = await fetch('http://localhost:3000/api/project/create-admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData)
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => {
          onClose();
          // Reset form
          setFormData({
            pro_title: '',
            pro_description: '',
            pro_start_date: '',
            pro_end_date: '',
            pro_customer_id: cus_id,
            pro_status_id: '',
            pro_category_id: '',
            pro_technologies: ''
          });
          setFeatures([]);
          setSuccess(false);
        }, 2000);
      }
    } catch (error) {
      console.error('Error creating project:', error);
      alert('Failed to create project. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  if (success) {
    return (
      <div className="fixed inset-0 backdrop-blur-sm bg-black bg-opacity-30 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Project Created Successfully!</h3>
          <p className="text-gray-600">Your project has been created and saved.</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 backdrop-blur-sm bg-black bg-opacity-30 flex items-center justify-center p-4 z-50 overflow-y-auto"
    //   onClick={onClose}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl my-8" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800">Start New Project</h2>
          <button
            // onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Project Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Name
            </label>
            <input
              type="text"
              name="pro_title"
              value={formData.pro_title}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="Enter project name"
            />
          </div>
          

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Description
            </label>
            <textarea
              name="pro_description"
              value={formData.pro_description}
              onChange={handleInputChange}
              required
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
              placeholder="Describe your project"
            />
          </div>

          {/* Category and Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Category
              </label>
              <select
                name="pro_category_id"
                value={formData.pro_category_id}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat.pro_category_id} value={cat.pro_category_id}>
                    {cat.category_name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Status
              </label>
              <select
                name="pro_status_id"
                value={formData.pro_status_id}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              >
                <option value="">Select status</option>
                {statuses.map(status => (
                  <option key={status.pro_status_id} value={status.pro_status_id}>
                    {status.status_name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                name="pro_start_date"
                value={formData.pro_start_date}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                name="pro_end_date"
                value={formData.pro_end_date}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          {/* Technologies */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Technologies
            </label>
            <input
              type="text"
              name="pro_technologies"
              value={formData.pro_technologies}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g., React, Node.js, MongoDB"
            />
          </div>

          {/* Features */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Features
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddFeature();
                  }
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Add a feature"
              />
              <button
                onClick={handleAddFeature}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                <Plus size={18} />
                Add
              </button>
            </div>

            {features.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${colors[index % colors.length]} font-medium transition-all`}
                  >
                    <span>{feature}</span>
                    <button
                      onClick={() => handleRemoveFeature(index)}
                      className="hover:scale-110 transition-transform"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Not Now
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Start Project'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
// import React, { useState, useEffect } from 'react';
// import Swal from 'sweetalert2';

// // Service functions (you can move these to your projectService file)
// const projectService = {
//   getCategories: async () => {
//     const response = await fetch('http://localhost:3000/api/project/categories');
//     return response.json();
//   },
//   getStatuses: async () => {
//     const response = await fetch('http://localhost:3000/api/project/status');
//     return response.json();
//   },
//   createProject: async (data) => {
//     const response = await fetch('http://localhost:3000/api/project/create-admin', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(data)
//     });
//     return response.json();
//   }
// };

// export const openProjectModal = async (customerId) => {
//   try {
//     // Fetch categories and statuses
//     const [categoryData, statusData] = await Promise.all([
//       projectService.getCategories(),
//       projectService.getStatuses()
//     ]);

//     const categories = categoryData.projectCategory || [];
//     const statuses = statusData.projectStatus || [];

//     // Build dropdown options
//     const categoryOptions = categories
//       .map(cat => `<option value="${cat.pro_category_id}">${cat.category_name}</option>`)
//       .join('');

//     const statusOptions = statuses
//       .map(status => `<option value="${status.pro_status_id}">${status.status_name}</option>`)
//       .join('');

//     // Show SweetAlert modal
//     return Swal.fire({
//       title: 'Start New Project',
//       html: `
//         <div class="flex flex-col gap-3 sm:gap-4 text-left px-2 sm:px-0">
//           <div class="form-group">
//             <label for="projectName" class="block font-semibold text-sm text-gray-700 mb-1.5">Project Name</label>
//             <input id="projectName" type="text" 
//               class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
//               placeholder="Enter project name" />
//           </div>

//           <div class="form-group">
//             <label for="projectDescription" class="block font-semibold text-sm text-gray-700 mb-1.5">Project Description</label>
//             <textarea id="projectDescription" 
//               class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-20 sm:h-24 resize-none" 
//               placeholder="Describe your project"></textarea>
//           </div>

//           <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
//             <div class="form-group">
//               <label for="projectCategory" class="block font-semibold text-sm text-gray-700 mb-1.5">Project Category</label>
//               <select id="projectCategory" 
//                 class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none bg-white bg-no-repeat bg-right pr-10" 
//                 style="background-image: url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e'); background-size: 20px; background-position: right 10px center;">
//                 <option value="" disabled selected>Select category</option>
//                 ${categoryOptions}
//               </select>
//             </div>

//             <div class="form-group">
//               <label for="projectStatus" class="block font-semibold text-sm text-gray-700 mb-1.5">Project Status</label>
//               <select id="projectStatus" 
//                 class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none bg-white bg-no-repeat bg-right pr-10" 
//                 style="background-image: url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e'); background-size: 20px; background-position: right 10px center;">
//                 <option value="" disabled selected>Select status</option>
//                 ${statusOptions}
//               </select>
//             </div>
//           </div>

//           <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
//             <div class="form-group">
//               <label for="projectStartDate" class="block font-semibold text-sm text-gray-700 mb-1.5">Start Date</label>
//               <input id="projectStartDate" type="date" 
//                 class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
//             </div>

//             <div class="form-group">
//               <label for="projectEndDate" class="block font-semibold text-sm text-gray-700 mb-1.5">End Date</label>
//               <input id="projectEndDate" type="date" 
//                 class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
//             </div>
//           </div>

//           <div class="form-group">
//             <label for="projectTechnologies" class="block font-semibold text-sm text-gray-700 mb-1.5">Technologies</label>
//             <input id="projectTechnologies" type="text" 
//               class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
//               placeholder="e.g., React, Node.js, MongoDB" />
//           </div>

//           <div class="form-group">
//             <label for="projectFeatures" class="block font-semibold text-sm text-gray-700 mb-1.5">Project Features</label>
//             <textarea id="projectFeatures" 
//               class="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-20 sm:h-24 resize-none" 
//               placeholder="Enter features separated by commas (e.g., User Authentication, Dashboard, Reports)"></textarea>
//           </div>
//         </div>
//       `,
//       width: window.innerWidth < 640 ? '95%' : '700px',
//       focusConfirm: false,
//       showCancelButton: true,
//       confirmButtonText: 'Start Project',
//       cancelButtonText: 'Cancel',
//       customClass: {
//         popup: 'rounded-xl shadow-lg !p-4 sm:!p-6',
//         title: '!text-lg sm:!text-xl !mb-4',
//         htmlContainer: '!m-0',
//         actions: '!mt-4 sm:!mt-6 flex-col sm:flex-row gap-2 sm:gap-3',
//         confirmButton: '!w-full sm:!w-auto bg-green-600 hover:bg-green-700 text-white !py-2.5 sm:!py-2 !px-6 !text-sm sm:!text-base !m-0',
//         cancelButton: '!w-full sm:!w-auto bg-gray-400 hover:bg-gray-500 text-white !py-2.5 sm:!py-2 !px-6 !text-sm sm:!text-base !m-0',
//       },
//       buttonsStyling: false,
//       preConfirm: () => {
//         const name = document.getElementById('projectName').value.trim();
//         const description = document.getElementById('projectDescription').value.trim();
//         const category = document.getElementById('projectCategory').value;
//         const status = document.getElementById('projectStatus').value;
//         const startDate = document.getElementById('projectStartDate').value;
//         const endDate = document.getElementById('projectEndDate').value;
//         const technologies = document.getElementById('projectTechnologies').value.trim();
//         const features = document.getElementById('projectFeatures').value.trim();

//         if (!name) {
//           Swal.showValidationMessage('⚠️ Please enter a project name!');
//           return false;
//         }
//         if (!description) {
//           Swal.showValidationMessage('⚠️ Please enter a description!');
//           return false;
//         }
//         if (!category) {
//           Swal.showValidationMessage('⚠️ Please select a category!');
//           return false;
//         }
//         if (!status) {
//           Swal.showValidationMessage('⚠️ Please select a status!');
//           return false;
//         }
//         if (!startDate) {
//           Swal.showValidationMessage('⚠️ Please select a start date!');
//           return false;
//         }
//         if (!endDate) {
//           Swal.showValidationMessage('⚠️ Please select an end date!');
//           return false;
//         }

//         return {
//           pro_title: name,
//           pro_description: description,
//           pro_category_id: parseInt(category),
//           pro_status_id: parseInt(status),
//           pro_start_date: startDate,
//           pro_end_date: endDate,
//           pro_technologies: technologies,
//           pro_feactures: features,
//           pro_customer_id: customerId
//         };
//       },
//     }).then(async (res) => {
//       if (res.isConfirmed) {
//         try {
//           // Show loading
//           Swal.fire({
//             title: 'Creating Project...',
//             html: 'Please wait while we set up your project',
//             allowOutsideClick: false,
//             allowEscapeKey: false,
//             didOpen: () => {
//               Swal.showLoading();
//             }
//           });

//           // Call API
//           const data = await projectService.createProject(res.value);

//           // Show success popup
//           await Swal.fire({
//             title: 'Project Created!',
//             html: `
//               <div class="flex flex-col items-center text-center space-y-2 sm:space-y-3 px-2">
//                 <h2 class="text-base sm:text-lg font-semibold text-gray-800">
//                   Project successfully created!
//                 </h2>
//                 <p class="text-sm sm:text-base text-gray-600">
//                   You created: <span class="font-semibold text-green-600">${res.value.pro_title}</span>
//                 </p>
//                 <p class="text-xs sm:text-sm text-gray-400">Let's build something amazing together 🚀</p>
//               </div>
//             `,
//             width: window.innerWidth < 640 ? '90%' : '500px',
//             showConfirmButton: true,
//             confirmButtonText: 'Awesome!',
//             customClass: {
//               popup: 'rounded-xl shadow-lg !p-4 sm:!p-6',
//               confirmButton: 'bg-green-600 hover:bg-green-700 text-white font-semibold !py-2.5 sm:!py-2 !px-8 sm:!px-6 rounded-lg !text-sm sm:!text-base',
//             },
//             buttonsStyling: false,
//             icon: 'success',
//           });

//           return data;
//         } catch (err) {
//           Swal.fire({
//             title: 'Error',
//             text: err.response?.data?.message || err.message || 'Failed to create project',
//             icon: 'error',
//             width: window.innerWidth < 640 ? '90%' : '500px',
//             customClass: {
//               popup: '!p-4 sm:!p-6',
//             },
//           });
//           return null;
//         }
//       }
//     });
//   } catch (error) {
//     console.error('Error loading project data:', error);
//     Swal.fire({
//       title: 'Error',
//       text: 'Failed to load project data. Please try again.',
//       icon: 'error',
//       width: window.innerWidth < 640 ? '90%' : '500px',
//       customClass: {
//         popup: '!p-4 sm:!p-6',
//       },
//     });
//     return null;
//   }
// };

// // Demo Component
// export default function ProjectModalDemo() {
//   const handleOpenModal = () => {
//     openProjectModal(2); // Replace with actual customer ID
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
//       <div className="text-center">
//         <h1 className="text-3xl font-bold text-gray-800 mb-4">Project Creation Modal</h1>
//         <p className="text-gray-600 mb-6">Click the button to open the project creation modal</p>
//         <button
//           onClick={handleOpenModal}
//           className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-lg transition-colors"
//         >
//           Create New Project
//         </button>
//       </div>
//     </div>
//   );
// }