import Vacancy from "../models/Vacancy.js";

// Add new vacancy
export const addVacancy = async (req, res) => {
  try {
    const vacancyData = req.body;
    const newVacancy = new Vacancy(vacancyData);
    await newVacancy.save();
    res.status(201).json({ message: "Vacancy added successfully", vacancy: newVacancy });
  } catch (error) {
    console.error("Error adding vacancy:", error);
    if (error.code === 11000) {
      res.status(400).json({ message: "Vacancy ID already exists" });
    } else {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  }
};

// Get all vacancies
export const getVacancies = async (req, res) => {
  try {
    const vacancies = await Vacancy.find().sort({ createdAt: -1 });
    res.status(200).json(vacancies);
  } catch (error) {
    console.error("Error fetching vacancies:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get single vacancy by ID
export const getVacancyById = async (req, res) => {
  try {
    const { vid } = req.params;
    const vacancy = await Vacancy.findOne({ vid });
    if (!vacancy) {
      return res.status(404).json({ message: "Vacancy not found" });
    }
    res.status(200).json(vacancy);
  } catch (error) {
    console.error("Error fetching vacancy:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update vacancy
export const updateVacancy = async (req, res) => {
  try {
    const { vid } = req.params;
    const updateData = req.body;
    updateData.updatedAt = new Date();

    const updatedVacancy = await Vacancy.findOneAndUpdate({ vid }, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedVacancy) {
      return res.status(404).json({ message: "Vacancy not found" });
    }

    res.status(200).json({ message: "Vacancy updated successfully", vacancy: updatedVacancy });
  } catch (error) {
    console.error("Error updating vacancy:", error);
    if (error.code === 11000) {
      res.status(400).json({ message: "Vacancy ID already exists" });
    } else {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  }
};

// Delete vacancy
export const deleteVacancy = async (req, res) => {
  try {
    const { vid } = req.params;
    const deletedVacancy = await Vacancy.findOneAndDelete({ vid });

    if (!deletedVacancy) {
      return res.status(404).json({ message: "Vacancy not found" });
    }

    res.status(200).json({ message: "Vacancy deleted successfully" });
  } catch (error) {
    console.error("Error deleting vacancy:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get total vacancy count
export const getVacancyCount = async (req, res) => {
  try {
    const count = await Vacancy.countDocuments();
    res.status(200).json({ count });
  } catch (error) {
    console.error("Error fetching vacancy count:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
