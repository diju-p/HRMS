import express from "express";
import {
  addLeave,
  getLeaves,
  updateLeaveStatus,
  getLeaveTypes,
  getPendingLeavesCount,
} from "../controllers/leaveController.js";

const router = express.Router();
console.log("Leave routes loaded");

// Routes for leave CRUD operations
router.post("/", addLeave); // Add new leave request
router.get("/", getLeaves); // Get all leave requests
router.get("/pending-count", getPendingLeavesCount); // Get pending leave count
router.patch("/:id", updateLeaveStatus); // Update leave status
router.get("/leave-types", getLeaveTypes); // Get leave types

export default router;
