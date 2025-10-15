# CRM & Project Management System(Tritcal International(PVT) Ltd.)

A comprehensive Customer Relationship Management (CRM) system with project and task management capabilities, built with React.js frontend and Node.js/Express backend.

## 🌟 Introduction

This CRM system provides a complete solution for managing customers, projects, and tasks with role-based access control. The system supports multiple user roles including Admin, Developer, Manager, HR, and Customer, each with specific permissions and functionalities.

### Key Features

- **Multi-role Authentication**: Admin, Developer, Manager, HR, and Customer roles
- **Project Management**: Create, assign, and track projects with different statuses
- **Task Management**: Assign tasks to team members with priority levels and status tracking
- **Customer Management**: Comprehensive customer profile and project tracking
- **Real-time Notifications**: SMS notifications for project updates
- **Dashboard Analytics**: Role-specific dashboards with project and task insights
- **Responsive Design**: Mobile-friendly interface with dark/light theme support


## 🛠️ Technology Stack

### Frontend
- **React.js 18** - UI framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **SweetAlert2** - Beautiful alert dialogs
- **Recharts** - Chart library for analytics
- **Vite** - Build tool and development server

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

### Key Libraries & Dependencies

```json
// Frontend dependencies
{
  "react": "^18.0.0",
  "react-router-dom": "^6.0.0",
  "tailwindcss": "^3.0.0",
  "lucide-react": "^0.200.0",
  "sweetalert2": "^11.0.0",
  "recharts": "^2.5.0"
}

// Backend dependencies
{
  "express": "^4.18.0",
  "mysql2": "^3.0.0",
  "jsonwebtoken": "^9.0.0",
  "bcryptjs": "^2.4.0",
  "multer": "^1.4.0",
  "cors": "^2.8.0"
}

```


## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn package manager

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/crm_sms.git
cd crm_sms
```

### 2. Database Setup
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE crm_system;

# Import schema (if you have a SQL file)
mysql -u root -p crm_system < doc/Database_Schema.sql

# Or manually create tables from doc/Tables.txt
```

### 3. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your configuration
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=crm_system
JWT_SECRET=your_super_secret_jwt_key
PORT=3000
NODE_ENV=development

# Start the backend server
npm start
# Or for development with auto-reload
npm run dev
```

### 4. Frontend Setup
```bash
# Open new terminal and navigate to frontend
cd frontend

# Install dependencies
npm install

# Create environment file (if needed)
echo "VITE_API_URL=http://localhost:3000/api" > .env.local

# Start the development server
npm run dev
```

### 5. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000

### 6. Default Login Credentials
```bash
# Admin User
Email: admin@tritcal.com
Password: admin123

# Test Customer
Email: customer@test.com
Password: customer123

# Test Developer
Email: developer@tritcal.com
Password: dev123
```

### 7. Production Deployment
```bash
# Build frontend for production
cd frontend
npm i
npm run dev(npm run build)

# The built files will be in frontend/dist/
# Configure your web server to serve these files

# For backend production
cd backend
npm install --production
npm run dev(npm start)
```

## 🐳 Docker Deployment (Optional)
```bash
# Build and run with Docker Compose
docker-compose up -d
```

## 📁 Project Folder Structure
```bash

