import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
// import {
//   sendOTPCustomerCreate,
//   sendSMSDialog,
// } from "../middleware/SMS_send.js";
dotenv.config();

export const customerLogin = (req, res) => {
  const { cus_username, cus_password } = req.body;

  if (!cus_username || !cus_password) {
    return res
      .status(400)
      .json({ error: true, message: "Email/Phone and password are required" });
  }

  const sql =
    "SELECT * FROM customer WHERE (cus_email = ? OR cus_phone_number = ?) AND cus_status = '1'";

  db.query(sql, [cus_username, cus_username], async (err, data) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ error: true, message: "Database error" });
    }

    if (data.length === 0) {
      return res
        .status(404)
        .json({ error: true, message: "Customer not found" });
    }

    const customer = data[0];

    // compare password
    const isPasswordValid = await bcrypt.compare(
      cus_password,
      customer.cus_password
    );
    if (!isPasswordValid) {
      return res.status(401).json({ error: true, message: "Invalid password" });
    }

    // generate token
    const token = jwt.sign(
      {
        id: customer.cus_id,
        name: customer.cus_first_name,
        role: customer.cus_role_id,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return res.status(200).json({
      error: false,
      message: "Login successful",
      token,
    });
  });
};

export const sendSMSotpMessage = (req, res) => {
  const { phone, name, otp } = req.body;
  try {
    // sendOTPSMSForgotPassword({ phone, name, otp });
    return res.status(200).json({ message: "OTP sent successfullly" });
  } catch (error) {
    console.error("Error sending OTP:", error);
    res.status(500).json({ error: true, message: "Failed to send OTP" });
  }
};

export const customerBio = (req, res) => {
  const customerId = req.params.id;
  const q = `
SELECT 
cus_first_name,cus_last_name,cus_last_login,cus_date_of_updated,
COALESCE(cus_company_name, 'N/A') AS cus_company_name,
COALESCE(cus_company_city, 'Unknown') AS cus_company_city,
COALESCE(cus_designation, 'None') AS cus_designation,
COALESCE(cus_linkedin_url, '-') AS cus_linkedin_url,
COALESCE(cus_facebook_url, '-') AS cus_facebook_url,
COALESCE(cus_img_url, 'no-img.png') AS cus_img_url
FROM customer 
WHERE cus_id = ?`;

  db.query(q, [customerId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res
        .status(404)
        .json({ error: true, message: "Customer not found" });
    return res.status(200).json({ error: false, customer: data[0] });
  });
};

export const customerCompanyInfo = (req, res) => {
  const customerId = req.params.id;
  const q = `
SELECT 
cus_nic,cus_company_name,cus_company_address,cus_company_city,cus_company_phone_number
FROM customer 
WHERE cus_id = ?`;

  db.query(q, [customerId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res
        .status(404)
        .json({ error: true, message: "Customer not found" });
    return res.status(200).json({ error: false, customer: data[0] });
  });
};

export const customerAccountInfo = (req, res) => {
  const customerId = req.params.id;
  const q = `
SELECT 
cus_phone_number,cus_email
FROM customer 
WHERE cus_id = ?`;

  db.query(q, [customerId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res
        .status(404)
        .json({ error: true, message: "Customer not found" });
    return res.status(200).json({ error: false, customer: data[0] });
  });
};

export const AllCustomerList = (req, res) => {
  const q = `
Select cus_id,cus_first_name,cus_company_name,cus_designation,cus_phone_number,cus_status,cus_img_url,
(       SELECT COUNT(p.project_id) 
        FROM project p 
        WHERE p.pro_customer_id = customer.cus_id
) AS project_count,
cus_email
from customer;
`;
  db.query(q, (err, data) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Database error" });
    }
    if (data.length === 0) {
      return res
        .status(404)
        .json({ error: true, message: "Not customer found" });
    }
    return res.status(200).json({ error: false, customers: data });
  });
};

