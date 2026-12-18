import Salary from '../models/Salary.js';

// Get all salaries
const getAllSalaries = async (req, res) => {
  try {
    const salaries = await Salary.find();
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching salaries', error });
  }
};

// Get salary by ID
const getSalaryById = async (req, res) => {
  try {
    const salary = await Salary.findById(req.params.id);
    if (!salary) {
      return res.status(404).json({ message: 'Salary not found' });
    }
    res.json(salary);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching salary', error });
  }
};

// Create new salary
const createSalary = async (req, res) => {
  try {
    const salary = new Salary(req.body);
    await salary.save();
    res.status(201).json(salary);
  } catch (error) {
    res.status(400).json({ message: 'Error creating salary', error });
  }
};

// Update salary by ID
const updateSalary = async (req, res) => {
  try {
    const salary = await Salary.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!salary) {
      return res.status(404).json({ message: 'Salary not found' });
    }
    res.json(salary);
  } catch (error) {
    res.status(400).json({ message: 'Error updating salary', error });
  }
};

// Delete salary by ID
const deleteSalary = async (req, res) => {
  try {
    const salary = await Salary.findByIdAndDelete(req.params.id);
    if (!salary) {
      return res.status(404).json({ message: 'Salary not found' });
    }
    res.json({ message: 'Salary deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting salary', error });
  }
};

// Get salary by employee ID
const getSalaryByEmployeeId = async (req, res) => {
  try {
    const { employeeId } = req.params;
    console.log('Fetching salary details for employee ID:', employeeId);

    const salary = await Salary.findOne({ employeeId });
    if (!salary) {
      console.log('No salary record found for employee ID:', employeeId);
      return res.status(404).json({ message: 'Salary not found for this employee' });
    }

    console.log('Found salary record for employee ID:', employeeId);

    // Calculate total allowances and total deductions
    const totalAllowances = salary.leaveTravel + salary.performancePay + salary.medical +
                           salary.houseRentAllowance + salary.conveyanceAllowance + salary.otherAllowance;

    const totalDeductions = salary.professionalTax + salary.providentFund + salary.insurance + salary.otherDeduction;

    // Return salary details with calculated totals
    const salaryDetails = {
      _id: salary._id,
      employeeId: salary.employeeId,
      employeeName: salary.employeeName,
      basicSalary: salary.basicSalary,
      allowances: {
        leaveTravel: salary.leaveTravel,
        performancePay: salary.performancePay,
        medical: salary.medical,
        houseRentAllowance: salary.houseRentAllowance,
        conveyanceAllowance: salary.conveyanceAllowance,
        otherAllowance: salary.otherAllowance,
        total: totalAllowances
      },
      deductions: {
        professionalTax: salary.professionalTax,
        providentFund: salary.providentFund,
        insurance: salary.insurance,
        otherDeduction: salary.otherDeduction,
        total: totalDeductions
      },
      netPay: salary.netPay
    };

    res.status(200).json(salaryDetails);
  } catch (error) {
    console.error("Error fetching salary by employee ID:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get salary by employee name
const getSalaryByEmployeeName = async (req, res) => {
  try {
    const { employeeName } = req.params;
    const salary = await Salary.findOne({ employeeName });
    if (!salary) {
      return res.status(404).json({ message: 'Salary not found for this employee' });
    }

    // Calculate total allowances and total deductions
    const totalAllowances = salary.leaveTravel + salary.performancePay + salary.medical +
                           salary.houseRentAllowance + salary.conveyanceAllowance + salary.otherAllowance;

    const totalDeductions = salary.professionalTax + salary.providentFund + salary.insurance + salary.otherDeduction;

    // Return salary details with calculated totals
    const salaryDetails = {
      _id: salary._id,
      employeeId: salary.employeeId,
      employeeName: salary.employeeName,
      basicSalary: salary.basicSalary,
      allowances: {
        leaveTravel: salary.leaveTravel,
        performancePay: salary.performancePay,
        medical: salary.medical,
        houseRentAllowance: salary.houseRentAllowance,
        conveyanceAllowance: salary.conveyanceAllowance,
        otherAllowance: salary.otherAllowance,
        total: totalAllowances
      },
      deductions: {
        professionalTax: salary.professionalTax,
        providentFund: salary.providentFund,
        insurance: salary.insurance,
        otherDeduction: salary.otherDeduction,
        total: totalDeductions
      },
      netPay: salary.netPay
    };

    res.status(200).json(salaryDetails);
  } catch (error) {
    console.error("Error fetching salary by employee name:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export default {
  getAllSalaries,
  getSalaryById,
  createSalary,
  updateSalary,
  deleteSalary,
  getSalaryByEmployeeId,
  getSalaryByEmployeeName,
};
