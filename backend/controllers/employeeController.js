// Import necessary modules
import Employee from "../models/Employee.js";
import multer from "multer";
import path from "path";
import fs from "fs";

// Multer storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = "uploads/profileImages";
    // Create directory if not exists
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

// Multer upload instance
export const upload = multer({ storage: storage });


// Add new employee
export const addEmployee = async (req, res) => {
  try {
    // Handle file upload
    if (req.file) {
      req.body.profileImage = req.file.filename;
    }
    const employeeData = req.body;

    // Auto-generate empId based on employeeType
    const employeeType = employeeData.employeeType;
    let prefix = "";
    if (employeeType === "Permanent") {
      prefix = "PSPL";
    } else if (employeeType === "Contract") {
      prefix = "PSPLC";
    }

    // Find all existing empId with the same prefix to get the highest number
    const employeesWithPrefix = await Employee.find({
      empId: { $regex: `^${prefix}` }
    });

    let maxNumber = -1;
    employeesWithPrefix.forEach(emp => {
      const numberPart = emp.empId.replace(prefix, "");
      const num = parseInt(numberPart);
      if (!isNaN(num) && num > maxNumber) {
        maxNumber = num;
      }
    });

    const nextNumber = maxNumber + 1;

    employeeData.empId = `${prefix}${nextNumber}`;

    const newEmployee = new Employee(employeeData);
    await newEmployee.save();
    res.status(201).json({ message: "Employee added successfully", employee: newEmployee });
  } catch (error) {
    console.error("Error adding employee:", error);
    if (error.code === 11000) {
      res.status(400).json({ message: "Employee ID already exists" });
    } else {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  }
};

// Get all employees with pagination and search
export const getEmployees = async (req, res) => {
  try {
    const { search = "", page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const searchQuery = search
      ? {
          $or: [
            { firstName: { $regex: search, $options: "i" } },
            { lastName: { $regex: search, $options: "i" } },
            { empId: { $regex: search, $options: "i" } },
            { mobileNumber: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const employees = await Employee.find(searchQuery)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const totalEmployees = await Employee.countDocuments(searchQuery);
    const totalPages = Math.ceil(totalEmployees / limit);

    res.status(200).json({
      employees,
      totalPages,
      currentPage: parseInt(page),
      totalEmployees,
    });
  } catch (error) {
    console.error("Error fetching employees:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get single employee by ID
export const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(employee);
  } catch (error) {
    console.error("Error fetching employee:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update employee
export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    // Handle file upload
    if (req.file) {
      req.body.profileImage = req.file.filename;
    }
    const updateData = req.body;
    updateData.updatedAt = new Date();

    const updatedEmployee = await Employee.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee updated successfully", employee: updatedEmployee });
  } catch (error) {
    console.error("Error updating employee:", error);
    if (error.code === 11000) {
      res.status(400).json({ message: "Employee ID already exists" });
    } else {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  }
};

// Delete employee
export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEmployee = await Employee.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    console.error("Error deleting employee:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get employees by type
export const getEmployeesByType = async (req, res) => {
  try {
    const { type } = req.params;
    const employees = await Employee.find({ employeeType: type });
    res.status(200).json(employees);
  } catch (error) {
    console.error("Error fetching employees by type:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get employee by empId
export const getEmployeeByEmpId = async (req, res) => {
  try {
    const { empId } = req.params;
    const employee = await Employee.findOne({ empId: empId });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(employee);
  } catch (error) {
    console.error("Error fetching employee by empId:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get total employee count
export const getEmployeeCount = async (req, res) => {
  try {
    const count = await Employee.countDocuments();
    res.status(200).json({ count });
  } catch (error) {
    console.error("Error fetching employee count:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
