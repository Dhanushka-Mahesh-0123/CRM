import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/db.js';
import CustomerRoutes from './routes/CustomerRoutes.js';
import EmployeeRoutes from './routes/EmployeeRoutes.js';
import ProjectRoutes from './routes/ProjectRotes.js';
import TaskRoutes from './routes/TaskRoutes.js';
import VerificationRoutes from './routes/VereficationRoutes.js';
import ProductRoutes from './routes/ProductRoutes.js';

dotenv.config();
const app = express()
const port = process.env.PORT

app.use(cors());
app.use(express.json());

// Test database connection
db.connect((err) => {
    if (!err) {
        console.log("Database Connected Successfully");
    } else {
        console.log("Database Connection Failed:", err);
    }
})

app.use('/api/customer', CustomerRoutes);
app.use('/api/employee', EmployeeRoutes);
app.use('/api/project', ProjectRoutes);
app.use('/api/task', TaskRoutes );
app.use('/api/verification', VerificationRoutes);
app.use('/api/product', ProductRoutes);
app.use('/uploads', express.static('uploads'));

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})
