import nodemailer from "nodemailer";
import dotenv from "dotenv";
import crypto from "crypto";
dotenv.config();

export const sendOTPEmail = async ({ email, name, otp }) => {
    if (!email || !name || !otp) {
        throw new Error("Missing parameters for sending OTP");
    }
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'OTP Verification',
        html: `
            <h2>Welcome ${name}!</h2>
            <p>Your OTP is: <strong>${otp}</strong></p>
            

        <mark>Tritcal International (Pvt) Ltd</mark>
    `
    };

    await transporter.sendMail(mailOptions);
    
};

/**
 * Generate a truly unique transaction ID
 */
function generateUniqueTransactionId() {
  const timestamp = Date.now();
  const randomPart = Math.random().toString(36).substring(2, 15);
  const randomNum = Math.floor(Math.random() * 1000000);
  const randomExtra = Math.random().toString(36).substring(2, 10);
  return `TXN_${timestamp}_${randomPart}_${randomNum}_${randomExtra}`;
}

/**
 * Normalize phone number to Dialog format (94XXXXXXXXX)
 */
function normalizePhone(phoneNumber) {
  let trimmed = phoneNumber.trim();

  // If starts with +94, remove the +
  if (trimmed.startsWith("+94")) return trimmed.slice(1);
  
  // If already starts with 94
  if (trimmed.startsWith("94")) return trimmed;

  // If starts with 0, replace with 94
  if (trimmed.startsWith("0")) return `94${trimmed.slice(1)}`;

  // If it's just 9 digits starting with 7
  if (/^[0-9]{9}$/.test(trimmed) && trimmed.startsWith("7")) {
    return `94${trimmed}`;
  }

  return trimmed;
}

/**
 * Send SMS via Dialog eSMS API
 */
export const sendSMSDialog = async ({ phone, message }) => {
  if (!phone || !message) {
    throw new Error("Missing phone number or message content");
  }

  const normalizedPhone = normalizePhone(phone);
  console.log("<<<<<<< "); // Debug log
  console.log('Normalized Phone:', normalizedPhone); // Debug log
  console.log('Message Content:', message); // Debug log
  console.log("Send SMS customer and Admin - Dialog API");
  console.log(">>>>>>>> ");
  // try {
  //   // Step 1: Get authentication token
  //   const tokenResponse = await fetch('https://esms.dialog.lk/api/v1/login', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({
  //       username: process.env.DIALOG_SMS_USERNAME,
  //       password: process.env.DIALOG_SMS_PASSWORD
  //     })
  //   });

  //   const tokenData = await tokenResponse.json();

  //   if (tokenData.status !== 'success') {
  //     console.error('Dialog SMS Token Error:', tokenData);
  //     throw new Error(`Failed to get authentication token: ${tokenData.errCode || 'Unknown error'}`);
  //   }

  //   const authToken = tokenData.token;

  //   // Step 2: Send SMS with unique transaction ID
  //   const uniqueTransactionId = generateUniqueTransactionId();
    
  //   console.log('Sending SMS with transaction ID:', uniqueTransactionId); // Debug log
    
  //   const smsResponse = await fetch('https://esms.dialog.lk/api/v1/sms', {
  //     method: 'POST',
  //     headers: {
  //       'Authorization': `Bearer ${authToken}`,
  //       'Content-Type': 'application/json'
  //     },
  //     body: JSON.stringify({
  //       sourceAddress: process.env.DIALOG_SMS_SENDER,
  //       msisdn: [{ mobile: normalizedPhone }],
  //       transaction_id: uniqueTransactionId,
  //       message: message
  //     })
  //   });

  //   const smsData = await smsResponse.json();

  //   if (smsData.status !== 'success') {
  //     console.error('Dialog SMS Error:', smsData);
  //     throw new Error(`Failed to send SMS: ${smsData.errCode || 'Unknown error'}`);
  //   }

  //   console.log('SMS sent successfully:', smsData);
  //   return {
  //     isSuccess: true,
  //     message: 'SMS sent successfully',
  //     transactionId: uniqueTransactionId,
  //     campaignId: smsData.data?.campaignId,
  //     details: smsData
  //   };

  // } catch (error) {
  //   console.error('SMS sending error:', error);
  //   throw new Error(`SMS sending failed: ${error.message}`);
  // }

};