crm_sms/
├── backend/                    # Node.js/Express API server
│   ├── config/                 # Database and environment configuration
│   │   ├── database.js         # MySQL connection setup
│   │   └── config.js           # Application configuration
│   ├── controller/             # API route controllers
│   │   ├── CustomerController.js    # Customer management operations
│   │   ├── ProjectsController.js    # Project CRUD operations
│   │   ├── TaskController.js        # Task management operations
│   │   ├── AuthController.js        # Authentication and authorization
│   │   └── UserController.js        # User management operations
│   ├── middleware/             # Authentication and validation middleware
│   │   ├── auth.js             # JWT token verification
│   │   ├── roleCheck.js        # Role-based access control
│   │   └── validation.js       # Input validation middleware
│   ├── routes/                 # API route definitions
│   │   ├── auth.js             # Authentication routes
│   │   ├── projects.js         # Project management routes
│   │   ├── tasks.js            # Task management routes
│   │   ├── customers.js        # Customer management routes
│   │   └── users.js            # User management routes
│   ├── models/                 # Database models and schemas
│   │   ├── User.js             # User model
│   │   ├── Project.js          # Project model
│   │   ├── Task.js             # Task model
│   │   └── Customer.js         # Customer model
│   ├── uploads/                # File upload storage
│   │   ├── profiles/           # User profile images
│   │   ├── projects/           # Project-related files
│   │   └── documents/          # General documents
│   ├── utils/                  # Utility functions
│   │   ├── emailService.js     # Email notification service
│   │   ├── smsService.js       # SMS notification service
│   │   └── helpers.js          # Common helper functions
│   ├── server.js               # Main server file
│   ├── package.json            # Backend dependencies
│   └── .env                    # Environment variables
│
├── frontend/                   # React.js client application
│   ├── public/                 # Static public assets
│   │   ├── index.html          # Main HTML template
│   │   └── favicon.ico         # Application icon
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── common/         # Shared components
│   │   │   │   ├── Header.jsx      # Navigation header
│   │   │   │   ├── Sidebar.jsx     # Navigation sidebar
│   │   │   │   ├── Footer.jsx      # Page footer
│   │   │   │   └── LoadingSpinner.jsx # Loading indicator
│   │   │   ├── Customer/       # Customer-specific components
│   │   │   │   ├── Dashboard/      # Customer dashboard components
│   │   │   │   ├── Projects/       # Customer project components
│   │   │   │   │   ├── ProjectList.jsx    # List of customer projects
│   │   │   │   │   ├── ProjectDetail.jsx  # Project detail view
│   │   │   │   │   └── ProjectRequest.jsx # New project request
│   │   │   │   ├── Tasks/          # Customer task components
│   │   │   │   │   ├── TaskList.jsx       # Task listing
│   │   │   │   │   └── TaskDetail.jsx     # Task detail view
│   │   │   │   ├── Profile/        # Customer profile management
│   │   │   │   └── sidebar/        # Customer navigation
│   │   │   │       └── CustomerSidebar.jsx # Customer menu
│   │   │   └── Employee/       # Employee-specific components
│   │   │       ├── Dashboard/      # Employee dashboard components
│   │   │       ├── projects/       # Project management for employees
│   │   │       │   ├── ProjectList.jsx        # Employee project list
│   │   │       │   ├── ProjectCreatePopup.jsx # Project creation form
│   │   │       │   ├── ProjectEdit.jsx        # Project editing
│   │   │       │   └── ProjectAssignment.jsx  # Project assignment
│   │   │       ├── customerMange/  # Customer management
│   │   │       │   ├── CustomerList.jsx       # Customer listing
│   │   │       │   ├── CustomerDetail.jsx     # Customer detail view
│   │   │       │   └── CustomerEdit.jsx       # Customer editing
│   │   │       ├── EmployeeProjectTasks/ # Task management
│   │   │       │   ├── TaskList.jsx           # Employee task list
│   │   │       │   ├── TaskAssignment.jsx     # Task assignment
│   │   │       │   ├── TaskStatus.jsx         # Task status management
│   │   │       │   └── TaskTimer.jsx          # Task time tracking
│   │   │       ├── UserManagement/ # User management (Admin/HR)
│   │   │       │   ├── UserList.jsx           # User listing
│   │   │       │   ├── UserCreate.jsx         # User creation
│   │   │       │   └── RoleManagement.jsx     # Role assignment
│   │   │       └── Reports/        # Reporting components
│   │   │           ├── ProjectReports.jsx     # Project analytics
│   │   │           ├── TaskReports.jsx        # Task analytics
│   │   │           └── UserReports.jsx        # User analytics
│   │   ├── pages/              # Page components
│   │   │   ├── auth/           # Authentication pages
│   │   │   │   ├── Login.jsx       # Login page
│   │   │   │   ├── Register.jsx    # Registration page
│   │   │   │   ├── ForgotPassword.jsx # Password reset
│   │   │   │   └── ResetPassword.jsx  # Password reset form
│   │   │   ├── customer/       # Customer dashboard and pages
│   │   │   │   ├── CustomerDashboard.jsx  # Main customer dashboard
│   │   │   │   ├── CustomerProjects.jsx   # Customer projects page
│   │   │   │   ├── CustomerTasks.jsx      # Customer tasks page
│   │   │   │   └── CustomerProfile.jsx    # Customer profile page
│   │   │   ├── employee/       # Employee dashboard and pages
│   │   │   │   ├── EmployeeDashboard.jsx  # Main employee dashboard
│   │   │   │   ├── ProjectManagement.jsx  # Project management page
│   │   │   │   ├── TaskManagement.jsx     # Task management page
│   │   │   │   ├── CustomerManagement.jsx # Customer management page
│   │   │   │   └── UserManagement.jsx     # User management page
│   │   │   └── error/          # Error pages
│   │   │       ├── 404.jsx         # Not found page
│   │   │       └── 500.jsx         # Server error page
│   │   ├── services/           # API service functions
│   │   │   ├── api.js              # Base API configuration
│   │   │   ├── authService.js      # Authentication API calls
│   │   │   ├── projectService.js   # Project API calls
│   │   │   ├── taskService.js      # Task API calls
│   │   │   ├── customerService.js  # Customer API calls
│   │   │   └── userService.js      # User management API calls
│   │   ├── contexts/           # React contexts for state management
│   │   │   ├── AuthContext.jsx     # Authentication context
│   │   │   ├── ThemeContext.jsx    # Theme management context
│   │   │   └── NotificationContext.jsx # Notification context
│   │   ├── hooks/              # Custom React hooks
│   │   │   ├── useAuth.js          # Authentication hook
│   │   │   ├── useLocalStorage.js  # Local storage hook
│   │   │   └── useDebounce.js      # Debounce hook
│   │   ├── layouts/            # Layout components
│   │   │   ├── MainLayout.jsx      # Main application layout
│   │   │   ├── AuthLayout.jsx      # Authentication layout
│   │   │   ├── CustomerLayout.jsx  # Customer portal layout
│   │   │   └── EmployeeLayout.jsx  # Employee portal layout
│   │   ├── utils/              # Utility functions
│   │   │   ├── constants.js        # Application constants
│   │   │   ├── formatters.js       # Data formatting functions
│   │   │   ├── validators.js       # Form validation functions
│   │   │   └── helpers.js          # General helper functions
│   │   ├── styles/             # Global styles and themes
│   │   │   ├── globals.css         # Global CSS styles
│   │   │   ├── tailwind.css        # Tailwind configuration
│   │   │   └── themes.css          # Theme definitions
│   │   ├── assets/             # Static assets
│   │   │   ├── images/             # Image assets
│   │   │   ├── icons/              # Icon files
│   │   │   └── fonts/              # Custom fonts
│   │   ├── App.jsx             # Main App component
│   │   ├── main.jsx            # Application entry point
│   │   └── index.css           # Main CSS file
│   ├── package.json            # Frontend dependencies
│   ├── vite.config.js          # Vite configuration
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   └── postcss.config.js       # PostCSS configuration
│
├── doc/                        # Documentation and database schema
│   ├── Tables.txt              # Database table structures
│   ├── API_Documentation.md    # API endpoint documentation
│   ├── Database_Schema.sql     # SQL schema file
│   ├── User_Manual.pdf         # User guide documentation
│   └── Screenshots/            # Application screenshots
│       ├── dashboard/          # Dashboard screenshots
│       ├── projects/           # Project management screenshots
│       ├── tasks/              # Task management screenshots
│       └── auth/               # Authentication screenshots
│
├── scripts/                    # Deployment and utility scripts
│   ├── deploy.sh               # Deployment script
│   ├── database-setup.sql      # Database initialization
│   └── backup.sh               # Database backup script
│
├── tests/                      # Test files
│   ├── frontend/               # Frontend tests
│   │   ├── components/         # Component tests
│   │   ├── pages/              # Page tests
│   │   └── services/           # Service tests
│   └── backend/                # Backend tests
│       ├── controllers/        # Controller tests
│       ├── routes/             # Route tests
│       └── models/             # Model tests
│
├── .gitignore                  # Git ignore file
├── .env.example                # Environment variables template
├── docker-compose.yml          # Docker configuration
├── Dockerfile                  # Docker build instructions
└── README.md                   # Project documentation
```

// ...existing code...

## 📊 Database Schema

The CRM system uses MySQL database with the following table structure:

### Database Setup Commands
```sql
DROP DATABASE IF EXISTS crm_sms_db;
CREATE DATABASE crm_sms_db;
USE crm_sms_db;
```

### Core Tables

#### 1. Role Table
```sql
CREATE TABLE Role(
    role_id INT PRIMARY KEY AUTO_INCREMENT,
    role_name VARCHAR(20)
) AUTO_INCREMENT = 1;

