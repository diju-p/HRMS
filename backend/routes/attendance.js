import express from "express";
import {
  addAttendanceRecord,
  getAttendanceRecords,
} from "../controllers/attendanceController.js";

const router = express.Router();

// Routes for attendance operations
router.post("/", addAttendanceRecord); // Add attendance records
router.get("/", getAttendanceRecords); // Get attendance records for a date

export default router;
