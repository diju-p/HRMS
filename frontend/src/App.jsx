import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Employeedashboard from "./pages/Employeedashboard";
import PrivateRoutes from "./utils/PrivateRoutes";
import RoleBaseRoutes from "./utils/RoleBaseRoutes";

//Employee
import AddEmployee from "../src/pages/Employee/addemployee.jsx";
import ViewEmployees from "../src/pages/Employee/viewemployee.jsx";
import EmployeesAttendance from "../src/pages/Employee/employeeattendance.jsx";
import EmployeeDetail from "../src/pages/Employee/employeedetail.jsx";
import EmployeeDetails from "../src/pages/Employee/employeedetail.jsx";

//project
import AddProject from "../src/pages/Project/addproject.jsx";
import ViewProject from "../src/pages/Project/viewproject.jsx";

//Vacancy
import AddVacancy from "../src/pages/Vacancy/addvacancy.jsx";
import ViewVacancies from "../src/pages/Vacancy/viewvacancies.jsx";

//Salary
import AddSalary from "../src/pages/Salary/addsalary.jsx";
import ViewSalary from "../src/pages/Salary/viewsalary.jsx";
import SalaryDetail from "../src/pages/Salary/salarydetail.jsx";

//Payroll
import AddPayroll from "./pages/Payroll/addpayroll.jsx";
import ViewPayroll from "./pages/Payroll/viewpayroll.jsx";
import PayrollDetail from "./pages/Payroll/payrolldetail.jsx";

//Leave
import AddLeave from "./pages/Leave/addleave.jsx";
import ViewLeave from "./pages/Leave/viewleave.jsx";

//TodoList
import TodoApp from "./pages/Todolist/TodoApp";

//ChangePassword
import ChangePassword from "./pages/ChangePassword.jsx";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/admin-dashboard" />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Admin Dashboard with nested routes */}
        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRole={["admin"]}>
                <AdminDashboard />
              </RoleBaseRoutes>
            </PrivateRoutes>
          }
        >
          {/* Employeeee */}
          <Route path="addemployee" element={<AddEmployee />} />
          <Route path="viewemployee" element={<ViewEmployees />} />
          <Route path="detailview/:id" element={<EmployeeDetail />} />
          <Route path="employeeedit/:id" element={<AddEmployee />} />
          <Route path="employeeattendance" element={<EmployeesAttendance />} />

           {/* Project */}
          <Route path="addproject" element={<AddProject />} />
          <Route path="viewproject" element={<ViewProject />} />
          <Route path="editproject/:id" element={<AddProject />} />

           {/* Vacancy */}
          <Route path="addvacancy" element={<AddVacancy />} />
          <Route path="viewvacancies" element={<ViewVacancies />} />
          <Route path="editvacancy/:vid" element={<AddVacancy />} />

           {/* Salary */}
          <Route path="addsalary/:id?" element={<AddSalary />} />
          <Route path="viewsalary" element={<ViewSalary />} />
          <Route path="viewsalary/:id" element={<SalaryDetail />} />

           {/* Payroll */}
          <Route path="addpayroll/:id?" element={<AddPayroll />} />
          <Route path="viewpayroll" element={<ViewPayroll />} />
          <Route path="payrolldetail/:id" element={<PayrollDetail />} />

           {/* Leave*/}
          <Route path="addleave" element={<AddLeave />} />
          <Route path="viewleave" element={<ViewLeave />} />

        </Route>

        {/* Employee Dashboard */}
        <Route path="/employee-dashboard" element={<Employeedashboard />} />

            {/* Todolist */}
        <Route path="todoapp" element={<TodoApp />} />

         {/* Dashboard */}
         <Route path="changepassword" element={<ChangePassword />} />
      

      </Routes>
    </BrowserRouter>
  );
}

export default App;