-- Sample Data
INSERT INTO role(role_name) VALUES
("Admin"), ("Developer"), ("Customer"), ("Manager"), ("Accountant");
```

#### 2. Employee Table
```sql
CREATE TABLE employee(
    employee_id INT PRIMARY KEY AUTO_INCREMENT,
    emp_fullname VARCHAR(255),
    emp_date_of_birth DATE,
    emp_address VARCHAR(255),
    emp_city VARCHAR(50),
    emp_gender ENUM('Male','Female','Other'),
    emp_qualification VARCHAR(255),
    emp_nic VARCHAR(20) UNIQUE,
    emp_phone_number VARCHAR(12) UNIQUE,
    emp_personal_email VARCHAR(150),
    emp_company_email VARCHAR(100) UNIQUE,
    emp_job_title VARCHAR(100),
    emp_img_url VARCHAR(255),
    emp_department VARCHAR(50),
    emp_date_of_hire DATE,
    emp_date_of_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    emp_status BOOLEAN DEFAULT TRUE
);

-- Sample Data
INSERT INTO employee(emp_fullname, emp_date_of_birth, emp_address, emp_city, emp_gender, 
                    emp_qualification, emp_nic, emp_phone_number, emp_personal_email, 
                    emp_company_email, emp_job_title, emp_department, emp_date_of_hire)
