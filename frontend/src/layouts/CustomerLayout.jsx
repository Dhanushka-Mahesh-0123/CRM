import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation, Outlet } from "react-router-dom";
import routes from "../components/customer/sidebar/MenuLinks.jsx";
import Navbar from "../components/Customer/navbar/index.jsx";
import Sidebar from "../components/Customer/sidebar/index.jsx";
import Footer from "../components/Customer/footer/Footer.jsx";

export default function Customer(props) {
  const { ...rest } = props;
  const location = useLocation();
  const [open, setOpen] = useState(true);
  const [currentRoute, setCurrentRoute] = useState("Dashboard");
  

  // // If user is at /customer root, redirect to dashboard
  // if (location.pathname === '/customer' || location.pathname === '/customer/') {
  //   return <Navigate to="/customer/dashboard"  />;
  // }

  useEffect(() => {
    window.addEventListener("resize", () =>
      window.innerWidth < 1200 ? setOpen(false) : setOpen(true)
    );
  }, []);
  useEffect(() => {
    getActiveRoute(routes);
  }, [location.pathname]);

  // const getActiveRoute = (routes) => {
  //   let activeRoute = "Customer Dashboard";
  //   for (let i = 0; i < routes.length; i++) {
  //     if (
  //       window.location.href.indexOf(
  //         routes[i].layout + "/" + routes[i].path
  //       ) !== -1
  //     ) {
  //       setCurrentRoute(routes[i].name);
  //     }
  //   }
  //   return activeRoute;
  // };

  const getActiveRoute = (routes) => {
  let activeRoute = "Customer Dashboard";
  const currentPath = location.pathname;

  for (let i = 0; i < routes.length; i++) {
    const routePath = routes[i].layout + "/" + routes[i].path;
    
    // For dynamic routes with parameters
    if (routes[i].path.includes(':')) {
      // Get the base path before the parameter
      const basePath = routePath.split(':')[0];
      
      if (currentPath.startsWith(basePath)) {
        setCurrentRoute(routes[i].name);
        return routes[i].name;
      }
    }
    // For static routes
    else if (currentPath === routePath || 
             (currentPath.startsWith(routePath) && routes[i].path !== "")) {
      activeRoute = routes[i].name;
      setCurrentRoute(routes[i].name);
    }
  }
  
  return activeRoute;
};

  const getActiveNavbar = (routes) => {
    let activeNavbar = false;
    for (let i = 0; i < routes.length; i++) {
      if (
        window.location.href.indexOf(routes[i].layout + routes[i].path) !== -1
      ) {
        return routes[i].secondary;
      }
    }
    return activeNavbar;
  };

  // document.documentElement.dir = "ltr";
  return (
    <div className="flex h-full w-full">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      {/* Navbar & Main Content */}
      <div className="h-full w-full bg-lightPrimary dark:!bg-navy-900">
        {/* Main Content */}
        <main
          className={`mx-[12px] h-full flex-none transition-all md:pr-2 xl:ml-[313px]`}
        >
          {/* Routes */}
          <div className="h-full">
            <Navbar
              onOpenSidenav={() => setOpen(true)}
              logoText={"Tritcal"}
              brandText={currentRoute}
              secondary={getActiveNavbar(routes)}
              {...rest}
            />
            <div className="pt-5s mx-auto mb-auto h-full min-h-[84vh] p-2 md:pr-2">
              <Outlet />
            </div> 
            <div className="p-3">
              <Footer />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
