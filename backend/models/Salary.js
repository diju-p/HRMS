import mongoose from 'mongoose';

const SalarySchema = new mongoose.Schema(
  {
    employeeType: {
      type: String,
      required: true,
      trim: true,
    },
    employeeId: {
      type: String,
      required: true,
      trim: true,
    },
    employeeName: {
      type: String,
      required: true,
      trim: true,
    },
    basicSalary: {
      type: Number,
      required: true,
      default: 0,
    },
    leaveTravel: {
      type: Number,
      default: 0,
    },
    performancePay: {
      type: Number,
      default: 0,
    },
    medical: {
      type: Number,
      default: 0,
    },
    houseRentAllowance: {
      type: Number,
      default: 0,
    },
    conveyanceAllowance: {
      type: Number,
      default: 0,
    },
    otherAllowance: {
      type: Number,
      default: 0,
    },
    professionalTax: {
      type: Number,
      default: 0,
    },
    providentFund: {
      type: Number,
      default: 0,
    },
    insurance: {
      type: Number,
      default: 0,
    },
    otherDeduction: {
      type: Number,
      default: 0,
    },
    netPay: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { timestamps: true }
);

const Salary = mongoose.model('Salary', SalarySchema);

export default Salary;
