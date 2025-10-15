import db from "../config/db.js";
import dotenv from "dotenv";
import multer from 'multer';
import path from 'path';
dotenv.config();

// Set storage for multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // folder to save images
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

export const upload = multer({ storage: storage });

// Controller function
export const updateCustomerMainDetails = async (req, res) => {
  try {
    const customerId = req.params.id;

    // Get form fields
    const {
      cus_first_name,
      cus_last_name,
      cus_designation,
      cus_facebook_url,
      cus_linkedin_url
    } = req.body;

    let cus_img_url = null;

    // If file uploaded
    if (req.file) {
      cus_img_url = `/uploads/${req.file.filename}`; // save relative path
    }

    // Prepare update object
    const updateData = {
      cus_first_name,
      cus_last_name,
      cus_designation,
      cus_facebook_url,
      cus_linkedin_url,
    };

    console.log("Update Data:", updateData);


    if (cus_img_url) {
      updateData.cus_img_url = cus_img_url;
    }

    // Update database (replace with your actual DB update function)
    // const [result] = await db.query(
    //   "UPDATE customer SET ? WHERE cus_id = ?",
    //   [updateData, customerId]
    // );
const [result] = await db.promise().query("UPDATE customer SET ? WHERE cus_id = ?", [updateData, customerId]);


    res.status(200).json({ message: "Customer updated", cus_img_url });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating customer" });
  }
};
