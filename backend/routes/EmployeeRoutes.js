import express from 'express';
import { accountDetailsChange, AllEmployeesList, AllUsersList, createEmployee, createUser, customerCompanyInfo, employeeAccountInfo, employeeBio, EmployeeDataGet, getAllEmployeesDetailsForUpdate, getDevelopersList, getEmployeeAAllDataAdminUsage, getEmployeeListForAssignTTask, getEmployeeListForCreateUsers, getEmpolyeeDataAdminPage, getUsersRoles, loginUser, updateEmployee, updateEmployeeAdminPage, updateUser } from '../controller/EmployeeController.js';

const route = express.Router();

//employee routes
route.post('/new', createEmployee);
route.post('/login', loginUser);
route.post('/user-new', createUser);
route.put('/employee/:id', updateEmployee);
route.get('/personal-info/:id', employeeBio);
route.get('/company-info/:id', customerCompanyInfo);
route.get('/account-info/:id', employeeAccountInfo);
route.get('/list', AllEmployeesList);
route.get('/user-list', AllUsersList);
route.put('/user-account-details/:id', accountDetailsChange);
route.get('/details-for-update/:id', getAllEmployeesDetailsForUpdate);
route.get('/developers', getDevelopersList);
route.get('/employee-data/:id', EmployeeDataGet);
route.get("/roles", getUsersRoles);
route.get("/without-users", getEmployeeListForCreateUsers);
route.put("/update-user/:id", updateUser);
route.get("/admin-page-emp-data/:emp_id", getEmployeeAAllDataAdminUsage);
route.put("/admin-page-emp-data-update/:emp_id", updateEmployeeAdminPage);
route.get("/admin-page-emp-list-task-assigned", getEmployeeListForAssignTTask);

export default route;