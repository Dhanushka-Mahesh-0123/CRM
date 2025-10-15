import express from 'express';
import { assignProjectToDeveloper, createNewProject, createProjectCustomer, createProjectCustomerSendSMS, customerProjects, getAllOnGoingPendingProjectsList, getAllProjects, getCustomerDashboardProjectDetails, getOnGoingProjects, getPendingProjects, getProjectCategoryList, getProjectStatus, getSingleCustomerPage, getSingleProjectData, getSingleProjectDataAdminPage, ProjectListGet, updateProjectDetails } from '../controller/ProjectsController.js';

const route = express.Router();

//customer routes
route.get('/customer/:id', customerProjects);
route.get('/status', getProjectStatus);
route.get('/all', getAllProjects);
route.post('/create-customer', createProjectCustomer, createProjectCustomerSendSMS);
route.post('/create-admin', createNewProject);
route.get('/current-ongoing/:id', getOnGoingProjects);
route.get('/single-customer-page/:id', getSingleCustomerPage);
route.get('/single-project-get-by/:id', getSingleProjectData);
route.get('/single-project-get-by-admin/:id', getSingleProjectDataAdminPage);
route.put('/project-details-update', updateProjectDetails);
route.get('/categories', getProjectCategoryList);
route.get('/project-data/:project_id', ProjectListGet);
route.get('/pending-projects', getPendingProjects);
route.put('/assign-developer', assignProjectToDeveloper);
route.get('/ongoing-pending-projects', getAllOnGoingPendingProjectsList);
route.get('/all-customer-dashboard-projects/:customerId', getCustomerDashboardProjectDetails);

export default route;