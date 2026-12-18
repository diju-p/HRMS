import express from 'express';
import {
  addPayroll,
  getPayrolls,
  getPayrollById,
  updatePayroll,
  deletePayroll,
} from '../controllers/payrollController.js';

const router = express.Router();

// Routes
router.post('/', addPayroll); // Add new payroll
router.get('/', getPayrolls); // Get all payrolls with pagination and search
router.get('/:id', getPayrollById); // Get single payroll by ID
router.put('/:id', updatePayroll); // Update payroll
router.delete('/:id', deletePayroll); // Delete payroll

export default router;
