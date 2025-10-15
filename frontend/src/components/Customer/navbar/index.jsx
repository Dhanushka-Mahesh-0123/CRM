import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import avatar from "../../../assets/img/avatar1.png";
import Dropdown from "../../ui/dropdown";
import { FiSearch } from "react-icons/fi";
import { FiAlignJustify } from "react-icons/fi";
import { useAuth } from "../../../contexts/useAuth";
import { customerService } from "../../../services/CustomerService";

const Navbar = (props) => {
  const { onOpenSidenav, brandText } = props;
  const imgBaseUrl = "http://localhost:3000"; // need get env img base url

  const { logout, user } = useAuth();

  const [cusNavbarData, setCusNavbarData] = useState(null);

  const fetchCustomerNavbarData = async () => {
    try {
      const data = await customerService.customerSidebarNavBarData(user.id);
      setCusNavbarData(data.customer);
    } catch (error) {
      console.error("Error fetching customer navbar data:", error);
    }
  };

  useEffect(() => {
    fetchCustomerNavbarData();
  }, [user.id]);

  // cusNavbarData && console.log(cusNavbarData.cus_first_name);

  return (
    <nav className="sticky top-4 z-40 flex flex-row flex-wrap items-center justify-between rounded-xl bg-white/10 p-2 backdrop-blur-xl dark:bg-[#0b14374d]">
      <div className="ml-[6px]">
        <div className="h-6 w-[224px] pt-1">
          <a
            className="text-sm font-normal text-navy-700 hover:underline dark:text-white dark:hover:text-white"
            href=" "
          >
            Pages
            <span className="mx-1 text-sm text-navy-700 hover:text-navy-700 dark:text-white">
              {" "}
              /{" "}
            </span>
          </a>
          <Link
            className="text-sm font-normal capitalize text-navy-700 hover:underline dark:text-white dark:hover:text-white"
            to="#"
          >
            {brandText}
          </Link>
        </div>
        <p className="shrink text-[33px] capitalize text-navy-700 dark:text-white">
          <Link
            to="#"
            className="font-bold capitalize hover:text-navy-700 dark:hover:text-white"
          >
            {brandText}
          </Link>
        </p>
      </div>

      {/* <div className="relative mt-[3px] flex h-[61px] w-[355px] flex-grow items-center justify-around gap-2 rounded-full bg-white px-2 py-2 shadow-xl shadow-shadow-500 dark:!bg-navy-800 dark:shadow-none md:w-[365px] md:flex-grow-0 md:gap-1 xl:w-[365px] xl:gap-2">
        <div className="flex h-full items-center rounded-full bg-lightPrimary text-navy-700 dark:bg-navy-900 dark:text-white xl:w-[225px]">
          <p className="pl-3 pr-2 text-xl">
            <FiSearch className="h-4 w-4 text-gray-400 dark:text-white" />
          </p>
          <input
            type="text"
            placeholder="Search..."
            className="block h-full w-full rounded-full bg-lightPrimary text-sm font-medium text-navy-700 outline-none placeholder:!text-gray-400 dark:bg-navy-900 dark:text-white dark:placeholder:!text-white sm:w-fit"
          />
        </div>
        <span
          className="flex cursor-pointer text-xl text-gray-600 dark:text-white xl:hidden"
          onClick={onOpenSidenav}
        >
          <FiAlignJustify className="h-5 w-5" />
        </span> */}

      {/* Profile & Dropdown */}
      {/* <Dropdown
          button={
            <img
              className="h-10 w-10 rounded-full"
              src={cusNavbarData ? `${imgBaseUrl}${cusNavbarData.cus_img_url}` : avatar}
              alt="Elon Musk"
            />
          }
          children={
            <div className="flex w-56 flex-col justify-start rounded-[20px] bg-white bg-cover bg-no-repeat shadow-xl shadow-shadow-500 dark:!bg-navy-700 dark:text-white dark:shadow-none">
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-navy-700 dark:text-white">
                    Welcome, {cusNavbarData ? cusNavbarData.cus_first_name : "User"}
                  </p>{" "}
                </div>
              </div>
              <div className="h-px w-full bg-gray-200 dark:bg-white/20 " />

              <div className="flex flex-col p-4">
        
                <Link
                  onClick={logout}
                  href="/"
                  className="mt-3 text-sm font-medium text-red-500 hover:text-red-500 transition duration-150 ease-out hover:ease-in"
                >
                  Sign Out
                </Link>
              </div>
            </div>
          }
          classNames={"py-2 top-8 -left-[180px] w-max"}
        />
      </div> */}

      <div className="relative mt-[3px] flex h-[61px] w-[355px] flex-grow items-center justify-around gap-2 rounded-full  px-2 py-2  dark:!bg-navy-800 dark:shadow-none md:w-[365px] md:flex-grow-0 md:gap-1 xl:w-[365px] xl:gap-2">
        {/* Welcome Message (Replaces Search Bar) */}
        <div className="flex h-full items-center">
          <p className="text-xl font-bold text-navy-700 dark:text-white">
            Welcome, {cusNavbarData ? cusNavbarData.cus_first_name : "User"}
          </p>
        </div>

        {/* Right-side elements: Sidenav Toggle (Mobile) & Profile Dropdown */}
        <div className="flex items-center gap-2">
          {/* Mobile Sidenav Toggle */}
          <span
            className="flex cursor-pointer text-xl text-gray-600 dark:text-white xl:hidden"
            onClick={onOpenSidenav}
          >
            <FiAlignJustify className="h-5 w-5" />
          </span>

          {/* Profile & Dropdown (Dropdown component is assumed to be defined elsewhere) */}
          <Dropdown 
            button={
              <img
                className="h-13 w-13 rounded-full cursor-pointer"
                src={
                  cusNavbarData
                    ? `${imgBaseUrl}${cusNavbarData.cus_img_url}`
                    : avatar
                }
                alt="User Profile"
              />
            }
            children={
              <div className="flex w-30 flex-col justify-start rounded-[20px] bg-white bg-cover bg-no-repeat shadow-xl shadow-shadow-500 dark:!bg-navy-700 dark:text-white dark:shadow-none">
                <div className="flex flex-col p-4">
                  {/* Logout Button */}
                  <Link
                    onClick={logout}
                    href="/"
                    className="text-sm font-medium text-red-500 hover:text-red-600 transition duration-150 ease-out hover:ease-in"
                  >
                    Sign Out
                  </Link>
                </div>
              </div>
            }
            classNames={"py-2 top-10 right-0 w-max"}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
