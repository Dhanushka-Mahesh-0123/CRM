import db from "../config/db.js";

export const getAllTasks = (req, res) => {
  const q = `
  SELECT 
	t.task_id,
    p.pro_title,
    p.project_id,
    c.cus_first_name,
    c.cus_company_name,
    ts.tsk_sta_name,
    tp.tsk_pri_name,
    t.is_read,
    t.task_develop_employee_id,
    t.task_title,
    t.task_message,
    t.task_reply_message,
    t.create_at,
    t.reply_updated_at
FROM tasks t
JOIN project p 
    ON t.task_project_id = p.project_id
JOIN customer c 
    ON p.pro_customer_id = c.cus_id
JOIN taskstatus ts 
    ON ts.tsk_status_id = t.task_status_id
JOIN taskprioritylevel tp 
    ON tp.tsk_Priority_id = t.task_priority_level_id ;
  `;
  db.query(q, (err, data) => {
    if (err) return res.status(500).send("Error fetching tasks");
    return res.status(200).json({ tasks: data });
  });
};

export const getTaskByCustomerId = (req, res) => {
  const cus_id = req.params.id;
  const q = `
SELECT 
	t.task_id,
    p.pro_title,
    p.project_id,
    ts.tsk_sta_name,
    tp.tsk_pri_name,
    t.is_read,
    t.task_title,
    t.task_message,
    t.task_reply_message,
    t.create_at,
    t.reply_updated_at
FROM tasks t
JOIN project p 
    ON t.task_project_id = p.project_id
JOIN customer c 
    ON p.pro_customer_id = c.cus_id
JOIN taskstatus ts 
    ON ts.tsk_status_id = t.task_status_id
JOIN taskprioritylevel tp 
    ON tp.tsk_Priority_id = t.task_priority_level_id 
where c.cus_id=?
`;
  db.query(q, [cus_id], (err, data) => {
    if (err) return res.status(500).send("Error fetching tasks");
    return res.status(200).json({ tasks: data });
  });
};


// export const createTaskByCustomer = (req, res) => {
//   const {
//     task_project_id,
//     task_priority_level_id,
//     task_title,
//     task_message
//   } = req.body;
//   // Validate request
//   if (
//     !task_project_id ||
//     !task_priority_level_id ||
//     !task_title ||
//     !task_message
//   ) {
//     return res
//       .status(400)
//       .json({ error: true, message: "All fields are required" });
//   }
//   // Create task
//   const task = {
//     task_project_id,
//     task_priority_level_id,
//     task_title,
//     task_message,
//   };

//   db.query("INSERT INTO tasks SET ?", task, (err, result) => {
//     if (err) {
//       return res
//         .status(500)
//         .json({ error: true, message: "Error creating task" });
//     }
//     res.status(201).json({ error: false, message: "Task created successfully", taskId: result.insertId });
//   });
//   res.status(200).json({ error: false, message: "Task created successfully" });
// };
export const createTaskByCustomer = (req, res) => {
  const { task_project_id, task_priority_level_id, task_title, task_message } = req.body;

  // Validate request
  if (!task_project_id || !task_priority_level_id || !task_title || !task_message) {
    return res.status(400).json({ error: true, message: "All fields are required" });
  }

  const task = {
    task_project_id,
    task_priority_level_id,
    task_title,
    task_message,
  };

  db.query("INSERT INTO tasks SET ?", task, (err, result) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Error creating task" });
    }

    // ✅ Only one response here
    return res.status(201).json({
      error: false,
      message: "Task created successfully",
      taskId: result.insertId,
    });
  });
};


