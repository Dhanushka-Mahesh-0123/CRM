import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const createEmployee = async (req, res) => {
  const {
    emp_fullname,
    emp_date_of_birth,
    emp_address,
    emp_city,
    emp_gender,
    emp_qualification,
    emp_nic,
    emp_phone_number,
    emp_personal_email,
    emp_job_title,
    emp_department,
    emp_date_of_hire,
  } = req.body;

  // Validate request
  if (
    !emp_fullname ||
    !emp_date_of_birth ||
    !emp_address ||
    !emp_city ||
    !emp_gender ||
    !emp_qualification ||
    !emp_nic ||
    !emp_phone_number ||
    !emp_personal_email ||
    !emp_job_title ||
    !emp_department ||
    !emp_date_of_hire
  ) {
    return res
      .status(400)
      .json({ error: true, message: "All fields are required" });
  }

  const validateUniquePhoneNumber = () => {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT employee_id FROM employee WHERE emp_phone_number = ? or emp_nic = ? or  emp_personal_email = ? ",
        [emp_phone_number, emp_nic, emp_personal_email],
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

  // Create user
  const employee = {
    emp_fullname,
    emp_date_of_birth,
    emp_address,
    emp_city,
    emp_gender,
    emp_qualification,
    emp_nic,
    emp_phone_number,
    emp_personal_email,
    emp_job_title,
    emp_department,
    emp_date_of_hire,
  };
  db.query("INSERT INTO employee SET ?", employee, (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ error: true, message: "Error creating employee" });
    }
    res.status(201).json({
      error: false,
      message: "Employee created successfully",
      employeeId: result.insertId,
    });
  });
};

export const updateEmployee = async (req, res) => {
  const employeeId = req.params.id;
  const {
    emp_fullname,
    emp_date_of_birth,
    emp_address,
    emp_city,
    emp_gender,
    emp_qualification,
    emp_nic,
    emp_phone_number,
    emp_personal_email,
    emp_company_email,
    emp_job_title,
    emp_department,
    emp_date_of_hire,
  } = req.body;

  // Validate request
  if (
    !emp_fullname ||
    !emp_date_of_birth ||
    !emp_address ||
    !emp_city ||
    !emp_gender ||
    !emp_qualification ||
    !emp_nic ||
    !emp_phone_number ||
    !emp_personal_email ||
    !emp_company_email ||
    !emp_job_title ||
    !emp_department ||
    !emp_date_of_hire
  ) {
    return res
      .status(400)
      .json({ error: true, message: "All fields are required" });
  }

  //need check have phone number, nic, personal email, company email already in use by other employee

  // Update user
  const employee = {
    emp_fullname,
    emp_date_of_birth,
    emp_address,
    emp_city,
    emp_gender,
    emp_qualification,
    emp_nic,
    emp_phone_number,
    emp_personal_email,
    emp_company_email,
    emp_job_title,
    emp_department,
    emp_date_of_hire,
  };
  db.query(
    "UPDATE employee SET ? WHERE employee_id = ?",
    [employee, employeeId],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json({ error: true, message: "Error updating employee" + err });
      }
      res.status(200).json({
        error: false,
        message: "Employee updated successfully",
        employeeId: employeeId,
      });
    }
  );
};

