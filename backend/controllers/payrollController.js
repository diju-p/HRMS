import Payroll from '../models/Payroll.js';
import Employee from '../models/Employee.js';
import Salary from '../models/Salary.js';

// Add new payroll
export const addPayroll = async (req, res) => {
  try {
    const {
      employeeType,
      employeeId: empId,
      employeeName,
      department,
      position,
      accountHolder,
      accountNumber,
      ifscCode,
      bankName,
      branchName,
      basicSalary,
      totalAllowances,
      totalDeductions,
      netPay,
      payPeriod,
      startDate,
      endDate,
      employeeDetails,
      salaryDetails
    } = req.body;

    // Find Employee by empId
    const employee = await Employee.findOne({ empId });
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    // Find Salary by employee (using empId or _id from details)
    let salary;
    if (salaryDetails && salaryDetails._id) {
      salary = await Salary.findById(salaryDetails._id);
    } else {
      // Fallback: find by employeeId if provided in salaryDetails
      const salaryEmpId = salaryDetails?.employeeId || empId;
      salary = await Salary.findOne({ employeeId: salaryEmpId });
    }
    if (!salary) {
      return res.status(404).json({ message: 'Salary record not found for this employee' });
    }

    // Create payroll data
    const payrollData = {
      employee: employee._id,
      salary: salary._id,
      employeeType,
      employeeId: empId,
      employeeName,
      department,
      position,
      accountHolder,
      accountNumber,
      ifscCode,
      bankName,
      branchName,
      basicSalary,
      totalAllowances,
      totalDeductions,
      netPay,
      payPeriod,
      startDate,
      endDate,
    };

    const newPayroll = new Payroll(payrollData);
    await newPayroll.save();

    // Populate for response
    const populatedPayroll = await Payroll.findById(newPayroll._id)
      .populate('employee', 'firstName lastName empId department position')
      .populate('salary', 'basicSalary allowances deductions netPay');

    res.status(201).json({ message: 'Payroll added successfully', payroll: populatedPayroll });
  } catch (error) {
    console.error('Error adding payroll:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all payrolls with pagination and search
export const getPayrolls = async (req, res) => {
  try {
    const { search = '', page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const searchQuery = search
      ? {
          $or: [
            { employeeName: { $regex: search, $options: 'i' } },
            { employeeId: { $regex: search, $options: 'i' } },
            { department: { $regex: search, $options: 'i' } },
          ],
        }
      : {};

    const payrolls = await Payroll.find(searchQuery)
      .populate('employee', 'firstName lastName empId department position')
      .populate('salary', 'basicSalary allowances deductions netPay')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const totalPayrolls = await Payroll.countDocuments(searchQuery);
    const totalPages = Math.ceil(totalPayrolls / limit);

    res.status(200).json({
      payrolls,
      totalPages,
      currentPage: parseInt(page),
      totalPayrolls,
    });
  } catch (error) {
    console.error('Error fetching payrolls:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single payroll by ID
export const getPayrollById = async (req, res) => {
  try {
    const { id } = req.params;
    const payroll = await Payroll.findById(id)
      .populate('employee', 'firstName lastName empId department position accountHolder accountNumber ifscCode bankName branchName')
      .populate('salary', 'basicSalary leaveTravel performancePay medical houseRentAllowance conveyanceAllowance otherAllowance professionalTax providentFund insurance otherDeduction netPay');
    if (!payroll) {
      return res.status(404).json({ message: 'Payroll not found' });
    }
    res.status(200).json(payroll);
  } catch (error) {
    console.error('Error fetching payroll:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update payroll
export const updatePayroll = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    updateData.updatedAt = new Date();

    // If updating employee or salary references
    if (updateData.employeeId) {
      const employee = await Employee.findOne({ empId: updateData.employeeId });
      if (employee) {
        updateData.employee = employee._id;
      }
    }
    if (updateData.salaryDetails && updateData.salaryDetails._id) {
      updateData.salary = updateData.salaryDetails._id;
    }

    const updatedPayroll = await Payroll.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).populate('employee', 'firstName lastName empId department position')
      .populate('salary', 'basicSalary allowances deductions netPay');

    if (!updatedPayroll) {
      return res.status(404).json({ message: 'Payroll not found' });
    }

    res.status(200).json({ message: 'Payroll updated successfully', payroll: updatedPayroll });
  } catch (error) {
    console.error('Error updating payroll:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete payroll
export const deletePayroll = async (req, res) => {
  try {
    const { id } = req.params;
    const payroll = await Payroll.findByIdAndDelete(id);
    if (!payroll) {
      return res.status(404).json({ message: 'Payroll not found' });
    }
    res.status(200).json({ message: 'Payroll deleted successfully' });
  } catch (error) {
    console.error('Error deleting payroll:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
