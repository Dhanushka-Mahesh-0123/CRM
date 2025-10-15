import db from "../config/db.js";
import { sendSMSDialog } from "../middleware/SMS_send.js";

export const customerProjects = (req, res) => {
  const customerId = req.params.id;
  const q = `SELECT 
  p.project_id,
  p.pro_title,
  p.pro_img_url,
  p.pro_status_id,
  p.pro_start_date,
  p.pro_end_date,
  p.pro_developer_id,
  p.pro_category_id,
  p.pro_description,
  p.pro_technologies,
  s.status_name
FROM project p
JOIN projectstatus s 
  ON p.pro_status_id = s.pro_status_id
WHERE p.pro_customer_id = ?`;

  db.query(q, [customerId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res
        .status(404)
        .json({ error: true, message: "Customer not found" });
    return res.status(200).json({ error: false, projects: data });
  });
};

export const getProjectStatus = (req, res) => {
  try {
    const q = "SELECT * FROM projectstatus";
    db.query(q, (err, data) => {
      if (err)
        return res.status(500).json({ error: true, message: "Database error" });

      if (data.length === 0)
        return res
          .status(404)
          .json({ error: true, message: "No project status found" });
      return res.status(200).json({ error: false, projectStatus: data });
    });
  } catch (error) {
    return res.status(500).json({ error: true, message: error.message });
  }
};

export const getAllProjects = (req, res) => {
  try {
    const q = `
Select 
project_id,pro_title,pro_description,pro_start_date,pro_end_date,c.cus_first_name,c.cus_phone_number,e.emp_fullname,ps.status_name,pc.category_name,pro_technologies,pro_img_url
from project p
Join projectstatus ps on p.pro_status_id=ps.pro_status_id
join projectcategory pc on p.pro_category_id=pc.pro_category_id
join employee e on e.employee_id=p.pro_developer_id
join customer c on c.cus_id=p.pro_customer_id;
`;

    db.query(q, (err, data) => {
      if (err)
        return res.status(500).json({ error: true, message: "Database error" });

      if (data.length === 0)
        return res
          .status(404)
          .json({ error: true, message: "No projects found" });
      return res.status(200).json({ error: false, projects: data });
    });
  } catch (error) {
    return res.status(500).json({ error: true, message: error.message });
  }
};

/*
 * First middleware: Create project in database
 */
export const createProjectCustomer = (req, res, next) => {
  const { pro_title, pro_description, customerId } = req.body;

  const q = `INSERT INTO project(pro_status_id, pro_title, pro_description, pro_customer_id) VALUES(4, ?, ?, ?)`;

  db.query(q, [pro_title, pro_description, customerId], (err, data) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ error: true, message: "Database error" });
    }

    // Store the project ID for next middleware
    req.projectId = data.insertId;
    next();
  });
};

/**
 * Second middleware: Send SMS to customer
 */
export const createProjectCustomerSendSMS = (req, res) => {
  const { customerId } = req.body;

  const q = `SELECT cus_phone_number FROM customer WHERE cus_id=?`;

  db.query(q, [customerId], async (err, data) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ error: true, message: "Database error" });
    }

    if (data.length === 0) {
      return res
        .status(404)
        .json({ error: true, message: "Customer not found" });
    }

    const phoneNumber = data[0].cus_phone_number;
    const message = `New project request received. We will contact you soon. - Tritcal International (Pvt) Ltd.`;

    try {
      const smsResult = await sendSMSDialog({ phone: phoneNumber, message });

      return res.status(200).json({
        error: false,
        message: "Project created and SMS sent successfully",
        projectId: req.projectId,
        customerPhone: phoneNumber,
        // smsTransactionId: smsResult.transactionId
      });
    } catch (error) {
      console.error("Error sending SMS to customer:", error);

      // Still return success since project was created
      return res.status(200).json({
        error: false,
        message: "Project created but SMS failed to send",
        projectId: req.projectId,
        customerPhone: phoneNumber,
        smsError: error.message,
      });
    }
  });
};

export const getOnGoingProjects = (req, res) => {
  const customerId = req.params.id;
  const q = `
  SELECT 
  project_id,pro_title 
  from project 
  where pro_status_id IN (1, 4) and pro_customer_id=?`;
  db.query(q, [customerId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res
        .status(404)
        .json({ error: true, message: "No ongoing projects found" });
    return res.status(200).json({ error: false, projects: data });
  });
};

export const getSingleCustomerPage = (req, res) => {
  const customerId = req.params.id;
  const q = ` 
  SELECT 
  project_id,
  pro_title,
  IFNULL(pro_start_date, 'Not start') AS pro_start_date,
  pro_status_id
FROM project
WHERE pro_customer_id = ?;`;

  db.query(q, [customerId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "No project found" });
    return res.status(200).json({ error: false, projects: data });
  });
};