export const loginUser = (req, res) => {
  const { user_email, user_password } = req.body;
  if (!user_email || !user_password) {
    return res
      .status(400)
      .json({ error: true, message: "Email and password are required" });
  }
  db.query(
    "SELECT * FROM users WHERE user_email = ? and user_status='1'",
    [user_email],
    async (err, data) => {
      if (err) {
        return res.status(500).json({ error: true, message: "Database error" });
      }
      if (data.length === 0) {
        return res.status(404).json({ error: true, message: "User not found" });
      }
      const user = data[0];
      const isPasswordValid = await bcrypt.compare(
        user_password,
        user.user_password
      );
      if (!isPasswordValid) {
        return res
          .status(401)
          .json({ error: true, message: "Invalid password" });
      }
      
      // Generate JWT
      const token = jwt.sign(
        { id: user.user_id, name: user.user_first_name, role: user.user_role_id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      // // Verifying
      // jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      //   if (err) return res.status(401).json({ error: "Invalid token" });
      //   req.user = decoded;
      //   next();
      // });

      res
        .status(200)
        .json({ error: false, message: "Login successful", token });
    }
  );
};

export const employeeBio = (req, res) => {
  const userId = req.params.id;
  const q = `
SELECT e.emp_fullname,
    r.role_name,
    e.emp_job_title,
    e.emp_department,
    e.emp_img_url,
    u.user_last_login,
    e.emp_date_of_updated
FROM users u
JOIN employee e ON u.user_staff_id = e.employee_id
JOIN role r ON u.user_role_id = r.role_id
WHERE u.user_id = ?`;

  db.query(q, [userId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "User not found" });
    return res.status(200).json({ error: false, user: data[0] });
  });
};


export const customerCompanyInfo = (req, res) => {
  const userId = req.params.id;
  const q = `
SELECT u.user_first_name,
    u.user_email,
    e.emp_date_of_birth,
    e.emp_address,
    e.emp_city,
    e.emp_gender,
    e.emp_nic,
    e.emp_company_email,
    e.emp_date_of_hire,
    e.emp_qualification,
    u.user_last_login,
    e.emp_date_of_updated
FROM users u
JOIN employee e ON u.user_staff_id = e.employee_id
JOIN role r ON u.user_role_id = r.role_id
WHERE u.user_id = ?`;

  db.query(q, [userId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "User not found" });
    return res.status(200).json({ error: false, user: data[0] });
  });
};


export const AllEmployeesList = (req, res) => {
  const q = `
    SELECT 
      e.employee_id,
      e.emp_fullname,
      CONCAT(e.emp_job_title, ' | ', e.emp_department) AS job_title,
      e.emp_company_email,
      e.emp_status,
      EXISTS (
        SELECT 1 
        FROM users u 
        WHERE u.user_staff_id = e.employee_id
      ) AS has_user,
      (
        SELECT COUNT(t.task_id) 
        FROM tasks t 
        WHERE t.task_develop_employee_id = e.employee_id
      ) AS task_count
    FROM employee e
    WHERE e.emp_status = 1;
`;
  db.query(q, (err, data) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Database error" });
    }
    if (data.length === 0) {
      return res.status(404).json({ error: true, message: "Not employees found" });
    }
    return res.status(200).json({ error: false, employees: data });
  });
};

export const AllUsersList = (req, res) => {
  const q = `
    Select 
user_id,
user_first_name,
user_email,
user_status,
e.emp_address,
e.emp_phone_number,
emp_job_title,
emp_department,
emp_status,
(       SELECT COUNT(p.project_id) 
        FROM project p 
        WHERE p.pro_developer_id = e.employee_id
) AS project_count
from users u
join employee e on u.user_staff_id=e.employee_id;
`;
  db.query(q, (err, data) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Database error" });
    }
    if (data.length === 0) {
      return res.status(404).json({ error: true, message: "Not users found" });
    }
    return res.status(200).json({ error: false, users: data });
  });
};


export const employeeAccountInfo = (req, res) => {
  const userId = req.params.id;
  const q = `
SELECT 
    u.user_email,
    e.emp_personal_email,
    r.role_name,
    e.emp_phone_number
FROM users u
JOIN employee e ON u.user_staff_id = e.employee_id
JOIN role r ON u.user_role_id = r.role_id
WHERE u.user_id = ?`;

  db.query(q, [userId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error"+err });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "User not found" });
    return res.status(200).json({ error: false, user: data[0] });
  });
};


