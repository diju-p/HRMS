import mongoose from "mongoose";
console.log("Leave model loaded");

const leaveSchema = new mongoose.Schema({
  employeeName: { type: String, required: true },
  EmpId: { type: String, required: true },
  leave_type: { type: String, required: true },
  reason: { type: String, required: true },
  start_date: { type: Date, required: true },
  end_date: { type: Date, required: true },
  status: { type: String, required: true, enum: ["Pending", "Accept", "Denied"], default: "Pending" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const Leave = mongoose.model("Leave", leaveSchema);

export default Leave;
