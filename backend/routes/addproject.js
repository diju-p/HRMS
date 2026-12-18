import express from "express";
import {
  addProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  getProjectCount,
} from "../controllers/addprojectController.js";

const router = express.Router();

// Routes for project CRUD operations
router.post("/", addProject); // Add new project
router.get("/", getProjects); // Get all projects
router.get("/count", getProjectCount); // Get total project count
router.get("/:id", getProjectById); // Get single project by ID
router.put("/:id", updateProject); // Update project
router.delete("/:id", deleteProject); // Delete project

export default router;