export const accountDetailsChange = async (req, res) => {
  const userId = req.params.id; // Assuming user ID is available in req.user
  const { user_email, user_password, user_role_id, user_staff_id } = req.body;
  if (!user_email && !user_password && !user_role_id && !user_staff_id) {
    return res
      .status(400)
      .json({
        error: true,
        message:
          "At least one field (email, password, role ID, or staff ID) is required",
      });
  }

  const validateUniquePhoneNumber = () => {
    return new Promise((resolve, reject) => {
      if (!user_email) return resolve();
      db.query(
        "SELECT user_id FROM users WHERE user_email = ? AND user_id != ?",
        [user_email, userId],
        (err, data) => {
          if (err) return reject("Database error");
          if (data.length > 0) return reject("Email already in use");
          resolve();
        }
      );
    });
  };

  try {
    await validateUniquePhoneNumber();
  } catch (error) {
    return res.status(400).json({ error: true, message: error });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(user_password, 10);

  db.query(
    "UPDATE users SET user_email = ?, user_password = ?, user_role_id = ?, user_staff_id = ? WHERE user_id = ?",
    [user_email, hashedPassword, user_role_id, user_staff_id, userId],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json({ error: true, message: "Error updating account details" });
      }
      res
        .status(200)
        .json({
          error: false,
          message: "Account details updated successfully",
          userId: userId,
        });
    }
  );
};

export const createUser = async (req, res) => {
  const {
    user_first_name,
    user_email,
    user_password,
    user_role_id,
    user_staff_id,
  } = req.body;

  // Validate request
  if (
    !user_first_name ||
    !user_email ||
    !user_password ||
    !user_role_id ||
    !user_staff_id
  ) {
    return res
      .status(400)
      .json({ error: true, message: "All fields are required" });
  }

  const validateUniquePhoneNumber = () => {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT user_id FROM users WHERE user_email = ?",
        [user_email],
        (err, data) => {
          if (err) return reject(new Error("Database error"));
          if (data.length > 0) return reject(new Error("Email already in use"));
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

  try {
    await validateUniquePhoneNumber();
  } catch (error) {
    return res.status(400).json({ error: true, message: error.message });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(user_password, 10);

  // Create user
  const user = {
    user_first_name,
    user_email,
    user_role_id,
    user_staff_id,
    user_password: hashedPassword,
  };
  db.query("INSERT INTO users SET ?", user, (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ error: true, message: "Error creating user" });
    }
    res
      .status(201)
      .json({
        error: false,
        message: "User created successfully",
        userId: result.insertId,
      });
  });
};

export const getAllEmployeesDetailsForUpdate = (req, res) => {
  const userId = req.params.id;
  const q = `
SELECT 
e.emp_fullname,
    u.user_first_name,
    e.emp_nic,
    e.emp_date_of_birth,
    u.user_email,  
    e.emp_address,
    e.emp_city,
    e.emp_img_url,
    e.emp_gender
FROM users u
JOIN employee e ON u.user_staff_id = e.employee_id
WHERE u.user_id = ?`;
  db.query(q, [userId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "User not found" });
    return res.status(200).json({ error: false, employees: data[0] });
  }
  );
};

export const getDevelopersList=(req, res) => {
  try {
    const q = "SELECT user_id,user_first_name FROM users where user_role_id=2";
    db.query(q, (err, data) => {
      if (err)
        return res.status(500).json({ error: true, message: "Database error" });
      
      if (data.length === 0)
        return res
          .status(404)
          .json({ error: true, message: "No Developers found" });
      return res.status(200).json({ error: false, developers: data });
    });
  } catch (error) {
    return res.status(500).json({ error: true, message: error.message });
  }
};

export const EmployeeDataGet = (req, res) => {
  const userId = req.params.id;
  const q = `
SELECT 
e.employee_id,
u.user_first_name,
u.user_email,    
e.emp_job_title,
e.emp_department,
r.role_name,
r.role_id
FROM users u
JOIN employee e ON u.user_staff_id = e.employee_id
join role r on r.role_id=u.user_role_id
WHERE u.user_id = ?`;
  db.query(q, [userId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "User not found" });
    return res.status(200).json({ error: false, employees: data[0] });
  }
  );
};

export const getUsersRoles = (req, res) => {
  const q = `SELECT * FROM role WHERE role_name != 'Admin' and role_name != 'Customer'`;

  db.query(q, (err, data) => {
    if (err) {
      console.error("Error fetching roles:", err);
      return res.status(500).json({ error: true, message: "Database error", details: err });
    }
    return res.status(200).json({ error: false, roles: data });
  });
};

