import React, { memo, useCallback, useState } from "react";
import Swal from "sweetalert2";
import { UserPlus, X, AlertCircle } from "lucide-react";

const InputField = ({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  rows,
  error,
  value,
  onChange,
}) => (
  <div>
    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {type === "textarea" ? (
      <textarea
        name={name}
        value={value} // Using explicit prop
        onChange={onChange} // Using explicit prop
        rows={rows || 3}
        className={`w-full rounded-lg border ${
          error
            ? "border-red-500 ring-2 ring-red-200 dark:ring-red-900"
            : "border-gray-300 dark:border-gray-600"
        } bg-white px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-colors`}
        placeholder={placeholder}
      />
    ) : type === "select" ? (
      <select
        name={name}
        value={value} // Using explicit prop
        onChange={onChange} // Using explicit prop
        className={`w-full rounded-lg border ${
          error
            ? "border-red-500 ring-2 ring-red-200 dark:ring-red-900"
            : "border-gray-300 dark:border-gray-600"
        } bg-white px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-colors`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
    ) : (
      <input
        type={type}
        name={name}
        value={value} // Using explicit prop
        onChange={onChange} // Using explicit prop
        className={`w-full rounded-lg border ${
          error
            ? "border-red-500 ring-2 ring-red-200 dark:ring-red-900"
            : "border-gray-300 dark:border-gray-600"
        } bg-white px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white transition-colors`}
        placeholder={placeholder}
      />
    )}
    {error && (
      <div className="mt-2 flex items-start gap-2 text-sm text-red-600 dark:text-red-400">
        <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
        <span>{error}</span>
      </div>
    )}
  </div>
);

export const EmployeeCreationDemo = ({ isOpen, onClose, fetchEmployee }) => {
  const [formData, setFormData] = useState({
    emp_fullname: "",
    emp_date_of_birth: "",
    emp_address: "",
    emp_city: "",
    emp_gender: "",
    emp_qualification: "",
    emp_nic: "",
    emp_phone_number: "",
    emp_personal_email: "",
    emp_job_title: "",
    emp_department: "",
    emp_date_of_hire: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = useCallback(() => {
    const newErrors = {};

    if (!formData.emp_fullname.trim()) {
      newErrors.emp_fullname = "Full name is required";
    }

    if (!formData.emp_date_of_birth) {
      newErrors.emp_date_of_birth = "Date of birth is required";
    }

    if (!formData.emp_address.trim()) {
      newErrors.emp_address = "Address is required";
    }

    if (!formData.emp_city.trim()) {
      newErrors.emp_city = "City is required";
    }

    if (!formData.emp_gender) {
      newErrors.emp_gender = "Gender is required";
    }

    if (!formData.emp_qualification.trim()) {
      newErrors.emp_qualification = "Qualifications are required";
    }

    if (!formData.emp_nic.trim()) {
      newErrors.emp_nic = "NIC is required";
    } else if (!/^\d{9}[vVxX]$|^\d{12}$/.test(formData.emp_nic)) {
      newErrors.emp_nic =
        "Invalid NIC format (use 9 digits + V/X or 12 digits)";
    }

    if (!formData.emp_phone_number.trim()) {
      newErrors.emp_phone_number = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.emp_phone_number.replace(/\s/g, ""))) {
      newErrors.emp_phone_number = "Invalid phone number (10 digits)";
    }

    if (!formData.emp_personal_email.trim()) {
      newErrors.emp_personal_email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emp_personal_email)
    ) {
      newErrors.emp_personal_email = "Invalid email format";
    }

    if (!formData.emp_job_title.trim()) {
      newErrors.emp_job_title = "Job title is required";
    }

    if (!formData.emp_department.trim()) {
      newErrors.emp_department = "Department is required";
    }

    if (!formData.emp_date_of_hire) {
      newErrors.emp_date_of_hire = "Date of hire is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:3000/api/employee/new", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        await Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Employee created successfully",
          confirmButtonColor: "#10b981",
          timer: 2000,
          timerProgressBar: true,
        });

        // Reset form and close modal
        setFormData({
          emp_fullname: "",
          emp_date_of_birth: "",
          emp_address: "",
          emp_city: "",
          emp_gender: "",
          emp_qualification: "",
          emp_nic: "",
          emp_phone_number: "",
          emp_personal_email: "",
          emp_job_title: "",
          emp_department: "",
          emp_date_of_hire: "",
        });
        setErrors({});
        fetchEmployee(); // Refresh employee list
        onClose();
      } else {
        // Handle backend validation errors
        const errorMessage = result.message || "Failed to create employee";

        // Check for specific field errors from backend
        if (errorMessage.includes("Phone number")) {
          setErrors((prev) => ({ ...prev, emp_phone_number: errorMessage }));
        } else if (errorMessage.includes("NIC")) {
          setErrors((prev) => ({ ...prev, emp_nic: errorMessage }));
        } else if (errorMessage.includes("email")) {
          setErrors((prev) => ({ ...prev, emp_personal_email: errorMessage }));
        } else if (errorMessage.includes("already in use")) {
          // Set errors for all potentially conflicting fields
          setErrors((prev) => ({
            ...prev,
            emp_phone_number:
              "This phone number, NIC, or email is already in use",
            emp_nic: "This phone number, NIC, or email is already in use",
            emp_personal_email:
              "This phone number, NIC, or email is already in use",
          }));
        } else {
          // Show generic error in Swal for other errors
          Swal.fire({
            icon: "error",
            title: "Error",
            text: errorMessage,
            confirmButtonColor: "#ef4444",
          });
        }
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to create employee. Please try again.",
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    const hasData = Object.values(formData).some(
      (value) => value && value.toString().trim() !== ""
    );

    if (hasData) {
      Swal.fire({
        title: "Are you sure?",
        text: "You have unsaved changes. Do you want to discard them?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#ef4444",
        cancelButtonColor: "#6b7280",
        confirmButtonText: "Yes, discard",
        cancelButtonText: "Continue editing",
      }).then((result) => {
        if (result.isConfirmed) {
          setFormData({
            emp_fullname: "",
            emp_date_of_birth: "",
            emp_address: "",
            emp_city: "",
            emp_gender: "",
            emp_qualification: "",
            emp_nic: "",
            emp_phone_number: "",
            emp_personal_email: "",
            emp_job_title: "",
            emp_department: "",
            emp_date_of_hire: "",
          });
          setErrors({});
          onClose();
        }
      });
    } else {
      setErrors({});
      onClose();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
          Employee Management
        </h1>

        <button
          onClick={() => {}}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors"
        >
          <UserPlus size={20} />
          Create New Employee
        </button>

        {/* Create Employee Modal */}
        {isOpen && (
          // <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-1000 p-4">
          //   <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-white dark:bg-gray-800 shadow-xl">
          //     {/* Modal Header */}
          //     <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-800">
          //       <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          //         Create New Employee
          //       </h3>
          //       <button
          //         onClick={handleCancel}
          //         className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-300 transition-colors"
          //       >
          //         <X size={24} />
          //       </button>
          //     </div>
          <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30 p-4">
            <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-white dark:bg-gray-800 shadow-xl">
              {/* Modal Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-800">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Create New Employee
                </h3>
                <button
                  onClick={handleCancel}
                  className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-300 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <h4 className="col-span-1 md:col-span-2 text-lg font-semibold text-blue-600 dark:text-blue-400 border-b pb-2 mb-2">
                      Personal Information
                    </h4>

                    {/* Full Name */}
                    <div className="md:col-span-2">
                      <InputField
                        label="Full Name"
                        name="emp_fullname"
                        placeholder="Enter full name"
                        required
                        error={errors.emp_fullname}
                        value={formData.emp_fullname}
                        onChange={handleInputChange}
                      />
                    </div>

                    {/* Date of Birth */}
                    <InputField
                      label="Date of Birth"
                      name="emp_date_of_birth"
                      type="date"
                      required
                      error={errors.emp_date_of_birth}
                      value={formData.emp_date_of_birth}
                      onChange={handleInputChange}
                    />

                    {/* Gender */}
                    <InputField
                      label="Gender"
                      name="emp_gender"
                      type="select"
                      placeholder="Select gender"
                      required
                      error={errors.emp_gender}
                      value={formData.emp_gender}
                      onChange={handleInputChange}
                    />

                    {/* NIC */}
                    <InputField
                      label="National ID Card (NIC)"
                      name="emp_nic"
                      placeholder="e.g., 200212345669 or 991234567V"
                      required
                      error={errors.emp_nic}
                      value={formData.emp_nic}
                      onChange={handleInputChange}
                    />

                    {/* Phone Number */}
                    <InputField
                      label="Phone Number"
                      name="emp_phone_number"
                      type="tel"
                      placeholder="e.g., 94766640384"
                      required
                      error={errors.emp_phone_number}
                      value={formData.emp_phone_number}
                      onChange={handleInputChange}
                    />

                    {/* Email */}
                    <div className="md:col-span-2">
                      <InputField
                        label="Personal Email"
                        name="emp_personal_email"
                        type="email"
                        placeholder="e.g., example@gmail.com"
                        required
                        error={errors.emp_personal_email}
                        value={formData.emp_personal_email}
                        onChange={handleInputChange}
                      />
                    </div>

                    {/* Address */}
                    <InputField
                      label="Address"
                      name="emp_address"
                      placeholder="Street address"
                      type="textarea"
                      rows={2}
                      required
                      error={errors.emp_address}
                      value={formData.emp_address}
                      onChange={handleInputChange}
                    />

                    {/* City */}
                    <InputField
                      label="City / Town"
                      name="emp_city"
                      placeholder="Enter city"
                      required
                      error={errors.emp_city}
                      value={formData.emp_city}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <h4 className="col-span-1 md:col-span-2 text-lg font-semibold text-blue-600 dark:text-blue-400 border-b pb-2 mb-2 mt-4">
                      Employment Details
                    </h4>

                    {/* Job Title */}
                    <InputField
                      label="Job Title"
                      name="emp_job_title"
                      placeholder="e.g., Backend Developer"
                      required
                      error={errors.emp_job_title}
                      value={formData.emp_job_title}
                      onChange={handleInputChange}
                    />

                    {/* Department */}
                    <InputField
                      label="Department"
                      name="emp_department"
                      placeholder="e.g., IT, HR, Finance"
                      required
                      error={errors.emp_department}
                      value={formData.emp_department}
                      onChange={handleInputChange}
                    />

                    {/* Date of Hire */}
                    <InputField
                      label="Date of Hire"
                      name="emp_date_of_hire"
                      type="date"
                      required
                      error={errors.emp_date_of_hire}
                      value={formData.emp_date_of_hire}
                      onChange={handleInputChange}
                    />

                    {/* Qualifications */}
                    <div className="md:col-span-2">
                      <InputField
                        label="Qualifications / Skills"
                        name="emp_qualification"
                        type="textarea"
                        placeholder="e.g., C#, Java, JS, HTML, CSS"
                        rows={3}
                        required
                        error={errors.emp_qualification}
                        value={formData.emp_qualification}
                        onChange={handleInputChange}
                      />
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        Separate multiple qualifications with commas
                      </p>
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="mt-8 flex flex-col-reverse gap-4 border-t border-gray-200 pt-6 dark:border-gray-700 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={isSubmitting}
                      className="rounded-lg border border-gray-300 bg-white px-8 py-3 text-sm font-medium text-gray-700 shadow-md hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/50 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                          Creating...
                        </>
                      ) : (
                        <>
                          <UserPlus size={18} />
                          Create Employee
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeCreationDemo;