export const AllCustomerDetailsForUpdate = (req, res) => {
  const q = `
SELECT 
    cus_status,
    cus_img_url,
    cus_first_name,
    cus_last_name,
    cus_email,
    cus_phone_number,
    cus_designation,
    cus_company_city,
    cus_facebook_url,
    cus_linkedin_url,
    cus_nic,
    cus_company_name,
    cus_company_address,
    cus_company_phone_number
FROM customer
WHERE cus_id = ?; -- or use another unique identifier

`;
  db.query(q, [req.params.id], (err, data) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Database error" });
    }
    if (data.length === 0) {
      return res
        .status(404)
        .json({ error: true, message: "Not customer found" });
    }
    return res.status(200).json({ error: false, customers: data[0] });
  });
};

export const CustomerDetailsUpdate = (req, res) => {
  const {
    cus_id,
    cus_first_name,
    cus_last_name,
    cus_company_name,
    cus_company_address,
    cus_company_city,
    cus_company_phone_number,
    cus_designation,
    cus_nic,
    cus_facebook_url,
    cus_linkedin_url,
    cus_img_url,
  } = req.body;

  const q = `
UPDATE customer SET
cus_first_name = ?,
cus_last_name = ?,
cus_company_name = ?,
cus_company_address = ?,
cus_company_city = ?,
cus_company_phone_number = ?,
cus_designation = ?,
cus_nic = ?,
cus_facebook_url = ?,
cus_linkedin_url = ?,
cus_img_url = ?
WHERE cus_id = ?`;

  const values = [
    cus_first_name,
    cus_last_name,
    cus_company_name,
    cus_company_address,
    cus_company_city,
    cus_company_phone_number,
    cus_designation,
    cus_nic,
    cus_facebook_url,
    cus_linkedin_url,
    cus_img_url,
    cus_id,
  ];

  db.query(q, values, (err, data) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Database error" });
    }
    return res
      .status(200)
      .json({ error: false, message: "Profile updated successfully" });
  });
};

export const createCustomer = async (req, res) => {
  const {
    cus_first_name,
    cus_last_name,
    cus_phone_number,
    cus_nic,
    cus_email,
    cus_password,
    cus_company_name,
  } = req.body;

  // Validate request
  if (
    !cus_phone_number ||
    !cus_email ||
    !cus_first_name ||
    !cus_last_name ||
    !cus_nic ||
    !cus_password ||
    !cus_company_name
  ) {
    return res
      .status(400)
      .json({ error: true, message: "All fields are required" });
  }

  const validateUniquePhoneNumber = () => {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT cus_id FROM customer WHERE cus_phone_number = ? or cus_nic = ? or  cus_email = ?",
        [cus_phone_number, cus_nic, cus_email],
        (err, data) => {
          if (err) return reject(new Error("Database error"));
          if (data.length > 0)
            return reject(
              new Error("Phone number, NIC or email already in use")
            );
          resolve();
        }
      );
    });
  };

  try {
    await validateUniquePhoneNumber();
  } catch (error) {
    return res.status(400).json({ error: true, message: error.message });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(cus_password, 10);

  // Create user
  const customer = {
    cus_first_name,
    cus_last_name,
    cus_phone_number,
    cus_nic,
    cus_email,
    cus_password: hashedPassword,
    cus_company_name,
    cus_status: 1, // active by default
  };
  db.query("INSERT INTO customer SET ?", customer, (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ error: true, message: "Error creating customer" });
    }
    // Generate OTP (6 digits)
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min
    // await transporter.sendMail(mailOptions);
    // // Pass updated customer to next middleware or response
    // req.customer = { cus_email, cus_first_name, cus_phone_number, otp, otpExpiry };
    // next();
    let isSendMail = false;
    let message = "";
    try {
      sendOTPCustomerCreate({
        email: cus_email,
        name: cus_first_name,
        phone_number: cus_phone_number,
        otp,
        otpExpiry,
      });
      isSendMail = true;
      message = "Customer created successfully";
    } catch (error) {
      message = "Error sending OTP";
      isSendMail = false;
    }

    res.status(201).json({
      error: false,
      message: message,
      customerId: result.insertId,
      otp: otp,
      otpExpiry: otpExpiry,
      isSendMail: isSendMail,
    });
  });
};

