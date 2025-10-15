// import React, { useEffect, useState } from 'react'
// import { authService } from '../../../services/authService';

// const PersanalDetails = (user) => {
//   const { isOpen, openModal, closeModal } = useState();
//   const [ companyDetails, setCompanyDetails] = useState({});
//   const { userId } = user;
//   const handleSave = () => {
//     // Handle save logic here
//     console.log("Saving changes...");
//     closeModal();
//   };


//   const fetchCompanyDetails = async () => {
//     try {
//       const data = await authService.companyDetails(userId);
//       setCompanyDetails(data.customer);
//     } catch (error) {
//       console.error("Error fetching company details:", error);
//     }
//   };

//   useEffect(() => {
//     fetchCompanyDetails();
//   }, [userId]);

//   return (
//     <>
//       <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
//         <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
//           <div>
//             <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
//               Customer Details
//             </h4>

//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
              

              

//               <div>
//                 <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
//                   NIC Number
//                 </p>
//                 <p className="text-sm font-medium text-gray-800 dark:text-white/90">
//                   {companyDetails.cus_nic}
//                 </p>
//               </div>

//               <div>
//                 <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
//                   Company Name
//                 </p>
//                 <p className="text-sm font-medium text-gray-800 dark:text-white/90">
//                   {companyDetails.cus_company_name?.trim() || "null"}
//                 </p>
//               </div>

//               <div>
//                 <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
//                   Company Address
//                 </p>
//                 <p className="text-sm font-medium text-gray-800 dark:text-white/90">
//                   {companyDetails.cus_company_address?.trim() || "null"}
//                 </p>
//               </div>

//               <div>
//                 <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
//                   Company City
//                 </p>
//                 <p className="text-sm font-medium text-gray-800 dark:text-white/90">
//                   {companyDetails.cus_company_city?.trim() || "null"}
//                 </p>
//               </div>

//               <div>
//                 <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
//                   Company Phone Number
//                 </p>
//                 <p className="text-sm font-medium text-gray-800 dark:text-white/90">
//                  {companyDetails.cus_company_phone_number?.trim() || "null"}

//                 </p>
//               </div>

//             </div>
//           </div>

//           <button
//             onClick={openModal}
//             className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
//           >
//             <svg
//               className="fill-current"
//               width="18"
//               height="18"
//               viewBox="0 0 18 18"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 fillRule="evenodd"
//                 clipRule="evenodd"
//                 d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
//                 fill=""
//               />
//             </svg>
//             Edit
//           </button>
//         </div>
//       </div>
      
//     </>
//   );
// }

// export default PersanalDetails
import React, { useEffect, useState } from 'react'
import { authService } from '../../../services/authService';

const PersonalDetails = (user) => {
  const [isEditing, setIsEditing] = useState(false);
  const [companyDetails, setCompanyDetails] = useState({});
  const [formData, setFormData] = useState({});
  const { userId } = user;

  const fetchCompanyDetails = async () => {
    try {
      const data = await authService.companyDetails(userId);
      setCompanyDetails(data.customer);
      setFormData(data.customer);
    } catch (error) {
      console.error("Error fetching company details:", error);
    }
  };

  useEffect(() => {
    fetchCompanyDetails();
  }, [userId]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData(companyDetails); // Reset to original data
  };

  const handleSave = async () => {
    try {
      const updateData = {
        cus_nic: formData.cus_nic,
        cus_company_name: formData.cus_company_name,
        cus_company_address: formData.cus_company_address,
        cus_company_city: formData.cus_company_city,
        cus_company_phone_number: formData.cus_company_phone_number
      };
      await authService.updateCustomerDetails(userId, updateData);
      setCompanyDetails(formData);
      setIsEditing(false);
      console.log("Changes saved successfully");
    } catch (error) {
      console.error("Error updating customer details:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
              Customer Details
            </h4>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  NIC Number
                </p>
                {isEditing ? (
                  <input
                    type="text"
                    name="cus_nic"
                    value={formData.cus_nic || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                    {companyDetails.cus_nic}
                  </p>
                )}
              </div>

              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Company Name
                </p>
                {isEditing ? (
                  <input
                    type="text"
                    name="cus_company_name"
                    value={formData.cus_company_name || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                    {companyDetails.cus_company_name?.trim() || "null"}
                  </p>
                )}
              </div>

              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Company Address
                </p>
                {isEditing ? (
                  <input
                    type="text"
                    name="cus_company_address"
                    value={formData.cus_company_address || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                    {companyDetails.cus_company_address?.trim() || "null"}
                  </p>
                )}
              </div>

              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Company City
                </p>
                {isEditing ? (
                  <input
                    type="text"
                    name="cus_company_city"
                    value={formData.cus_company_city || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                    {companyDetails.cus_company_city?.trim() || "null"}
                  </p>
                )}
              </div>

              <div>
                <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                  Company Phone Number
                </p>
                {isEditing ? (
                  <input
                    type="text"
                    name="cus_company_phone_number"
                    value={formData.cus_company_phone_number || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-sm font-medium text-gray-800 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white/90 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                    {companyDetails.cus_company_phone_number?.trim() || "null"}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleCancel}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-blue-600 bg-blue-600 px-4 py-3 text-sm font-medium text-white shadow-theme-xs hover:bg-blue-700 lg:inline-flex lg:w-auto"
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
                      d="M14.4697 5.46967C14.7626 5.17678 15.2374 5.17678 15.5303 5.46967C15.8232 5.76256 15.8232 6.23744 15.5303 6.53033L8.03033 14.0303C7.73744 14.3232 7.26256 14.3232 6.96967 14.0303L3.46967 10.5303C3.17678 10.2374 3.17678 9.76256 3.46967 9.46967C3.76256 9.17678 4.23744 9.17678 4.53033 9.46967L7.5 12.4393L14.4697 5.46967Z"
                      fill=""
                    />
                  </svg>
                  Save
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

export default PersonalDetails