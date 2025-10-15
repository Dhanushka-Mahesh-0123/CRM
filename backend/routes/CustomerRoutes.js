import express from 'express';
import { AllCustomerDetailsForUpdate, AllCustomerList, createCustomer, customerAccountDetailsChange, customerAccountInfo, customerBio, customerCompanyInfo, CustomerDetailsUpdate, customerLogin, customerSidebarNavBarData, sendSMSotpMessage, updateCustomerDetails } from '../controller/CustomerController.js';
import { updateCustomerMainDetails, upload } from '../controller/ImagesWithDataSave.js';

const route = express.Router();

//customer routes
route.post('/new', createCustomer);
route.post('/login', customerLogin);
route.get('/personal-info/:id', customerBio);
route.get('/company-info/:id',customerCompanyInfo);
route.get('/account-info/:id', customerAccountInfo);
route.get('/all-personal-info/:id', AllCustomerDetailsForUpdate);
route.post('/customer/otp', sendSMSotpMessage);
route.put('/update-profile', CustomerDetailsUpdate);
route.get('/all-info', AllCustomerList);
route.put('/account-details/:id', customerAccountDetailsChange);
route.put('/personal-details/:id', updateCustomerDetails);
// Pass multer middleware before your controller
route.put(
  '/main-details-with-img/:id', 
  upload.single('image'), 
  updateCustomerMainDetails
);
route.get('/nav-side-bars-data/:cus_id', customerSidebarNavBarData);

export default route;