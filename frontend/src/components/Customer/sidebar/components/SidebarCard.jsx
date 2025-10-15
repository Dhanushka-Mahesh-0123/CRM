import { useEffect, useState } from "react";
import { useAuth } from "../../../../contexts/useAuth";
import { customerService } from "../../../../services/CustomerService";
import companyLogo from "../../../../assets/SideBar_Tritcal_Logo.png";

// export default SidebarCard;
const SidebarCard = () => {
  const { user, logout } = useAuth();
  const [cusSidebarData, setCusSidebarData] = useState(null);

  const fetchCustomerSidebarData = async () => {
    try {
      const data = await customerService.customerSidebarNavBarData(user.id);
      setCusSidebarData(data.customer);
    } catch (error) {
      console.error("Error fetching customer sidebar data:", error);
    }
  };

  useEffect(() => {
    fetchCustomerSidebarData();
  }, [user.id]);

  return (
    // Card background updated to yellow/gold gradient for a vibrant look
    <div className="relative mt-14 flex w-[256px] justify-center rounded-[20px] bg-gradient-to-br from-yellow-400 to-yellow-500 pb-4 border border-yellow-600 shadow-xl hover:shadow-2xl transition-shadow">
      {/* Circular Icon - Uses white/light gray for contrast */}
      {/* <div className="absolute -top-12 flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-white bg-white shadow-lg"> */}
      {/* SVG paths now use the main yellow color for contrast on the white circle */}
      {/* <svg
          width="41"
          height="41"
          viewBox="0 0 41 41"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M10.0923 27.3033H30.8176V36.3143H10.0923V27.3033Z" fill="#D97706" /> {/* Amber-600 */}
      {/* <path
            d="M31.5385 29.1956C31.5385 26.2322 30.3707 23.3901 28.2922 21.2947C26.2136 19.1992 23.3945 18.022 20.4549 18.022C17.5154 18.022 14.6963 19.1992 12.6177 21.2947C10.5392 23.3901 9.37143 26.2322 9.37143 29.1956L20.4549 29.1956H31.5385Z"
            fill="#D97706" // Amber-600
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M20.5 31.989C26.8452 31.989 31.989 26.8452 31.989 20.5C31.989 14.1548 26.8452 9.01099 20.5 9.01099C14.1548 9.01099 9.01099 14.1548 9.01099 20.5C9.01099 26.8452 14.1548 31.989 20.5 31.989ZM20.5 41C31.8218 41 41 31.8218 41 20.5C41 9.17816 31.8218 0 20.5 0C9.17816 0 0 9.17816 0 20.5C0 31.8218 9.17816 41 20.5 41Z"
            fill="#D97706" // Amber-600
          />
        </svg>
      </div> */}
      {/* Circular Icon - Now uses your Tritcal International logo */}
      {/* The logo will be centered, scaled to fit, and maintain its aspect ratio */}
      <div className="absolute -top-12 flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-white bg-white shadow-lg overflow-hidden">
        {/* Replace 'path/to/your/tritcal-logo.png' with the actual path to your logo in your assets folder */}
        {/* The 'object-contain' class ensures the entire logo is visible within the circle without cropping, 
            and 'bg-white' on the parent div provides a clean background if the logo has transparent parts */}
        <div className="relative w-20 h-20 rounded-full overflow-hidden bg-white border-2 border-blue-500 flex items-center justify-center">
          <img
            src={companyLogo} // This 'companyLogo' should be a .png with a transparent background
            alt="Tritcal International Logo"
            className="max-w-[100%] max-h-[100%] object-contain"
          />
        </div>
      </div>

      {/* Card content */}
      <div className="mt-16 flex h-fit flex-col items-center">
        {/* Text is white for high contrast on the yellow background */}
        <p className="text-lg font-semibold text-white">Signed In</p>
        <p className="mt-1 px-4 text-center text-sm text-yellow-100">
          Manage your account or sign out from Tritcal International (Pvt) Ltd.
        </p>

        {/* Button - Uses white/light gray background with yellow text */}
        <button
          className="mt-7 text-medium block rounded-full bg-white py-[10px] px-10 text-center text-base text-yellow-600 font-semibold hover:bg-gray-100 transition-all shadow-md border border-gray-200"
          onClick={logout}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default SidebarCard;
