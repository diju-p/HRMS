import express from "express";
import {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getEmployeesByType,
  getEmployeeByEmpId,
  getEmployeeCount,
  upload,
} from "../controllers/employeeController.js";

const router = express.Router();

// Routes for employee CRUD operations
router.post("/", upload.single("profileImage"), addEmployee); // Add new employee with file upload
router.get("/", getEmployees); // Get all employees with pagination and search
router.get("/count", getEmployeeCount); // Get total employee count
router.get("/type/:type", getEmployeesByType); // Get employees by type
router.get("/empId/:empId", getEmployeeByEmpId); // Get employee by empId
router.get("/:id", getEmployeeById); // Get single employee by ID
router.put("/:id", upload.single("profileImage"), updateEmployee); // Update employee with file upload
router.delete("/:id", deleteEmployee); // Delete employee

export default router;