export const getSingleProjectData = (req, res) => {
  const projectId = req.params.id;
  const q = `
  SELECT 
  *
FROM project
WHERE project_id = ?;`;

  db.query(q, [projectId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "No project found" });
    return res.status(200).json({ error: false, project: data[0] });
  });
};
export const updateProjectDetails = (req, res) => {
  const {
    project_id,
    pro_img_url,
    pro_title,
    pro_description,
    pro_technologies,
    pro_status_id,
    pro_category_id,
    pro_developer_id,
    pro_start_date,
    pro_end_date,
    pro_features,
  } = req.body;


  const q = `
    UPDATE project 
    SET 
      pro_img_url = ?,
      pro_title = ?,
      pro_description = ?,
      pro_technologies = ?,
      pro_feactures = ?,          
      pro_status_id = ?,
      pro_category_id = ?,        
      pro_developer_id = ?,
      pro_start_date = ?,
      pro_end_date = ?
    WHERE project_id = ?`;

  const values = [
    pro_img_url,
    pro_title,
    pro_description,
    pro_technologies,
    pro_features,
    pro_status_id,
    pro_category_id,
    pro_developer_id,
    pro_start_date,
    pro_end_date,
    project_id, 
  ];

  

  db.query(q, values, (err, data) => {
    if (err) {
      console.error("DB Error:", err);
      return res
        .status(500)
        .json({ error: true, message: "Database error", details: err });
    }
    return res
      .status(200)
      .json({ error: false, message: "Project updated successfully" });
  });
};

export const getProjectCategoryList = (req, res) => {
  try {
    const q = "SELECT * FROM projectcategory";
    db.query(q, (err, data) => {
      if (err)
        return res.status(500).json({ error: true, message: "Database error" });

      if (data.length === 0)
        return res
          .status(404)
          .json({ error: true, message: "No project category found" });
      return res.status(200).json({ error: false, projectCategory: data });
    });
  } catch (error) {
    return res.status(500).json({ error: true, message: error.message });
  }
};

export const createNewProject = async (req, res) => {
  const {
    pro_title,
    pro_feactures,
    pro_description,
    pro_start_date,
    pro_end_date,
    pro_customer_id,
    pro_status_id,
    pro_category_id,
    pro_technologies,
  } = req.body;

  // Validate request
  if (
    !pro_title ||
    !pro_description ||
    !pro_start_date ||
    !pro_end_date ||
    !pro_customer_id ||
    !pro_status_id ||
    !pro_category_id ||
    !pro_technologies 
    // !pro_feactures
  ) {
    return res
      .status(400)
      .json({ error: true, message: "All fields are required" });
  }

  // Create project
  const project = {
    pro_title,
    pro_feactures,
    pro_description,
    pro_start_date,
    pro_end_date,
    pro_customer_id,
    pro_status_id,
    pro_category_id,
    pro_technologies,
  };
  db.query("INSERT INTO project SET ?", project, (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ error: true, message: "Error creating project" });
    }
    res.status(201).json({
      error: false,
      message: "Project created successfully",
      projectId: result.insertId,
    });
  });
};

export const getSingleProjectDataAdminPage = (req, res) => {
  const projectId = req.params.id;
  const q = `
SELECT 
  p.project_id,p.pro_title,p.pro_feactures,p.pro_technologies,c.cus_first_name,c.cus_phone_number,u.user_id,u.user_first_name,u.user_email,ps.status_name,p.pro_start_date,p.pro_end_date
FROM project p
join projectstatus ps on ps.pro_status_id=p.pro_status_id
join users u on u.user_id=p.pro_developer_id
join customer c on c.cus_id=p.pro_customer_id
WHERE project_id = ?;
`;

  db.query(q, [projectId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "No project found" });
    return res.status(200).json({ error: false, project: data[0] });
  });
};

export const ProjectListGet = (req, res) => {
  const developer_id = req.params.project_id; // logged-in developer's ID

  const q = `
SELECT 
  p.project_id,
  p.pro_title,
  COUNT(t.task_id) AS task_count,
  SUM(CASE WHEN ts.tsk_sta_name = 'Done' THEN 1 ELSE 0 END) AS complete_task_count
FROM project p
LEFT JOIN tasks t ON p.project_id = t.task_project_id
LEFT JOIN taskstatus ts ON ts.tsk_status_id = t.task_status_id
WHERE p.pro_developer_id = ?
GROUP BY p.project_id, p.pro_title;
  `;

  const qEmployees = `
    SELECT 
      t.task_project_id,
      e.employee_id, 
      e.emp_fullname
    FROM tasks t
    JOIN employee e ON e.employee_id = t.task_develop_employee_id
    WHERE t.task_project_id IN (
      SELECT project_id FROM project WHERE pro_developer_id = ?
    );
  `;

  db.query(q, [developer_id], (err, projectData) => {
    if (err)
      return res
        .status(500)
        .json({
          error: true,
          message: "Error fetching projects",
          details: err,
        });
    if (!projectData.length)
      return res
        .status(404)
        .json({ error: true, message: "No projects found for this developer" });

    db.query(qEmployees, [developer_id], (err, employeeData) => {
      if (err)
        return res
          .status(500)
          .json({
            error: true,
            message: "Error fetching employees",
            details: err,
          });

      const employeesByProject = employeeData.reduce((acc, emp) => {
        if (!acc[emp.task_project_id]) acc[emp.task_project_id] = [];

        // Check if this employee already exists for this project
        const alreadyExists = acc[emp.task_project_id].some(
          (e) => e.employee_id === emp.employee_id
        );

        if (!alreadyExists) {
          acc[emp.task_project_id].push({
            employee_id: emp.employee_id,
            emp_fullname: emp.emp_fullname,
          });
        }

        return acc;
      }, {});

      // Attach employees to each project
      const projects = projectData.map((project) => ({
        project_id: project.project_id,
        pro_title: project.pro_title,
        task_count: project.task_count || 0,
        complete_task_count: project.complete_task_count || 0,
        employees: employeesByProject[project.project_id] || [],
      }));

      return res.status(200).json({ projects });
    });
  });
};

