import { Route, Routes } from "react-router";
import ProtectedRoute from "./contexts/ProtectedRoute";

//public pages
import Home from "./pages/Home";
import NotFoundPage from "./pages/NotFoundPage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import CustomerLogin from "./pages/auth/CustomerLogin";
import EmployeeLogin from "./pages/auth/EmployeeLogin";
import RegisterCustomer from "./pages/auth/RegisterCustomer";

//customer
import CustomerLayout from "./layouts/CustomerLayout";
import DashboardCustomer from "./pages/customer/dashboard";
import Projects from "./pages/customer/project";
import Tasks from "./pages/customer/task";
import CustomerProfile from "./pages/customer/profile";
import ProjectTasksList from "./components/customer/Projects/ProjectTasks";

//employee
import EmployeeLayout from "./layouts/EmployeeLayout";
import DashboardEmployee from "./pages/employee/dashboard";
import ProjectsList from "./pages/employee/projectManage";
import CustomerList from "./pages/employee/customerManage";
import EmployeeList from "./pages/employee/employeeManage";
import UserList from "./pages/employee/userManage";
import TaskList from "./pages/employee/taskManage";
import EmployeeProfile from "./pages/employee/profile";
import CustomerDetails from "./components/employee/customerMange/CustomerDetails";
import ProjectDetails from "./components/employee/projects/ProjectDetails";
import TaskDetails from "./pages/employee/taskManage/TaskDetails";
import UserDetails from "./pages/employee/userManage/UserDetails";
import EmployeeDetails from "./components/employee/employeeManage/EmployeeDetails";
import EmployeeTasksAndProjects from "./pages/employee/EmployeeTasksAndProject";
import { OTPVerification } from "./pages/auth/OTP_Verification";
import { ForgetPasswordOTP } from "./pages/auth/ForgetPasswordOTP";
import ProductAndServices from "./pages/customer/producrAndServices/ProductAndServices";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/customer-login" element={<CustomerLogin />} />
        <Route path="/employee-login" element={<EmployeeLogin />} />
        <Route path="/register" element={<RegisterCustomer />} />
        <Route path="/otp" element={<OTPVerification />} />
        <Route path="/forget-password" element={<ForgetPasswordOTP />} />

        <Route
          path="/customer"
          element={
            <ProtectedRoute allowedRoles={[3]}>
              <CustomerLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path=""
            element={
              <ProtectedRoute allowedRoles={[3]}>
                <DashboardCustomer />
              </ProtectedRoute>
            }
          />
          <Route
            path="projects"
            element={
              <ProtectedRoute allowedRoles={[3]}>
                <Projects />
              </ProtectedRoute>
            }
          />
          <Route
            path="tasks"
            element={
              <ProtectedRoute allowedRoles={[3]}>
                <Tasks />
              </ProtectedRoute>
            }
          />
          <Route
            path="product-services"
            element={
              <ProtectedRoute allowedRoles={[3]}>
                <ProductAndServices />
              </ProtectedRoute>
            }
          />
          <Route
            path="profile"
            element={
              <ProtectedRoute allowedRoles={[3]}>
                <CustomerProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="projects/:projectId"
            element={
              <ProtectedRoute allowedRoles={[3]}>
                <ProjectTasksList />
              </ProtectedRoute>
            }
          />
          <Route
            path="projects/:projectId"
            element={
              <ProtectedRoute allowedRoles={[3]}>
                <ProjectTasksList />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route
          path="/employee"
          element={
            <ProtectedRoute allowedRoles={[1, 2, 4]}>
              <EmployeeLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path=""
            element={
              <ProtectedRoute allowedRoles={[1, 2, 3, 4]}>
                <DashboardEmployee />
              </ProtectedRoute>
            }
          />
          <Route
            path="projects"
            element={
              <ProtectedRoute allowedRoles={[1, 4]}>
                <ProjectsList />
              </ProtectedRoute>
            }
          />
          <Route
            path="customers"
            element={
              <ProtectedRoute allowedRoles={[1, 4]}>
                <CustomerList />
              </ProtectedRoute>
            }
          />
          <Route
            path="employees"
            element={
              <ProtectedRoute allowedRoles={[1, 4, 5]}>
                <EmployeeList />
              </ProtectedRoute>
            }
          />
          <Route
            path="users"
            element={
              <ProtectedRoute allowedRoles={[1, 4]}>
                <UserList />
              </ProtectedRoute>
            }
          />
          <Route
            path="tasks"
            element={
              <ProtectedRoute allowedRoles={[1, 4]}>
                <TaskList />
              </ProtectedRoute>
            }
          />
          <Route
            path="profile"
            element={
              <ProtectedRoute allowedRoles={[1, 2, 3, 4]}>
                <EmployeeProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="workspace"
            element={
              <ProtectedRoute allowedRoles={[2]}>
                <EmployeeTasksAndProjects />
              </ProtectedRoute>
            }
          />
          <Route
            path="customers/:id"
            element={
              <ProtectedRoute allowedRoles={[1, 4]}>
                <CustomerDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="users/:id"
            element={
              <ProtectedRoute allowedRoles={[1, 4]}>
                <UserDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="employees/:id"
            element={
              <ProtectedRoute allowedRoles={[1, 4, 5]}>
                <EmployeeDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="projects/:id"
            element={
              <ProtectedRoute allowedRoles={[1, 4]}>
                <ProjectDetails />
              </ProtectedRoute>
            }
          />
          {/* <Route path="tasks/:id" element={<TaskDetails />} /> */}
        </Route>
      </Routes>
    </div>
  );
};

export default App;
