import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  empId: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  middleName: { type: String },
  lastName: { type: String, required: true },
  gender: { type: String, required: true, enum: ["Male", "Female"] },
  birthDate: { type: Date, required: true },
  maritalStatus: { type: String, required: true, enum: ["Married", "Unmarried"] },
  mobileNumber: { type: String, required: true },
  localAddress: { type: String, required: true },
  permanentAddress: { type: String, required: true },
  state: { type: String, required: true },
  city: { type: String, required: true },
  aadharNumber: { type: String, required: true },
  joinDate: { type: Date, required: true },
  bankName: { type: String, required: true },
  ifscCode: { type: String, required: true },
  branchName: { type: String },
  profileImage: { type: String },
  status: { type: String, required: true, enum: ["Active", "Inactive"] },
  employeeType: { type: String, required: true, enum: ["Permanent", "Contract"] },
  position: { type: String, required: true, enum: ["HR Manager", "Project Manager", "Assistant Manager", "HR", "Senior Developer", "Junior Developer"] },
  department: { type: String, required: true },
  email: { type: String, required: true },
  pancard: { type: String, required: true },
  accountHolder: { type: String, required: true },
  accountNumber: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;