export const getTaskById = (req, res) => {
  const task_id = req.params.task_id;
  const q = `
SELECT 
	t.task_id,
    p.pro_title,
    p.project_id,
    ts.tsk_sta_name,
    tp.tsk_pri_name,
    t.is_read,
    t.task_title,
    t.task_message,
    t.task_reply_message,
    t.create_at,
    t.reply_updated_at
FROM tasks t
JOIN project p 
    ON t.task_project_id = p.project_id
JOIN taskstatus ts 
    ON ts.tsk_status_id = t.task_status_id
JOIN taskprioritylevel tp 
    ON tp.tsk_Priority_id = t.task_priority_level_id 
where t.task_id=?
`;
  db.query(q, [task_id], (err, data) => {
    if (err) return res.status(500).send("Error fetching task");
    return res.status(200).json({ tasks: data });
  });
};


export const getTaskByProjectId = (req, res) => {
  const project_id = req.params.project_id;
  const q = `
SELECT 
    t.task_id,
    ts.tsk_sta_name,
    tp.tsk_pri_name,
    t.is_read,
    t.task_title,
    t.create_at,
    COALESCE(e.emp_fullname, 'Not Assigned') AS assignee_name
FROM tasks t
JOIN taskstatus ts 
    ON ts.tsk_status_id = t.task_status_id
JOIN taskprioritylevel tp 
    ON tp.tsk_Priority_id = t.task_priority_level_id
LEFT JOIN employee e
    ON e.employee_id = t.task_develop_employee_id
WHERE t.task_project_id = ?;
`;
  db.query(q, [project_id], (err, data) => {
    if (err) return res.status(500).send("Error fetching task");
    return res.status(200).json({ tasks: data });
  });
};

export const getTaskByProjectIdAdminPage = (req, res) => {
  const project_id = req.params.project_id;
  const q = `
SELECT 
  t.task_id,
  ts.tsk_sta_name,
  t.task_message,
  t.task_title,
  Coalesce(t.task_reply_message, 'No reply yet') AS task_reply_message,
  tp.tsk_pri_name,
  COALESCE(e.employee_id, 0) AS employee_id,
  COALESCE(e.emp_fullname, 'Not Assigned') AS emp_fullname,
  t.create_at
FROM tasks t
JOIN taskstatus ts 
  ON ts.tsk_status_id = t.task_status_id
LEFT JOIN employee e 
  ON e.employee_id = t.task_develop_employee_id
JOIN taskprioritylevel tp 
  ON tp.tsk_Priority_id = t.task_priority_level_id
WHERE t.task_project_id = ?;
`;
  db.query(q, [project_id], (err, data) => {
    if (err) return res.status(500).send("Error fetching task");
    return res.status(200).json({ tasks: data });
  });
};


export const TasksListGet = (req, res) => {
  const userId = req.params.userID;
  const q = `
SELECT 
t.task_id,p.pro_title,t.task_title,ts.tsk_sta_name,t.create_at,t.assigned_by,u.user_first_name
from tasks t
join taskstatus ts on ts.tsk_status_id=t.task_status_id
join project p on p.project_id=t.task_project_id
join users u on u.user_id = t.assigned_by
where p.pro_developer_id=?;
`;
  db.query(q, [userId], (err, data) => {
    if (err) return res.status(500).send("Error fetching task");
    return res.status(200).json({ tasks: data });
  });
};

export const TasksListGetEmployee = (req, res) => {
  const emp_id = req.params.emp_id;
  const q = `
SELECT 
t.task_id,p.pro_title,ts.tsk_sta_name,t.create_at,t.assigned_by,u.user_first_name,tp.tsk_pri_name,t.task_title
from tasks t
join taskstatus ts on ts.tsk_status_id=t.task_status_id
join project p on p.project_id=t.task_project_id
join users u on u.user_id = t.assigned_by
join taskprioritylevel tp on tp.tsk_Priority_id=t.task_priority_level_id
where t.task_develop_employee_id=?;
`;
  db.query(q, [emp_id], (err, data) => {
    if (err) return res.status(500).send("Error fetching task");
    return res.status(200).json({ tasks: data });
  });
};

