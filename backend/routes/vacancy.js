import express from "express";
import {
  addVacancy,
  getVacancies,
  getVacancyById,
  updateVacancy,
  deleteVacancy,
  getVacancyCount,
} from "../controllers/vacancyController.js";

const router = express.Router();

// Routes for vacancy CRUD operations
router.post("/", addVacancy); // Add new vacancy
router.get("/", getVacancies); // Get all vacancies
router.get("/count", getVacancyCount); // Get vacancy count
router.get("/:vid", getVacancyById); // Get single vacancy by vid
router.put("/:vid", updateVacancy); // Update vacancy
router.delete("/:vid", deleteVacancy); // Delete vacancy

export default router;