VALUES("KGDME Jayarathna", "2002-12-26", "54/1, Marawanagoda Werellagama.", "Kandy", 
       "Male", "C#,Java,Spring boot,React,MySQL", "200236100669", "0766640384", 
       "dhanushka.jayarathna01@gmail.com", "dhanushka@tritcal.lk", "Backend Developer", 
       "IT", "2025-09-15");
```

#### 3. Customer Table
```sql
CREATE TABLE customer(
    cus_id INT PRIMARY KEY AUTO_INCREMENT,
    cus_first_name VARCHAR(40),
    cus_last_name VARCHAR(40),
    cus_phone_number VARCHAR(12),
    cus_nic VARCHAR(20),
    cus_email VARCHAR(100),
    cus_img_url VARCHAR(255),
    cus_password VARCHAR(255),
    cus_last_login TIMESTAMP,
    cus_status BOOLEAN DEFAULT FALSE,
    cus_date_of_register TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cus_date_of_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    cus_company_name VARCHAR(100),
    cus_company_address VARCHAR(255),
    cus_company_city VARCHAR(50),
    cus_company_phone_number VARCHAR(12),
    cus_designation VARCHAR(50),
    cus_linkedin_url VARCHAR(255),
    cus_facebook_url VARCHAR(255),
    cus_role_id INT DEFAULT 3,
    FOREIGN KEY(cus_role_id) REFERENCES Role(role_id) ON DELETE RESTRICT
);

-- Sample Data
INSERT INTO customer(cus_first_name, cus_last_name, cus_phone_number, cus_nic, 
                    cus_email, cus_password, cus_company_name)
VALUES("Kasun", "Rathnayaka", "706540384", "200489122344", 
       "kasun@gmail.com", "1234", "IFS");
```

#### 4. Users Table
```sql
CREATE TABLE users(
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    user_first_name VARCHAR(40),
    user_email VARCHAR(100),
    user_password VARCHAR(255),
    user_status BOOLEAN DEFAULT TRUE,
    user_last_login TIMESTAMP,
    user_role_id INT,
    user_staff_id INT,
    FOREIGN KEY(user_role_id) REFERENCES Role(role_id) ON DELETE RESTRICT,
    FOREIGN KEY(user_staff_id) REFERENCES Employee(employee_id) ON DELETE SET NULL
);

-- Sample Data
INSERT INTO users(user_first_name, user_email, user_password, user_role_id, user_staff_id) 
VALUES("Dhanushka", "dhanushka@tritcal.lk", "1234", 1, 1);
```

#### 5. Project Management Tables

##### Project Status Table
```sql
CREATE TABLE projectStatus(
    pro_status_id INT PRIMARY KEY AUTO_INCREMENT,
    status_name VARCHAR(50)
);

-- Sample Data
INSERT INTO projectstatus(status_name) VALUES
("On Going"), ("Completed"), ("Stop"), ("Pending"), ("Incomplete");
```

##### Project Category Table
```sql
CREATE TABLE projectCategory(
    pro_category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100)
);

