import express from "express";
import {
  addTodo,
  getTodos,
  updateTodo,
  deleteTodo,
} from "../controllers/todoController.js";
import verifyUser from "../middleware/authMiddleware.js";

const router = express.Router();

// Routes for todo CRUD operations
router.post("/", verifyUser, addTodo); // Add new todo
router.get("/", verifyUser, getTodos); // Get all todos for user
router.put("/:id", verifyUser, updateTodo); // Update todo
router.delete("/:id", verifyUser, deleteTodo); // Delete todo

export default router;
