export const getCustomers = (req, res) => {
  try {
    const q = "SELECT * FROM customer where cus_status = 1";
    db.query(q, (err, data) => {
      if (err)
        return res.status(500).json({ error: true, message: "Database error" });
      if (data.length === 0)
        return res
          .status(404)
          .json({ error: true, message: "No customers found" });
      return res.status(200).json({ error: false, customers: data });
    });
  } catch (error) {
    return res.status(500).json({ error: true, message: error.message });
  }
};

export const getCustomerById = (req, res) => {
  const customerId = req.params.id;
  const q = "SELECT * FROM customer WHERE cus_id = ?";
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



export const updateCustomer = async (req, res) => {
  const customerId = req.params.id;
  const {
    cus_first_name,
    cus_last_name,
    cus_nic,
    cus_company_name,
    cus_company_address,
    cus_company_city,
    cus_company_phone_number,
  } = req.body;

  // Validate request
  if (
    !cus_first_name ||
    !cus_last_name ||
    !cus_nic ||
    !cus_company_name ||
    !cus_company_address ||
    !cus_company_city ||
    !cus_company_phone_number
  ) {
    return res
      .status(400)
      .json({ error: true, message: "All fields are required" });
  }
  // cus_phone_number,cus_email,cus_password
  //need check have phone number, nic, personal email, company email already in use by other employee

  // Update customer
  const customer = {
    cus_first_name,
    cus_last_name,
    cus_nic,
    cus_company_name,
    cus_company_address,
    cus_company_city,
    cus_company_phone_number,
  };
  db.query(
    "UPDATE customer SET ? WHERE cus_id = ?",
    [customer, customerId],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json({ error: true, message: "Error updating customer" });
      }
      res.status(200).json({
        error: false,
        message: "Customer updated successfully",
        customerId: customerId,
      });
    }
  );
};

export const updateCustomerStatus = (req, res) => {
  const customerId = req.params.id;
  const { cus_status } = req.body;
  if (cus_status === undefined) {
    return res
      .status(400)
      .json({ error: true, message: "Customer status is required" });
  }
  db.query(
    "UPDATE customer SET cus_status = ? WHERE cus_id = ?",
    [cus_status, customerId],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json({ error: true, message: "Error updating customer status" });
      }
      res.status(200).json({
        error: false,
        message: "Customer status updated successfully",
        customerId: customerId,
      });
    }
  );
};




//sdsdnjksdncjsncjsnjhchjschjsdchjnsdjd
export const getEmployees = (req, res) => {
  try {
    const q = "SELECT * FROM employee where emp_status = 1";
    db.query(q, (err, data) => {
      if (err)
        return res.status(500).json({ error: true, message: "Database error" });
      if (data.length === 0)
        return res
          .status(404)
          .json({ error: true, message: "No employees found" });
      return res.status(200).json({ error: false, employees: data });
    });
  } catch (error) {
    return res.status(500).json({ error: true, message: error.message });
  }
};

export const getEmployeeById = (req, res) => {
  const employeeId = req.params.id;
  const q = "SELECT * FROM employee WHERE employee_id = ?";
  db.query(q, [employeeId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res
        .status(404)
        .json({ error: true, message: "Employee not found" });
    return res.status(200).json({ error: false, employee: data[0] });
  });
};

export const searchEmployee = async (req, res) => {
  const { search } = req.query;
  console.log(search);
  if (!search) {
    return res
      .status(400)
      .json({ error: true, message: "Search term is required" });
  }

  const sql = `
    SELECT employee_id, emp_fullname, emp_company_email 
    FROM employee 
    WHERE emp_status = 1 
      AND (employee_id LIKE ? OR emp_fullname LIKE ?)`;

  const values = [`%${search}%`, `%${search}%`];

  db.query(sql, values, (err, results) => {
    if (err) {
      return res.status(500).json({ error: true, message: "Database error" });
    }

    if (results.length === 0) {
      return res
        .status(404)
        .json({ error: true, message: "Employee not found" });
    }

    return res.status(200).json({ error: false, employees: results });
  });
};


export const updateEmployeeStatus = (req, res) => {
  const employeeId = req.params.id;
  const { emp_status } = req.body;
  if (emp_status === undefined) {
    return res
      .status(400)
      .json({ error: true, message: "Employee status is required" });
  }
  db.query(
    "UPDATE employee SET emp_status = ? WHERE employee_id = ?",
    [emp_status, employeeId],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json({ error: true, message: "Error updating employee status" });
      }
      res.status(200).json({
        error: false,
        message: "Employee status updated successfully",
        employeeId: employeeId,
      });
    }
  );
};

export const checkAdminFunction = (req, res) => {
  return res
    .status(200)
    .json({ error: false, message: "Admin function accessed successfully" });
};
//sdssfsfsdfsfsdfsfrtthhnh
export const getUsers = (req, res) => {
  try {
    const q = "SELECT * FROM users where user_status = 1";
    db.query(q, (err, data) => {
      if (err)
        return res.status(500).json({ error: true, message: "Database error" });
      if (data.length === 0)
        return res.status(404).json({ error: true, message: "No users found" });
      return res.status(200).json({ error: false, users: data });
    });
  } catch (error) {
    return res.status(500).json({ error: true, message: error.message });
  }
};

export const getUserById = (req, res) => {
  const userId = req.params.id;
  const q = "SELECT * FROM users WHERE user_id = ?";
  db.query(q, [userId], (err, data) => {
    if (err)
      return res.status(500).json({ error: true, message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ error: true, message: "User not found" });
    return res.status(200).json({ error: false, user: data[0] });
  });
};



export const updateUserStatus = (req, res) => {
  const userId = req.params.id;
  const { user_status } = req.body;
  if (user_status === undefined) {
    return res
      .status(400)
      .json({ error: true, message: "User status is required" });
  }
  db.query(
    "UPDATE users SET user_status = ? WHERE user_id = ?",
    [user_status, userId],
    (err, result) => {
      if (err) {
        return res
          .status(500)
          .json({ error: true, message: "Error updating user status" });
      }
      res
        .status(200)
        .json({
          error: false,
          message: "User status updated successfully",
          userId: userId,
        });
    }
  );
};