-- Sample Data
INSERT INTO projectcategory(category_name) VALUES
("Mobile APP"), ("Web APP"), ("ML Project");
```

##### Project Table
```sql
CREATE TABLE project(
    project_id INT PRIMARY KEY AUTO_INCREMENT,
    pro_title VARCHAR(100),
    pro_description VARCHAR(255),
    pro_feactures VARCHAR(255),
    pro_start_date DATE,
    pro_end_date DATE,
    pro_customer_id INT,
    pro_developer_id INT,
    pro_status_id INT,
    pro_category_id INT,
    pro_technologies VARCHAR(255),
    pro_create_at DATE,
    pro_update_at DATE,
    pro_img_url VARCHAR(255),
    FOREIGN KEY(pro_customer_id) REFERENCES customer(cus_id),
    FOREIGN KEY(pro_developer_id) REFERENCES users(user_id),
    FOREIGN KEY(pro_status_id) REFERENCES projectStatus(pro_status_id),
    FOREIGN KEY(pro_category_id) REFERENCES projectCategory(pro_category_id)
);

-- Sample Data
INSERT INTO project(pro_title, pro_start_date, pro_end_date, pro_customer_id, 
                   pro_status_id, pro_category_id, pro_technologies) 
VALUES("Point Of Sales System", "2025-09-20", "2025-10-04", 1, 1, 2, 
       "React.js, Node.js, Express.js, MySQL");
```

#### 6. Task Management Tables

##### Task Status Table
```sql
CREATE TABLE taskStatus(
    tsk_status_id INT PRIMARY KEY AUTO_INCREMENT,
    tsk_sta_name VARCHAR(50)
);

-- Sample Data
INSERT INTO taskstatus(tsk_sta_name) VALUES
("Pending"), ("In Progress"), ("Done"), ("Rejected");
```

##### Task Priority Level Table
```sql
CREATE TABLE taskPriorityLevel(
    tsk_Priority_id INT PRIMARY KEY AUTO_INCREMENT,
    tsk_pri_name VARCHAR(50)
);

-- Sample Data
INSERT INTO taskprioritylevel(tsk_pri_name) VALUES
("High"), ("Medium"), ("Low");
```

##### Tasks Table
```sql
CREATE TABLE tasks(
    task_id INT PRIMARY KEY AUTO_INCREMENT,
    task_project_id INT,
    task_status_id INT DEFAULT 1,
    task_priority_level_id INT,
    task_develop_employee_id INT,
    task_title VARCHAR(100),
    is_read BOOLEAN DEFAULT FALSE,
    task_message VARCHAR(255),
    task_reply_message VARCHAR(255),
    create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reply_updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    assigned_by INT,
    FOREIGN KEY(task_project_id) REFERENCES project(project_id),
    FOREIGN KEY(task_status_id) REFERENCES taskStatus(tsk_status_id),
    FOREIGN KEY(task_priority_level_id) REFERENCES taskPriorityLevel(tsk_Priority_id),
    FOREIGN KEY(task_develop_employee_id) REFERENCES employee(employee_id),
    FOREIGN KEY(assigned_by) REFERENCES users(user_id) ON DELETE SET NULL ON UPDATE CASCADE
);

-- Sample Data
INSERT INTO tasks(task_project_id, task_priority_level_id, task_title, task_message) 
VALUES(1, 3, "Add Profile Update features", "customer can update, employee profile update by HR");
```

#### 7. Company Products Table
```sql
create table companyProductAndService(
	id int primary key auto_increment,
    name varchar(100),
    image varchar(255),
    link varchar(255),
    description varchar(255),
    type varchar(20) default "product",
    availability boolean default 1
);

-- Sample Data
INSERT INTO companyProductAndService (name, image, availability, link,description,type) VALUES
('Smart Watch Pro', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop', TRUE, 'https://example.com/product/002',"this sample description 02","product"),
('Laptop Stand Aluminum', 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop',TRUE, 'https://example.com/product/003',"this sample description 03","product");


--select data
select * from companyProductAndService where type="service" and availability =1;
select * from companyProductAndService where type="product" and availability =1;
```

### Database Relationships

- **Users** are linked to **Employees** and **Roles**
- **Customers** have a default role and can have multiple **Projects**
- **Projects** belong to **Customers** and are assigned to **Developer Users**
- **Tasks** belong to **Projects** and are assigned to **Employees**
- **Projects** have **Status** and **Category** classifications
- **Tasks** have **Priority Levels** and **Status** tracking

### Key Features of the Database Design

1. **Role-based Access Control**: Different user types with specific permissions
2. **Project Lifecycle Management**: From creation to completion with status tracking
3. **Task Assignment**: Hierarchical task management with priority levels
4. **Customer Relationship**: Complete customer profile with company information
5. **Employee Management**: Comprehensive staff information and role assignments
6. **Product Catalog**: Company products with pricing and availability

// ...existing code...