export const getEmployeesDetailsWithProjects = (req, res) => {
  const q1 = "SELECT employee_id, emp_fullname FROM employee WHERE emp_status = 1";
  const q2 = "SELECT project_id, pro_title FROM project WHERE pro_status_id != 5";

  db.query(q1, (err1, employees) => {
    if (err1) return res.status(500).send("Error fetching employees");

    db.query(q2, (err2, projects) => {
      if (err2) return res.status(500).send("Error fetching projects");

      return res.status(200).json({ employees, projects });
    });
  });
};

export const assignEmployeeToProject = (req, res) => {
  const { project_id, employee_id, task_message, task_title, assigned_by } = req.body;

  if (!project_id || !employee_id || !task_message || !task_title || !assigned_by) {
    return res.status(400).json({ error: true, message: "All fields are required" });
  }

  const task = {
    task_project_id: project_id,
    task_develop_employee_id: employee_id,
    task_title,
    task_message,
    assigned_by,
    task_priority_level_id: 2, // Default priority level
    task_status_id: 2 // Default status (e.g., 'New')
  };

  db.query("INSERT INTO tasks SET ?", task, (err, result) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Error creating task" });
    }

    return res.status(201).json({
      error: false,
      message: "Task created successfully",
      taskId: result.insertId,
    });
  });
};

export const createNewTaskWithAssignAdmin = (req, res) => {
  const {
    task_develop_employee_id,
    task_project_id,
    task_priority_level_id,
    task_title,
    task_message,
    assigned_by,
    is_read
  } = req.body;

  // Validate required fields
  if (
    !task_develop_employee_id ||
    !task_project_id ||
    !task_priority_level_id ||
    !task_title ||
    !task_message ||
    !assigned_by ||
    is_read === undefined
  ) {
    return res.status(400).json({ error: true, message: "All fields are required" });
  }

  const values = {
    task_develop_employee_id,
    task_project_id,
    task_priority_level_id,
    task_title,
    task_message,
    assigned_by,
    is_read
  };

  db.query("INSERT INTO tasks SET ?", values, (err, result) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Error creating task" });
    }

    return res.status(201).json({
      error: false,
      message: "Task created successfully",
      taskId: result.insertId,
    });
  });
};

export const updateTaskReadAdmin = (req, res)=>{
  const task_id = req.params.task_id;
  const q = "UPDATE tasks SET is_read = 1 WHERE task_id = ?";
  db.query(q, [task_id], (err, data)=>{
    if(err) return res.status(500).send("Error updating task read status");
    return res.status(200).json({message: "Task marked as read"});
  });
}

export const updateTaskStatusWithMessage = (req, res) => {
  const task_id = req.params.task_id;
  const { task_status_id, task_reply_message } = req.body;
  const q = "UPDATE tasks SET task_status_id = ?, task_reply_message = ?, reply_updated_at = NOW() WHERE task_id = ?";
  db.query(q, [task_status_id, task_reply_message, task_id], (err, data) => {
    if (err) return res.status(500).send("Error updating task");
    return res.status(200).json({ message: "Task updated successfully" });
  });
};


// export const GetEmployeeTasksList = (req, res) => {
//   const emp_id = req.params.emp_id;
//   const q = `
// SELECT 
// t.task_id,p.pro_title,ts.tsk_sta_name,t.create_at,t.assigned_by,u.user_first_name,tp.tsk_pri_name,t.task_title
// from tasks t
// join taskstatus ts on ts.tsk_status_id=t.task_status_id
// join project p on p.project_id=t.task_project_id
// join users u on u.user_id = t.assigned_by
// join taskprioritylevel tp on tp.tsk_Priority_id=t.task_id
// where t.task_develop_employee_id=?;
// `;
//   db.query(q, [emp_id], (err, data) => {
//     if (err) return res.status(500).send("Error fetching task");
//     return res.status(200).json({ tasks: data });
//   });
// };