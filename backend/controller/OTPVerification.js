import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendOTPEmail } from "../middleware/SMS_send.js";


// Function to verify OTP
// export const verifyUserForgetPassword = (req, res) => {
//     const { email, type } = req.body;
//     if (!email || !req.type) {
//         return res.status(400).json({ message: "Email and type are required" });
//     }

//     let query = "";
//     if (type === 1) {
//         query = "SELECT * FROM users WHERE user_email = ? and user_status='1'";
//     } else if (type === 2) {
//         query = "SELECT * FROM customer WHERE cus_email = ? AND cus_status = '1'";
//     } else {
//         return res.status(400).json({ message: "Invalid type" });
//     }

//     db.query(query, [email], (err, results) => {
//         if (err) return res.status(500).json({ message: "Database error", error: err });
//         if (results.length === 0) return res.status(404).json({ message: "User not found" });

//         const user = results[0];
//         // Compare the OTP with the one stored in the database
//         let token= "";
//         if (type === 1) {
//         token = jwt.sign(
//                 { id: user.user_id, name: user.user_first_name, role: user.user_role_id },
//                 process.env.JWT_SECRET,
//                 { expiresIn: process.env.JWT_EXPIRES_IN }
//               );
//     } else if (type === 2) {
//         token = jwt.sign(
//               { id: customer.cus_id, name: customer.cus_first_name, role: customer.cus_role_id },
//               process.env.JWT_SECRET,
//               { expiresIn: process.env.JWT_EXPIRES_IN }
//             );
//     }
        
//           // OTP is valid, proceed with the next steps
//             return res.status(200).json({ error: false,
//       message: "Login successful",
//       token });
        
//     });
// };

// Function to verify OTP
export const verifyUserForgetPassword = (req, res) => {
    const { email, type } = req.body;
    if (!email || !type) {
        return res.status(400).json({ message: "Email and type are required" });
    }

    let query = "";
    if (type === 1) {
        query = "SELECT * FROM users WHERE user_email = ? AND user_status='1'";
    } else if (type === 2 || type === 3) {
        query = "SELECT * FROM customer WHERE cus_email = ? AND cus_status='1'";
    } else {
        return res.status(400).json({ message: "Invalid type" });
    }

    db.query(query, [email], (err, results) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });
        if (results.length === 0) return res.status(404).json({ message: "User not found" });

        const user = results[0];

        // Generate JWT token
        let token = "";
        if (type === 1) {
            token = jwt.sign(
                { id: user.user_id, name: user.user_first_name, role: user.user_role_id },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN }
            );
        } else if (type === 2) {
            token = jwt.sign(
                { id: user.cus_id, name: user.cus_first_name, role: user.cus_role_id },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN }
            );
        }

        return res.status(200).json({
            error: false,
            message: "Login successful",
            token
        });
    });
};

export const sendOTP = (req, res) => {
    const { email, type, otp } = req.body;
    if (!email || !type || !otp) {
        return res.status(400).json({ message: "Email, type, and OTP are required" });
    }

    let query = "";
    if (type === 1) {
        query = "SELECT * FROM users WHERE user_email = ? AND user_status='1'";
    } else if (type === 2) {
        query = "SELECT * FROM customer WHERE cus_email = ? AND cus_status='1'";
    } else if (type === 3) {
    
        //send email logic here
        try{
            sendOTPEmail({ email, name: "Tritcal" , otp });
        }catch (error) {
            console.error("Error sending OTP email:", error);
            return res.status(500).json({ message: "Failed to send OTP email", error });
        }

        return res.status(200).json({
            error: false,
            message: "OTP sent successfully"
        });
        
    } else {
        return res.status(400).json({ message: "Invalid type" });
    }

    db.query(query, [email], (err, results) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });
        if (results.length === 0) return res.status(404).json({ message: "User not found" });

        const user = results[0];

        //send email logic here
        try{
            sendOTPEmail({ email, name: user.user_first_name || user.cus_first_name, otp });
        }catch (error) {
            console.error("Error sending OTP email:", error);
            return res.status(500).json({ message: "Failed to send OTP email", error });
        }

        return res.status(200).json({
            error: false,
            message: "OTP sent successfully"
        });
    });

};
