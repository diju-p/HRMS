import mongoose from "mongoose";

const vacancySchema = new mongoose.Schema({
  vid: { type: String, required: true, unique: true },
  vname: { type: String, required: true },
  vidate: { type: Date, required: true },
  vedate: { type: Date, required: true },
  vpreq: { type: String, required: true },
  vdreq: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const Vacancy = mongoose.model("Vacancy", vacancySchema);

export default Vacancy;