export const getPendingProjects = (req, res) => {
  const q = `
  SELECT project_id, pro_title 
FROM project 
WHERE pro_developer_id IS NULL and pro_status_id!=5;
  `;

  db.query(q, (err, data) => {
    if (err) {
      console.error("Error fetching pending projects:", err);
      return res.status(500).json({ error: true, message: "Database error", details: err });
    }
    return res.status(200).json({ error: false, projects: data });
  });
};

export const assignProjectToDeveloper = (req, res) => {
  const { project_id, pro_developer_id } = req.body;

  // Basic validation
  if (!project_id || !pro_developer_id) {
    return res.status(400).json({
      error: true,
      message: "Both project_id and pro_developer_id are required"
    });
  }

  const q = `
    UPDATE project 
    SET pro_developer_id = ? 
    WHERE project_id = ?;
  `;

  db.query(q, [pro_developer_id, project_id], (err, result) => {
    if (err) {
      console.error("Database Error:", err);
      return res.status(500).json({
        error: true,
        message: "Database error while assigning developer"
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        error: true,
        message: "Project not found or already assigned"
      });
    }

    return res.status(200).json({
      error: false,
      message: "Developer assigned to project successfully"
    });
  });
};

export const getAllOnGoingPendingProjectsList = (req, res) => {
  const q = `
select project_id,pro_title,cus_first_name from project p 
join customer c on c.cus_id=p.pro_customer_id
where pro_status_id in (1,4);
  `;

  db.query(q, (err, data) => {
    if (err) {
      console.error("Error fetching projects:", err);
      return res.status(500).json({ error: true, message: "Database error", details: err });
    }

    return res.status(200).json({ error: false, projects: data });
  });
};

export const getCustomerDashboardProjectDetails = (req, res) => {
  const customerId = req.params.customerId;
  if (!customerId) {
    return res.status(400).json({ error: true, message: "customerId query parameter is required" });
  }
  const q = `
SELECT 
  p.project_id AS id,
  p.pro_title AS name,
  ps.status_name AS status,
  -- static values (you can calculate these dynamically later)
  -- progress percentage (avoid divide by zero)
    CASE 
        WHEN COUNT(t.task_id) = 0 THEN 0
        ELSE ROUND(
            (SUM(CASE WHEN t.task_status_id = 3 THEN 1 ELSE 0 END) * 100.0) / 
            COUNT(t.task_id), 
            0
        )
    END AS progress,

    -- color based on progress
    CASE 
        WHEN COUNT(t.task_id) = 0 THEN 'gray'
        WHEN (SUM(CASE WHEN t.task_status_id = 3 THEN 1 ELSE 0 END) * 100.0 / COUNT(t.task_id)) < 50 THEN 'red'
        WHEN (SUM(CASE WHEN t.task_status_id = 3 THEN 1 ELSE 0 END) * 100.0 / COUNT(t.task_id)) < 100 THEN 'yellow'
        ELSE 'green'
    END AS color,
  p.pro_start_date AS startDate,
  p.pro_end_date AS dueDate,

  -- total tasks
  COUNT(t.task_id) AS total_tasks,

  -- completed tasks
  SUM(CASE WHEN t.task_status_id = 3 THEN 1 ELSE 0 END) AS complete_tasks

FROM project p
JOIN projectstatus ps ON ps.pro_status_id = p.pro_status_id
LEFT JOIN tasks t ON t.task_project_id = p.project_id
WHERE p.pro_customer_id = ?
GROUP BY 
  p.project_id, p.pro_title, ps.status_name, p.pro_start_date, p.pro_end_date;
  `;

  db.query(q, [customerId], (err, data) => {
    if (err) {
      console.error("Error fetching projects:", err);
      return res.status(500).json({ error: true, message: "Database error", details: err });
    }

    return res.status(200).json({ error: false, customerDashboardData: data });
  });
};