export const getEmployeeListForCreateUsers = (req, res) => {
  const q = `
    SELECT 
      e.employee_id, 
      e.emp_fullname
    FROM employee e
    LEFT JOIN users u 
      ON u.user_staff_id = e.employee_id
    WHERE u.user_staff_id IS NULL
  `;

  db.query(q, (err, data) => {
    if (err) {
      console.error("Error fetching employees without users:", err);
      return res.status(500).json({ error: true, message: "Database error", details: err });
    }
    return res.status(200).json({ error: false, employees: data });
  });
};

export const updateUser = async (req, res) => {
  const userId = req.params.id;
  const { user_first_name,user_email,user_role_id,user_status } = req.body;

  // Validate request
  if (!user_first_name) {
    return res
      .status(400)
      .json({ error: true, message: "All fields are required" });
  }

  // Update user
  const user = { user_first_name,user_email,user_role_id,user_status };
  db.query(
    "UPDATE users SET ? WHERE user_id = ?",
    [user, userId],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json({ error: true, message: "Error updating user" });
      }
      res
        .status(200)
        .json({
          error: false,
          message: "User updated successfully",
          userId: userId,
        });
    }
  );
};


export const getEmpolyeeDataAdminPage = (req, res) => {
  const emp_id = req.params.emp_id;
  const q = `
SELECT 
  e.employee_id,
  e.emp_fullname,
  e.emp_job_title,
  e.emp_department,
  e.emp_date_of_hire,
  e.emp_date_of_birth,
  e.emp_personal_email,
  e.emp_company_email,
  e.emp_gender,
  e.emp_img_url,

  -- check if this employee has a system user account
  EXISTS (
    SELECT 1 
    FROM users u 
    WHERE u.user_staff_id = e.employee_id
  ) AS has_user,

  -- total tasks
  (
    SELECT COUNT(t.task_id) 
    FROM tasks t 
    WHERE t.task_develop_employee_id = e.employee_id
  ) AS total_tasks,

  -- completed tasks
  (
    SELECT COUNT(t.task_id) 
    FROM tasks t 
    WHERE t.task_develop_employee_id = e.employee_id 
      AND t.task_status_id = 3
  ) AS complete_tasks,

  -- ongoing tasks
  (
    SELECT COUNT(t.task_id) 
    FROM tasks t 
    WHERE t.task_develop_employee_id = e.employee_id 
      AND t.task_status_id = 2
  ) AS ongoing_tasks,

  -- pending tasks
  (
    SELECT COUNT(t.task_id) 
    FROM tasks t 
    WHERE t.task_develop_employee_id = e.employee_id 
      AND t.task_status_id = 1
  ) AS pending_tasks

FROM employee e
WHERE e.employee_id = ?`;
  db.query(q, [emp_id], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "User not found" });
    return res.status(200).json({ error: false, employees: data[0] });
  }
  );
};