export const customerAccountDetailsChange = async (req, res) => {
  const customerId = req.params.id;
  const { cus_phone_number, cus_email, cus_password } = req.body;

  // At least one field must be provided
  if (!cus_phone_number && !cus_email && !cus_password) {
    return res.status(400).json({
      error: true,
      message:
        "At least one field (phone number, email, or password) is required",
    });
  }

  // Validate phone/email uniqueness
  const validateUnique = () => {
    return new Promise((resolve, reject) => {
      if (!cus_phone_number && !cus_email) return resolve();

      let conditions = [];
      let params = [];

      if (cus_phone_number) {
        conditions.push("cus_phone_number = ?");
        params.push(cus_phone_number);
      }

      if (cus_email) {
        conditions.push("cus_email = ?");
        params.push(cus_email);
      }

      const query = `SELECT cus_id FROM customer WHERE (${conditions.join(
        " OR "
      )}) AND cus_id != ?`;
      params.push(customerId);

      db.query(query, params, (err, data) => {
        if (err) return reject("Database error");
        if (data.length > 0)
          return reject("Phone number or email already in use");
        resolve();
      });
    });
  };

  try {
    await validateUnique();
  } catch (error) {
    return res.status(400).json({ error: true, message: error });
  }

  // Build dynamic update
  const fields = [];
  const values = [];

  if (cus_phone_number) {
    fields.push("cus_phone_number = ?");
    values.push(cus_phone_number);
  }

  if (cus_email) {
    fields.push("cus_email = ?");
    values.push(cus_email);
  }

  if (cus_password) {
    const hashedPassword = await bcrypt.hash(cus_password, 10);
    fields.push("cus_password = ?");
    values.push(hashedPassword);
  }

  if (fields.length === 0) {
    return res.status(400).json({ error: true, message: "Nothing to update" });
  }

  const updateQuery = `UPDATE customer SET ${fields.join(
    ", "
  )} WHERE cus_id = ?`;
  values.push(customerId);

  db.query(updateQuery, values, (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ error: true, message: "Error updating account details" });
    }

    res.status(200).json({
      error: false,
      message: "Account details updated successfully",
      customerId: customerId,
    });
  });
};

export const updateCustomerDetails = (req, res) => {
  const customerId = req.params.id;
  const {
    cus_company_name,
    cus_company_address,
    cus_company_city,
    cus_company_phone_number,
    cus_nic,
  } = req.body;

  const q = `
UPDATE customer SET
cus_company_name = ?,
cus_company_address = ?,
cus_company_city = ?,
cus_company_phone_number = ?,
cus_nic = ?
WHERE cus_id = ?`;

  const values = [
    cus_company_name,
    cus_company_address,
    cus_company_city,
    cus_company_phone_number,
    cus_nic,
    customerId,
  ];

  db.query(q, values, (err, data) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Database error" });
    }
    return res
      .status(200)
      .json({ error: false, message: "Profile updated successfully" });
  });
};

export const customerSidebarNavBarData = (req, res) => {
  const customerId = req.params.cus_id;
  const q = `
SELECT 
  cus_first_name,
  cus_last_name,
  cus_img_url,
  cus_company_name,
  DATE_FORMAT(cus_last_login, '%m/%d: %l.%i%p') AS last_login
FROM customer
WHERE cus_id = ?`;
  db.query(q, [customerId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res
        .status(404)
        .json({ error: true, message: "Customer not found" });
    return res.status(200).json({ error: false, customer: data[0] });
  });
};
