import express from 'express'
import cors from 'cors'
import authRouter from './routes/auth.js'
import employeeRouter from './routes/employee.js'
import attendanceRouter from './routes/attendance.js'
import projectRouter from './routes/addproject.js'
import vacancyRouter from './routes/vacancy.js'
import salaryRouter from './routes/salary.js';
import payrollRouter from './routes/payroll.js';
import leaveRouter from './routes/leave.js';
import todoRouter from './routes/todo.js';
console.log("Leave router loaded:", leaveRouter);
import connectToDatabase from './db/db.js'

connectToDatabase()
const app = express()
app.use(cors())
app.use(express.json())
app.use("/api/auth", authRouter);
app.use("/api/employees", employeeRouter);
app.use("/api/attendance", attendanceRouter);
app.use("/api/projects", projectRouter);
app.use("/api/vacancies", vacancyRouter);
app.use("/api/salaries", salaryRouter);
app.use("/api/payrolls", payrollRouter);
app.use("/api/leaves", leaveRouter);
app.use("/api/todos", todoRouter);

// Serve static files from uploads directory
app.use('/uploads', express.static('uploads'));

app.listen(process.env.PORT, () => {
  console.log(`Server is Running on port ${process.env.PORT}`);
});
