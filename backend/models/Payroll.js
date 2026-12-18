import mongoose from 'mongoose';

const payrollSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employee',
    required: true,
  },
  salary: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Salary',
    required: true,
  },
  employeeType: {
    type: String,
    required: true,
    enum: ['Permanent', 'Contract'],
  },
  employeeId: {
    type: String,
    required: true,
  },
  employeeName: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: true,
  },
  position: {
    type: String,
    required: true,
  },
  // Bank Details
  accountHolder: {
    type: String,
    required: true,
  },
  accountNumber: {
    type: String,
    required: true,
  },
  ifscCode: {
    type: String,
    required: true,
  },
  bankName: {
    type: String,
    required: true,
  },
  branchName: {
    type: String,
  },
  // Salary Details
  basicSalary: {
    type: Number,
    required: true,
  },
  totalAllowances: {
    type: Number,
    required: true,
  },
  totalDeductions: {
    type: Number,
    required: true,
  },
  netPay: {
    type: Number,
    required: true,
  },
  // Pay Period Details
  payPeriod: {
    type: String,
    required: true,
    enum: ['Monthly', 'Weekly', 'Bi-weekly'],
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    default: 'Processed',
    enum: ['Pending', 'Processed', 'Paid'],
  },
}, { timestamps: true });

const Payroll = mongoose.model('Payroll', payrollSchema);

export default Payroll;
