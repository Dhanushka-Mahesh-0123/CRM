import { useState, useMemo, useEffect } from "react";
import { Search, X, User, Building, Mail, Phone, ChevronDown } from "lucide-react";
import { projectService } from "../../../services/projectService";
import { authService } from "../../../services/authService";

const CreateProjectForm = ({ onSubmit, onCancel}) => {
  const [ customers, setCustomers] = useState([]);
  const [ statuses , setStatuses ] = useState([]);
  const [ categories , setCategories ] = useState([]);

  useEffect(() => { 
      fetchDropdownData();
  }, []);
  
    const fetchDropdownData = async () => {
      try {
  
        const status = await projectService.getStatuses();
        const category = await projectService.getCategories();
        const customer = await authService.getAllCustomers();

        if (!status.error) setStatuses(status.projectStatus);
        if (!category.error) setCategories(category.projectCategory);
        if (!customer.error) setCustomers(customer.customers);
      } catch (error) {
        console.error("Error fetching dropdown data:", error);
      }
    }
    
  const [projectFormData, setProjectFormData] = useState({
    pro_title: "",
    pro_description: "",
    pro_start_date: "",
    pro_end_date: "",
    pro_customer_id: "",
    pro_status_id: "",
    pro_category_id: "",
    pro_technologies: "",
  });

  const [customerSearch, setCustomerSearch] = useState("");
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Filter customers based on search
  const filteredCustomers = useMemo(() => {
    if (!customerSearch.trim()) return customers;
    
    const searchLower = customerSearch.toLowerCase();
    return customers.filter(customer => 
      customer.cus_first_name?.toLowerCase().includes(searchLower) ||
      customer.cus_company_name?.toLowerCase().includes(searchLower) ||
      customer.cus_email?.toLowerCase().includes(searchLower) ||
      customer.cus_phone_number?.toLowerCase().includes(searchLower) ||
      customer.cus_id?.toString().includes(searchLower)
    );
  }, [customers, customerSearch]);

  const handleCustomerSelect = (customer) => {
    setSelectedCustomer(customer);
    setProjectFormData({
      ...projectFormData,
      pro_customer_id: customer.cus_id
    });
    setCustomerSearch("");
    setShowCustomerDropdown(false);
  };

  const handleRemoveCustomer = () => {
    setSelectedCustomer(null);
    setProjectFormData({
      ...projectFormData,
      pro_customer_id: ""
    });
  };

  const handleChange = (e) => {
    setProjectFormData({
      ...projectFormData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !projectFormData.pro_title ||
      !projectFormData.pro_description ||
      !projectFormData.pro_start_date ||
      !projectFormData.pro_status_id ||
      !projectFormData.pro_category_id ||
      !projectFormData.pro_technologies ||
      !projectFormData.pro_customer_id
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      // await onSubmit(projectFormData);
      // Reset form
      const data = await projectService.createNewProject(projectFormData); // ✅ use your service
      
            if (!data || data.error) {
  alert(data?.error || "Failed to create project");
  return;
}

        onCancel(); // Close the form/modal
      
    } catch (error) {
      console.error("Error creating project:", error);
      alert("Failed to create project");
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.customer-search-container')) {
        setShowCustomerDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-4 sm:p-6">
      {/* Project Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Project Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="pro_title"
          value={projectFormData.pro_title}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          placeholder="Enter project title"
          required
        />
      </div>

      {/* Customer Search */}
      <div className="customer-search-container relative">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Customer <span className="text-red-500">*</span>
        </label>
        
        {selectedCustomer ? (
          <div className="w-full px-3 py-2 border border-gray-300 rounded-md bg-blue-50 dark:bg-blue-900/20 dark:border-gray-600 flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                <User size={16} className="text-blue-600 dark:text-blue-400" />
                {selectedCustomer.cus_first_name}
              </div>
              <div className="flex flex-wrap gap-3 mt-1 text-xs text-gray-600 dark:text-gray-400">
                {selectedCustomer.cus_company_name && (
                  <span className="flex items-center gap-1">
                    <Building size={12} />
                    {selectedCustomer.cus_company_name}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Phone size={12} />
                  {selectedCustomer.cus_phone_number}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRemoveCustomer}
              className="ml-2 p-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded"
            >
              <X size={18} />
            </button>
          </div>
        ) : (
          <>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={customerSearch}
                onChange={(e) => {
                  setCustomerSearch(e.target.value);
                  setShowCustomerDropdown(true);
                }}
                onFocus={() => setShowCustomerDropdown(true)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                placeholder="Search by name, company, email, phone, or ID..."
              />
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            </div>

            {showCustomerDropdown && (
              <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <button
                      key={customer.cus_id}
                      type="button"
                      onClick={() => handleCustomerSelect(customer)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                    >
                      <div className="flex items-start gap-2">
                        <User size={16} className="text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {customer.cus_first_name}
                          </div>
                          <div className="flex flex-col gap-1 mt-1 text-xs text-gray-600 dark:text-gray-400">
                            {customer.cus_company_name && (
                              <span className="flex items-center gap-1 truncate">
                                <Building size={12} />
                                {customer.cus_company_name}
                              </span>
                            )}
                            <span className="flex items-center gap-1 truncate">
                              <Mail size={12} />
                              {customer.cus_email}
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone size={12} />
                              {customer.cus_phone_number}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400 text-center">
                    No customers found
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Project Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Project Description <span className="text-red-500">*</span>
        </label>
        <textarea
          name="pro_description"
          value={projectFormData.pro_description}
          onChange={handleChange}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white resize-none"
          placeholder="Enter project description"
          required
        />
      </div>

      {/* Technologies */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Technologies <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="pro_technologies"
          value={projectFormData.pro_technologies}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          placeholder="e.g., React, Node.js, MongoDB"
          required
        />
      </div>

      {/* Category and Status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            name="pro_category_id"
            value={projectFormData.pro_category_id}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          >
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category.pro_category_id} value={category.pro_category_id}>
                {category.category_name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Status <span className="text-red-500">*</span>
          </label>
          <select
            name="pro_status_id"
            value={projectFormData.pro_status_id}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          >
            <option value="">Select Status</option>
            {statuses.map((status) => (
              <option key={status.pro_status_id} value={status.pro_status_id}>
                {status.status_name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Date Range */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Start Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="pro_start_date"
            value={projectFormData.pro_start_date}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:color-scheme-dark"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            End Date
          </label>
          <input
            type="date"
            name="pro_end_date"
            value={projectFormData.pro_end_date}
            onChange={handleChange}
            min={projectFormData.pro_start_date}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:color-scheme-dark"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-colors"
        >
          Create Project
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-300 text-gray-700 px-4 py-2.5 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-700 font-medium transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default CreateProjectForm;