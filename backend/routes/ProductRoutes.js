import express from 'express';
import { getAllProducts } from '../controller/ProductController.js';

const route = express.Router();

//customer routes
route.get('/all-active', getAllProducts);

export default route;