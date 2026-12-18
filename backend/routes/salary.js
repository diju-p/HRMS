import express from 'express';
const router = express.Router();
import salaryController from '../controllers/salaryController.js';

router.get('/', salaryController.getAllSalaries);
router.get('/employee/:employeeId', salaryController.getSalaryByEmployeeId);
router.get('/employee-name/:employeeName', salaryController.getSalaryByEmployeeName);
router.get('/:id', salaryController.getSalaryById);
router.post('/', salaryController.createSalary);
router.put('/:id', salaryController.updateSalary);
router.delete('/:id', salaryController.deleteSalary);

export default router;