export const getEmployeeAAllDataAdminUsage = (req, res) => {
  const emp_id = req.params.emp_id;
  const q = `
SELECT 
    e.employee_id,
    e.emp_fullname,
    e.emp_job_title,
    e.emp_department,
    e.emp_img_url,
    e.emp_personal_email,
    e.emp_phone_number,
    e.emp_date_of_birth,
    e.emp_address,
    e.emp_city,
    e.emp_gender,
    e.emp_nic,
    e.emp_company_email,
    e.emp_date_of_hire,
    e.emp_qualification,

    -- check if this employee has a system user account
    IF(
        EXISTS (
            SELECT 1 
            FROM users u 
            WHERE u.user_staff_id = e.employee_id
        ), 
        1, 
        0
    ) AS has_user,

    -- total tasks
    COUNT(t.task_id) AS total_tasks,

    -- completed tasks
    SUM(CASE WHEN t.task_status_id = 3 THEN 1 ELSE 0 END) AS complete_tasks,

    -- ongoing tasks
    SUM(CASE WHEN t.task_status_id = 2 THEN 1 ELSE 0 END) AS ongoing_tasks,

    -- pending tasks
    SUM(CASE WHEN t.task_status_id = 1 THEN 1 ELSE 0 END) AS pending_tasks

FROM employee e
LEFT JOIN tasks t ON t.task_develop_employee_id = e.employee_id
WHERE e.employee_id = ?
GROUP BY e.employee_id;

  `;

//   SELECT 
//     e.employee_id,
//     e.emp_fullname,
//     e.emp_job_title,
//     e.emp_department,
//     e.emp_img_url,
//     e.emp_personal_email,
//     e.emp_phone_number,
//     e.emp_date_of_birth,
//     e.emp_address,
//     e.emp_city,
//     e.emp_gender,
//     e.emp_nic,
//     e.emp_company_email,
//     e.emp_date_of_hire,
//     e.emp_qualification,

//     - check if this employee has a system user account
//     IF(EXISTS (
//         SELECT 1 
//         FROM users u 
//      -   WHERE u.user_staff_id = e.employee_id
//     ), 1, 0) AS has_user,

//     -- total tasks
//     COUNT(t.task_id) AS total_tasks,

//     -- completed tasks
//     SUM(CASE WHEN t.task_status_id = 3 THEN 1 ELSE 0 END) AS complete_tasks,

//     -- ongoing tasks
//     SUM(CASE WHEN t.task_status_id = 2 THEN 1 ELSE 0 END) AS ongoing_tasks,

//     -- pending tasks
//     SUM(CASE WHEN t.task_status_id = 1 THEN 1 ELSE 0 END) AS pending_tasks

// FROM employee e
// LEFT JOIN tasks t ON t.task_develop_employee_id = e.employee_id
// WHERE e.employee_id = ?
// GROUP BY e.employee_id;



  db.query(q, [emp_id], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "User not found" });
    return res.status(200).json({ error: false, employees: data[0] });
  }
  );  

};

export const updateEmployeeAdminPage = async (req, res) => {
  const employee_id = req.params.emp_id;
  const {
    emp_fullname,
    emp_job_title,
    emp_department,
    emp_img_url,
    emp_personal_email,
    emp_phone_number,
    emp_date_of_birth,
    emp_address,
    emp_city,
    emp_gender,
    emp_nic,
    emp_company_email,
    emp_date_of_hire,
    emp_qualification,
  } = req.body;

  // ✅ Validate required fields
  if (
    !emp_fullname ||
    !emp_job_title ||
    !emp_department ||
    !emp_personal_email ||
    !emp_phone_number ||
    !emp_date_of_birth ||
    !emp_address ||
    !emp_city ||
    !emp_gender ||
    !emp_nic ||
    !emp_company_email ||
    !emp_date_of_hire ||
    !emp_qualification
  ) {
    return res.status(400).json({
      error: true,
      message: "All fields are required",
    });
  }
  
  const q = `
    UPDATE employee SET 
      emp_fullname = ?,
      emp_job_title = ?,
      emp_department = ?,
      emp_personal_email = ?,
      emp_phone_number = ?,
      emp_nic = ?,
      emp_company_email = ?,
      emp_qualification = ?
    WHERE employee_id = ?;
  `;

  const values = [
    emp_fullname,
    emp_job_title,
    emp_department,
    emp_personal_email,
    emp_phone_number,
    emp_nic,
    emp_company_email,
    emp_qualification,
    employee_id,
  ];

  db.query(q, values, (err, result) => {
    if (err) {
      console.error("Error updating employee:", err);
      return res
        .status(500)
        .json({ error: true, message: "Error updating employee" });
    }

    return res.status(200).json({
      error: false,
      message: "Employee updated successfully",
      employee_id,
    });
  });
};

export const getEmployeeListForAssignTTask = (req, res) => {
  const q = `
    select employee_id,emp_fullname
from employee where emp_status=1;
  `;
  db.query(q, (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    return res.status(200).json({ error: false, employees: data });
  });
};
