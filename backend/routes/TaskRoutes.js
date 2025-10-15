import express from 'express';
import { assignEmployeeToProject, createNewTaskWithAssignAdmin, createTaskByCustomer, getAllTasks, getEmployeesDetailsWithProjects, getTaskByCustomerId, getTaskById, getTaskByProjectId, getTaskByProjectIdAdminPage, TasksListGet, TasksListGetEmployee, updateTaskReadAdmin, updateTaskStatusWithMessage } from '../controller/TaskController.js';

const route = express.Router();

//customer routes
route.get('/all', getAllTasks);
route.get('/customer-all/:id', getTaskByCustomerId);
route.post('/create-customer', createTaskByCustomer);
route.get('/single-task/:task_id', getTaskById);
route.get('/get-all-task-single/:project_id', getTaskByProjectId);
route.get('/get-all-task-single-admin/:project_id', getTaskByProjectIdAdminPage);
route.get('/tasks-data/:userID', TasksListGet);
route.get('/tasks-employee/:emp_id', TasksListGetEmployee);
route.get('/get-employee-projects/', getEmployeesDetailsWithProjects);
route.post('/assign-employee', assignEmployeeToProject);
route.post('/create-task-assign-admin', createNewTaskWithAssignAdmin);
route.put('/update-task-read-admin/:task_id', updateTaskReadAdmin);
route.put('/update-status-message/:task_id', updateTaskStatusWithMessage);

export default route;