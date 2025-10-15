import { useEffect, useState } from 'react'
import ProfileImage from "../../../assets/img/avatar1.png";
import { authService } from '../../../services/authService';
import { customerService } from '../../../services/CustomerService';


const MainDetails = (user) => {
  const { userId } = user;
  const [isEditing, setIsEditing] = useState(false);
  const [personalDetails, setPersonalDetails] = useState({});
  const [formData, setFormData] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
const imgBaseUrl = "http://localhost:3000";// need get env img base url

  const fetchPersonalDetails = async () => {
    try {
      const data = await authService.personalDetails(userId);
      setPersonalDetails(data.customer);
      setFormData(data.customer);
      setImagePreview(data.customer.cus_img_url);
    } catch (error) {
      console.error("Error fetching personal details:", error);
    }
  };

  useEffect(() => {
    fetchPersonalDetails();
  }, [userId]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData(personalDetails);
    setSelectedImage(null);
    setImagePreview(personalDetails.cus_img_url);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
  try {
    setIsUploading(true);

    const formDataToSend = new FormData();
    
    // Append editable fields
    formDataToSend.append('cus_first_name', formData.cus_first_name);
    formDataToSend.append('cus_last_name', formData.cus_last_name);
    formDataToSend.append('cus_designation', formData.cus_designation);
    formDataToSend.append('cus_facebook_url', formData.cus_facebook_url);
    formDataToSend.append('cus_linkedin_url', formData.cus_linkedin_url);

    // Append image if selected
    if (selectedImage) {
      formDataToSend.append('image', selectedImage);
    }

    // Call backend
    const response = await customerService.updateCustomerMainDetails(userId, formDataToSend, true); // third param indicates it's FormData

    // Update local state
    const updatedDetails = {
      ...personalDetails,
      ...formData,
      cus_img_url: response.cus_img_url, // backend should return saved image URL
    };

    setPersonalDetails(updatedDetails);
    setFormData(updatedDetails);
    setImagePreview(updatedDetails.cus_img_url);
    setIsEditing(false);
    setSelectedImage(null);

    console.log("Profile updated successfully");

  } catch (error) {
    console.error("Error updating profile:", error);
  } finally {
    setIsUploading(false);
  }
};

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex flex-col items-center w-full gap-6 xl:flex-row xl:items-start">
            {/* Profile Image Section */}
            <div className="relative">
              <div className="w-20 h-20 overflow-hidden border border-gray-200 rounded-full dark:border-gray-800">
                <img
  src={
    personalDetails?.cus_img_url
      ? `${imgBaseUrl}${personalDetails.cus_img_url}`
      : ProfileImage
  }
  alt="user"
  className="object-cover w-full h-full"
/>
              </div>
              {isEditing && (
                <label 
                  htmlFor="profile-image-upload"
                  className="absolute bottom-0 right-0 flex items-center justify-center w-8 h-8 bg-blue-600 border-2 border-white rounded-full cursor-pointer hover:bg-blue-700 dark:border-gray-800"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <input
                    id="profile-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* Profile Details Section */}
            <div className="flex-1 w-full order-3 xl:order-2">
              {isEditing ? (
                <div className="space-y-4">
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block mb-1 text-xs text-gray-500 dark:text-gray-400">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="cus_first_name"
                        value={formData.cus_first_name || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-xs text-gray-500 dark:text-gray-400">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="cus_last_name"
                        value={formData.cus_last_name || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Designation */}
                  <div>
                    <label className="block mb-1 text-xs text-gray-500 dark:text-gray-400">
                      Designation
                    </label>
                    <input
                      type="text"
                      name="cus_designation"
                      value={formData.cus_designation || ''}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Social Links */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block mb-1 text-xs text-gray-500 dark:text-gray-400">
                        Facebook URL
                      </label>
                      <input
                        type="url"
                        name="cus_facebook_url"
                        value={formData.cus_facebook_url || ''}
                        onChange={handleInputChange}
                        placeholder="https://facebook.com/..."
                        className="w-full px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-xs text-gray-500 dark:text-gray-400">
                        LinkedIn URL
                      </label>
                      <input
                        type="url"
                        name="cus_linkedin_url"
                        value={formData.cus_linkedin_url || ''}
                        onChange={handleInputChange}
                        placeholder="https://linkedin.com/in/..."
                        className="w-full px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <h4 className="mb-2 text-lg font-semibold text-center text-gray-800 dark:text-white/90 xl:text-left">
                    {personalDetails.cus_first_name} {personalDetails.cus_last_name}
                  </h4>
                  <div className="flex flex-col items-center gap-1 text-center xl:flex-row xl:gap-3 xl:text-left">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {personalDetails.cus_designation} at {personalDetails.cus_company_name}
                    </p>
                    <div className="hidden h-3.5 w-px bg-gray-300 dark:bg-gray-700 xl:block"></div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {personalDetails.cus_company_city} Office
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Social Icons - Only show in view mode */}
            {!isEditing && (
              <div className="flex items-center order-2 gap-2 xl:order-3">
                <a
                  href={personalDetails.cus_facebook_url}
                  target="_blank"
                  rel="noopener"
                  className="flex h-11 w-11 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
                >
                  <svg
                    className="fill-current"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.6666 11.2503H13.7499L14.5833 7.91699H11.6666V6.25033C11.6666 5.39251 11.6666 4.58366 13.3333 4.58366H14.5833V1.78374C14.3118 1.7477 13.2858 1.66699 12.2023 1.66699C9.94025 1.66699 8.33325 3.04771 8.33325 5.58342V7.91699H5.83325V11.2503H8.33325V18.3337H11.6666V11.2503Z"
                      fill=""
                    />
                  </svg>
                </a>

                <a
                  href={personalDetails.cus_linkedin_url}
                  target="_blank"
                  rel="noopener"
                  className="flex h-11 w-11 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
                >
                  <svg
                    className="fill-current"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.78381 4.16645C5.78351 4.84504 5.37181 5.45569 4.74286 5.71045C4.11391 5.96521 3.39331 5.81321 2.92083 5.32613C2.44836 4.83904 2.31837 4.11413 2.59216 3.49323C2.86596 2.87233 3.48886 2.47942 4.16715 2.49978C5.06804 2.52682 5.78422 3.26515 5.78381 4.16645ZM5.83381 7.06645H2.50048V17.4998H5.83381V7.06645ZM11.1005 7.06645H7.78381V17.4998H11.0672V12.0248C11.0672 8.97475 15.0422 8.69142 15.0422 12.0248V17.4998H18.3338V10.8914C18.3338 5.74978 12.4505 5.94145 11.0672 8.46642L11.1005 7.06645Z"
                      fill=""
                    />
                  </svg>
                </a>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 xl:mt-0">
            {isEditing ? (
              <>
                <button
                  onClick={handleCancel}
                  disabled={isUploading}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={isUploading}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-blue-600 bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-theme-xs hover:bg-blue-700 lg:inline-flex lg:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isUploading ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Saving...
                    </>
                  ) : (
                    <>
                      <svg
                        className="fill-current"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M14.4697 5.46967C14.7626 5.17678 15.2374 5.17678 15.5303 5.46967C15.8232 5.76256 15.8232 6.23744 15.5303 6.53033L8.03033 14.0303C7.73744 14.3232 7.26256 14.3232 6.96967 14.0303L3.46967 10.5303C3.17678 10.2374 3.17678 9.76256 3.46967 9.46967C3.76256 9.17678 4.23744 9.17678 4.53033 9.46967L7.5 12.4393L14.4697 5.46967Z"
                          fill=""
                        />
                      </svg>
                      Save
                    </>
                  )}
                </button>
              </>
            ) : (
              <button
                onClick={handleEdit}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
              >
                <svg
                  className="fill-current"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
                    fill=""
                  />
                </svg>
                Edit
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default MainDetails
