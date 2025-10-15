import express from 'express';
import { sendOTP, verifyUserForgetPassword } from '../controller/OTPVerification.js';

const route = express.Router();

//customer routes
route.post('/user-forget-password', verifyUserForgetPassword);
route.post('/otp-send-forget-password', sendOTP);

export default route;