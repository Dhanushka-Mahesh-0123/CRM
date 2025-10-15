import { useState, useEffect } from "react";
import { projectService } from "../../../services/projectService";
import { authService } from "../../../services/authService";
import { taskService } from "../../../services/taskService";
import ProfileImage from "../../../assets/img/avatar1.png";
import { useNavigate } from "react-router";

export default function CustomerProfile() {
  // Get customer ID from URL params - for demo using ID from props or default
  const customerId = window.location.pathname.split("/").pop() || 1;
  const imgBaseUrl = "http://localhost:3000";
  const [customer, setCustomer] = useState(null);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectPage, setProjectPage] = useState(1);
  const [taskPage, setTaskPage] = useState(1);
  const itemsPerPage = 5;
  const navigate = useNavigate();

  // Dropdown data
  const [projectStatuses, setProjectStatuses] = useState([]);
  const [projectCategories, setProjectCategories] = useState([]);
  const [developers, setDevelopers] = useState([]);

  // Search and filter states
  const [projectSearch, setProjectSearch] = useState("");
  const [projectStatusFilter, setProjectStatusFilter] = useState("");
  const [taskSearch, setTaskSearch] = useState("");
  const [taskStatusFilter, setTaskStatusFilter] = useState("");

  const [formData, setFormData] = useState({});
  const [projectFormData, setProjectFormData] = useState({
    pro_title: "",
    pro_description: "",
    pro_start_date: "",
    pro_end_date: "",
    pro_customer_id: customerId,
    pro_status_id: "",
    pro_category_id: "",
    pro_technologies: "",
  });

  const [editProjectFormData, setEditProjectFormData] = useState({
    pro_img_url: "",
    pro_title: "",
    pro_description: "",
    pro_technologies: "",
    pro_status_id: "",
    pro_category_id: "",
    pro_developer_id: "",
    pro_start_date: "",
    pro_end_date: "",
    pro_features: "",
  });

  useEffect(() => {
    fetchCustomerData();
    fetchProjects();
    fetchTasks();
    fetchDropdownData();
  }, []);

  const fetchDropdownData = async () => {
    try {

      const statusData = await projectService.getStatuses();
      const categoryData = await projectService.getCategories();
      const devData = await projectService.getDevelopers();

      if (!statusData.error) setProjectStatuses(statusData.projectStatus);
      if (!categoryData.error)
        setProjectCategories(categoryData.projectCategory);
      if (!devData.error) setDevelopers(devData.developers);
    } catch (error) {
      console.error("Error fetching dropdown data:", error);
    }
  };

  const fetchCustomerData = async () => {
    try {
      // const response = await fetch(`http://localhost:3000/api/customer/all-personal-info/${customerId}`);
      const response = await authService.getAllCustomersDetailsForUpdate(
        customerId
      );
      if (!response.error) {
        setCustomer(response.customers);
        setFormData({ ...response.customers, cus_id: customerId });
      }
    } catch (error) {
      console.error("Error fetching customer:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProjects = async () => {
    try {
      // const response = await fetch(`http://localhost:3000/api/project/customer/${customerId}`);
      const response = await projectService.customerProjects(customerId);
      if (!response.error) {
        setProjects(response.projects);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  const fetchTasks = async () => {
    try {
      // const response = await fetch(`http://localhost:3000/api/task/customer-all/${customerId}`);
      const response = await taskService.getAllTasksByCustomerId(customerId);
      if (!response.error) {
        setTasks(response.tasks || []);
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      // const response = await fetch('http://localhost:3000/api/customer/update-profile', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });

      const response = await authService.updateCustomerProfile(formData);
      if (!response.error) {
        setCustomer(formData);
        setEditMode(false);
        alert("Profile updated successfully!");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile");
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();

    if (
      !projectFormData.pro_title ||
      !projectFormData.pro_description ||
      !projectFormData.pro_start_date ||
      !projectFormData.pro_status_id ||
      !projectFormData.pro_category_id ||
      !projectFormData.pro_technologies
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      
      const data = await projectService.createNewProject(projectFormData); // ✅ use your service

      if (data && !data.error) {
        setShowProjectForm(false);
        fetchProjects();
        setProjectFormData({
          pro_title: "",
          pro_description: "",
          pro_start_date: "",
          pro_end_date: "",
          pro_customer_id: customerId,
          pro_status_id: "",
          pro_category_id: "",
          pro_technologies: "",
        });
      }
    } catch (error) {
      console.error("Error creating project:", error);
      alert("Failed to create project");
    }
  };

  const handleEditProject = (project) => {
    setEditingProject(project.project_id);
    setEditProjectFormData({
      pro_img_url: project.pro_img_url || "",
      pro_title: project.pro_title,
      pro_description: project.pro_description || "",
      pro_technologies: project.pro_technologies || "",
      pro_status_id: project.pro_status_id,
      pro_category_id: project.pro_category_id || "",
      pro_developer_id: project.pro_developer_id || "",
      pro_start_date: project.pro_start_date || "",
      pro_end_date: project.pro_end_date || "",
      pro_features: project.pro_features || "",
    });
  };

  const handleUpdateProject = async (e) => {
    e.preventDefault();
    try {
      // const response = await fetch('http://localhost:3000/api/project/project-details-update', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ ...editProjectFormData, project_id: editingProject })
      // });
      const updateData = { ...editProjectFormData, project_id: editingProject };
      // console.log('Update Data:', updateData);
      const data = await projectService.updateProjectDetails(updateData);
      if (!data.error) {
        setEditingProject(null);
        fetchProjects();
        alert("Project updated successfully!");
      }
    } catch (error) {
      console.error("Error updating project:", error);
      alert("Failed to update project");
    }
  };

  const isValidUrl = (url, expectedDomain) => {
    try {
      const parsedUrl = new URL(url);
      return parsedUrl.hostname.includes(expectedDomain);
    } catch {
      return false;
    }
  };

  const handleViewProject = (projectId) => {
    navigate(`/employee/projects/${projectId}`);
  };

  const handleViewTask = (taskId) => {
    console.log("Task ID:", taskId);
  };

  const getStatusColor = (status) => {
    const colors = {
      "On Going": "bg-blue-100 text-blue-800",
      Completed: "bg-green-100 text-green-800",
      Pending: "bg-yellow-100 text-yellow-800",
      "In Progress": "bg-purple-100 text-purple-800",
      Incomplete: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getPriorityColor = (priority) => {
    const colors = {
      High: "bg-red-100 text-red-800",
      Medium: "bg-orange-100 text-orange-800",
      Low: "bg-green-100 text-green-800",
    };
    return colors[priority] || "bg-gray-100 text-gray-800";
  };

  // Filter and search logic
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.pro_title.toLowerCase().includes(projectSearch.toLowerCase()) ||
      (project.pro_description &&
        project.pro_description
          .toLowerCase()
          .includes(projectSearch.toLowerCase()));
    const matchesStatus =
      !projectStatusFilter || project.status_name === projectStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.task_title.toLowerCase().includes(taskSearch.toLowerCase()) ||
      (task.task_message &&
        task.task_message.toLowerCase().includes(taskSearch.toLowerCase()));
    const matchesStatus =
      !taskStatusFilter || task.tsk_sta_name === taskStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const paginatedProjects = filteredProjects.slice(
    (projectPage - 1) * itemsPerPage,
    projectPage * itemsPerPage
  );
  const paginatedTasks = filteredTasks.slice(
    (taskPage - 1) * itemsPerPage,
    taskPage * itemsPerPage
  );
  const totalProjectPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const totalTaskPages = Math.ceil(filteredTasks.length / itemsPerPage);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-red-600">Customer not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Customer Profile Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              {/* <img
                src={customer.cus_img_url || '/api/placeholder/100/100'}
                alt={customer.cus_first_name}
                className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
              /> */}
              <img
                src={
                  customer?.cus_img_url
                    ? `${imgBaseUrl}${customer.cus_img_url}`
                    : ProfileImage
                }
                alt={customer.cus_first_name}
                className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
              />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {customer.cus_first_name} {customer.cus_last_name}
                </h1>
                <p className="text-gray-600">{customer.cus_designation}</p>
                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${
                    customer.cus_status === 1
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {customer.cus_status === 1 ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
            <button
              onClick={() => setEditMode(!editMode)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {editMode ? "Cancel" : "Edit Profile"}
            </button>
          </div>

          {editMode ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  value={formData.cus_first_name}
                  onChange={(e) =>
                    setFormData({ ...formData, cus_first_name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Designation
                </label>
                <input
                  type="text"
                  value={formData.cus_designation}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cus_designation: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  NIC
                </label>
                <input
                  type="text"
                  value={formData.cus_nic}
                  onChange={(e) =>
                    setFormData({ ...formData, cus_nic: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.cus_company_name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cus_company_name: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Address
                </label>
                <input
                  type="text"
                  value={formData.cus_company_address}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cus_company_address: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company City
                </label>
                <input
                  type="text"
                  value={formData.cus_company_city}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cus_company_city: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Phone
                </label>
                <input
                  type="text"
                  value={formData.cus_company_phone_number}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cus_company_phone_number: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Facebook URL
                </label>
                <input
                  type="text"
                  value={formData.cus_facebook_url}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cus_facebook_url: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  LinkedIn URL
                </label>
                <input
                  type="text"
                  value={formData.cus_linkedin_url}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      cus_linkedin_url: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  onClick={handleUpdateProfile}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-medium">{customer.cus_email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="font-medium">{customer.cus_phone_number}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">NIC</p>
                <p className="font-medium">{customer.cus_nic}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Company</p>
                <p className="font-medium">{customer.cus_company_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Company Address</p>
                <p className="font-medium">{customer.cus_company_address}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Company City</p>
                <p className="font-medium">{customer.cus_company_city}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Company Phone</p>
                <p className="font-medium">
                  {customer.cus_company_phone_number}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Social Links</p>
                {/* <div className="flex gap-3 mt-1">
                  {customer.cus_facebook_url && (
                    <a href={customer.cus_facebook_url || "https://www.facebook.com/"} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Facebook</a>
                  )}
                  {customer.cus_linkedin_url && (
                    <a href={customer.cus_linkedin_url || "https://www.linkedin.com/"} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">LinkedIn</a>
                  )}
                </div> */}
                <div className="flex gap-3 mt-1">
                  {isValidUrl(customer.cus_facebook_url, "facebook.com") ? (
                    <a
                      href={customer.cus_facebook_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      Facebook
                    </a>
                  ) : (
                    <span className="text-gray-500">Invalid Facebook link</span>
                  )}
                  {isValidUrl(customer.cus_linkedin_url, "linkedin.com") ? (
                    <a
                      href={customer.cus_linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      LinkedIn
                    </a>
                  ) : (
                    <span className="text-gray-500">Invalid LinkedIn link</span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Projects Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Projects ({filteredProjects.length})
            </h2>
            <button
              onClick={() => setShowProjectForm(!showProjectForm)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              {showProjectForm ? "Cancel" : "Create New Project"}
            </button>
          </div>

          {/* Search and Filter */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Search projects..."
              value={projectSearch}
              onChange={(e) => setProjectSearch(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={projectStatusFilter}
              onChange={(e) => setProjectStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              {projectStatuses.map((status) => (
                <option key={status.pro_status_id} value={status.status_name}>
                  {status.status_name}
                </option>
              ))}
            </select>
          </div>

          {showProjectForm && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold mb-4">New Project</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Project Title
                  </label>
                  <input
                    type="text"
                    required
                    value={projectFormData.pro_title}
                    onChange={(e) =>
                      setProjectFormData({
                        ...projectFormData,
                        pro_title: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Technologies
                  </label>
                  <input
                    type="text"
                    value={projectFormData.pro_technologies}
                    onChange={(e) =>
                      setProjectFormData({
                        ...projectFormData,
                        pro_technologies: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={projectFormData.pro_start_date}
                    onChange={(e) =>
                      setProjectFormData({
                        ...projectFormData,
                        pro_start_date: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={projectFormData.pro_end_date}
                    onChange={(e) =>
                      setProjectFormData({
                        ...projectFormData,
                        pro_end_date: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    required
                    value={projectFormData.pro_status_id}
                    onChange={(e) =>
                      setProjectFormData({
                        ...projectFormData,
                        pro_status_id: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Status</option>
                    {projectStatuses.map((status) => (
                      <option
                        key={status.pro_status_id}
                        value={status.pro_status_id}
                      >
                        {status.status_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    value={projectFormData.pro_category_id}
                    onChange={(e) =>
                      setProjectFormData({
                        ...projectFormData,
                        pro_category_id: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Category</option>
                    {projectCategories.map((cat) => (
                      <option
                        key={cat.pro_category_id}
                        value={cat.pro_category_id}
                      >
                        {cat.category_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={projectFormData.pro_description}
                    onChange={(e) =>
                      setProjectFormData({
                        ...projectFormData,
                        pro_description: e.target.value,
                      })
                    }
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <button
                    onClick={handleCreateProject}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    Create Project
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {paginatedProjects.map((project) => (
              <div
                key={project.project_id}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition"
              >
                {editingProject === project.project_id ? (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Edit Project
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Title
                        </label>
                        <input
                          type="text"
                          value={editProjectFormData.pro_title}
                          onChange={(e) =>
                            setEditProjectFormData({
                              ...editProjectFormData,
                              pro_title: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Technologies
                        </label>
                        <input
                          type="text"
                          value={editProjectFormData.pro_technologies}
                          onChange={(e) =>
                            setEditProjectFormData({
                              ...editProjectFormData,
                              pro_technologies: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Status
                        </label>
                        <select
                          value={editProjectFormData.pro_status_id}
                          onChange={(e) =>
                            setEditProjectFormData({
                              ...editProjectFormData,
                              pro_status_id: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          {projectStatuses.map((status) => (
                            <option
                              key={status.pro_status_id}
                              value={status.pro_status_id}
                            >
                              {status.status_name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Category
                        </label>
                        <select
                          value={editProjectFormData.pro_category_id}
                          onChange={(e) =>
                            setEditProjectFormData({
                              ...editProjectFormData,
                              pro_category_id: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select Category</option>
                          {projectCategories.map((cat) => (
                            <option
                              key={cat.pro_category_id}
                              value={cat.pro_category_id}
                            >
                              {cat.category_name}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Developer
                        </label>
                        <select
                          value={editProjectFormData.pro_developer_id}
                          onChange={(e) =>
                            setEditProjectFormData({
                              ...editProjectFormData,
                              pro_developer_id: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select Developer</option>
                          {developers.map((dev) => (
                            <option key={dev.user_id} value={dev.user_id}>
                              {dev.user_first_name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Features (comma separated)
                        </label>
                        <input
                          type="text"
                          value={editProjectFormData.pro_features}
                          onChange={(e) =>
                            setEditProjectFormData({
                              ...editProjectFormData,
                              pro_features: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Start Date
                        </label>
                        <input
                          type="date"
                          // value={editProjectFormData.pro_start_date}
                          value={
                            project.pro_start_date
                              ? project.pro_start_date.split("T")[0]
                              : ""
                          }
                          onChange={(e) =>
                            setEditProjectFormData({
                              ...editProjectFormData,
                              pro_start_date: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          End Date
                        </label>
                        <input
                          type="date"
                          // value={editProjectFormData.pro_end_date}
                          value={
                            project.pro_end_date
                              ? project.pro_end_date.split("T")[0]
                              : ""
                          }
                          onChange={(e) =>
                            setEditProjectFormData({
                              ...editProjectFormData,
                              pro_end_date: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <textarea
                          value={editProjectFormData.pro_description}
                          onChange={(e) =>
                            setEditProjectFormData({
                              ...editProjectFormData,
                              pro_description: e.target.value,
                            })
                          }
                          rows="3"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div className="md:col-span-2 flex gap-2">
                        <button
                          onClick={handleUpdateProject}
                          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        >
                          Save Changes
                        </button>
                        <button
                          onClick={() => setEditingProject(null)}
                          className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {project.pro_title}
                        </h3>
                        {project.pro_description && (
                          <p className="text-gray-600 mt-1">
                            {project.pro_description}
                          </p>
                        )}
                        {project.pro_technologies && (
                          <p className="text-sm text-gray-500 mt-2">
                            <span className="font-medium">Technologies:</span>{" "}
                            {project.pro_technologies}
                          </p>
                        )}
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                          project.status_name
                        )}`}
                      >
                        {project.status_name}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => handleViewProject(project.project_id)}
                        className="px-4 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleEditProject(project)}
                        className="px-4 py-1 bg-orange-600 text-white text-sm rounded hover:bg-orange-700 transition"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {totalProjectPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                onClick={() => setProjectPage((p) => Math.max(1, p - 1))}
                disabled={projectPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-gray-600">
                Page {projectPage} of {totalProjectPages}
              </span>
              <button
                onClick={() =>
                  setProjectPage((p) => Math.min(totalProjectPages, p + 1))
                }
                disabled={projectPage === totalProjectPages}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>

        Tasks Section
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Tasks ({filteredTasks.length})
          </h2>

          {/* Search and Filter */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Search tasks..."
              value={taskSearch}
              onChange={(e) => setTaskSearch(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={taskStatusFilter}
              onChange={(e) => setTaskStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="space-y-4">
            {paginatedTasks.map((task) => (
              <div
                key={task.task_id}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {task.task_title}
                      </h3>
                      {task.is_read === 0 && (
                        <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{task.pro_title}</p>
                  </div>
                  <div className="flex gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        task.tsk_sta_name
                      )}`}
                    >
                      {task.tsk_sta_name}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(
                        task.tsk_pri_name
                      )}`}
                    >
                      {task.tsk_pri_name}
                    </span>
                  </div>
                </div>
                {task.task_message && (
                  <p className="text-gray-600 mt-2">{task.task_message}</p>
                )}
                {task.task_reply_message && (
                  <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-900">Reply:</p>
                    <p className="text-gray-700">{task.task_reply_message}</p>
                  </div>
                )}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>
                      Created: {new Date(task.create_at).toLocaleDateString()}
                    </span>
                    <span>
                      Updated:{" "}
                      {new Date(task.reply_updated_at).toLocaleDateString()}
                    </span>
                  </div>
                  <button
                    onClick={() => handleViewTask(task.task_id)}
                    className="px-4 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>

          {totalTaskPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                onClick={() => setTaskPage((p) => Math.max(1, p - 1))}
                disabled={taskPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-gray-600">
                Page {taskPage} of {totalTaskPages}
              </span>
              <button
                onClick={() =>
                  setTaskPage((p) => Math.min(totalTaskPages, p + 1))
                }
                disabled={taskPage === totalTaskPages}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
