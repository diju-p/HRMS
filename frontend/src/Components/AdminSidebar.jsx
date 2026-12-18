import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  FaBell,
  FaCalendar,
  FaDollarSign,
  FaMoneyCheckAlt,
  FaProjectDiagram,
  FaTachometerAlt,
  FaUniversity,
  FaUsers,
  FaWhatsapp,
  FaArrowLeft,
  FaArrowRight,
  FaAngleRight,
  FaAngleDown,
  FaBars,
} from "react-icons/fa";

const AdminSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleSidebar = () => setCollapsed(!collapsed);
  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  const linkClasses =
    "flex items-center justify-between px-4 py-3 bg-[#483D8B] hover:bg-[#3d3575] text-white border-b border-[#2e2758] transition-colors";
  const iconTextClasses = "flex items-center gap-3";

  return (
    <div
      className={`${
        collapsed ? "w-20" : "w-64"
      } h-screen bg-gradient-to-r from-purple-200 to-indigo-400 text-white fixed left-0 top-0 overflow-y-auto transition-all duration-300`}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-6 h-18 border-indigo-300">
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleSidebar();
          }}
          className="sidebar-icon ml-auto hover:text-gray-700 transition"
          style={{ fontSize: "24px", color: "#000" }}
        >
          {collapsed ? <FaBars /> : <FaBars />}
        </button>
      </div>

      {/* Menu */}
      <div className="flex flex-col mt-2">
        <NavLink to="/admin-dashboard" className={linkClasses}>
          <div className={iconTextClasses}>
            <FaTachometerAlt />
            {!collapsed && <span>Dashboard</span>}
          </div>
        </NavLink>

        {/* Employee Menu */}
        <div
          className={`${linkClasses} cursor-pointer`}
          onClick={() => toggleMenu('employee')}
        >
          <div className={iconTextClasses}>
            <FaUsers />
            {!collapsed && <span>Employee</span>}
          </div>
          {!collapsed && (
            <span className="ml-auto">
              {activeMenu === 'employee' ? <FaAngleDown /> : <FaAngleRight />}
            </span>
          )}
        </div>

        {activeMenu === 'employee' && !collapsed && (
          <div className="flex flex-col space-y-2 w-56 mx-auto mt-2">
            <NavLink
              to="/admin-dashboard/addemployee"
              className={({ isActive }) =>
                `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                  isActive
                    ? "bg-indigo-700 text-white shadow-md"
                    : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
                }`
              }
            >
              Add Employee
            </NavLink>

            <NavLink
              to="/admin-dashboard/viewemployee"
              className={({ isActive }) =>
                `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                  isActive
                    ? "bg-indigo-700 text-white shadow-md"
                    : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
                }`
              }
            >
              View Employees
            </NavLink>

            <NavLink
              to="/admin-dashboard/employeeattendance"
              className={({ isActive }) =>
                `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                  isActive
                    ? "bg-indigo-700 text-white shadow-md"
                    : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
                }`
              }
            >
              Employee Attendance
            </NavLink>
          </div>
        )}

        {/* Project Menu */}
        <div
          className={`${linkClasses} cursor-pointer`}
          onClick={() => toggleMenu('project')}
        >
          <div className={iconTextClasses}>
            <FaProjectDiagram />
            {!collapsed && <span>Project</span>}
          </div>
          {!collapsed && (
            <span className="ml-auto">
              {activeMenu === 'project' ? <FaAngleDown /> : <FaAngleRight />}
            </span>
          )}
        </div>

        {activeMenu === 'project' && !collapsed && (
          <div className="flex flex-col space-y-2 w-56 mx-auto mt-2">
            <NavLink to="/admin-dashboard/addproject" className={({ isActive }) =>
              `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
              }`
            }>
              Add Project
            </NavLink>

            <NavLink to="/admin-dashboard/viewproject" className={({ isActive }) =>
              `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
              }`
            }>
              View Projects
            </NavLink>
          </div>
        )}

        {/* Vacancies Menu */}
        <div
          className={`${linkClasses} cursor-pointer`}
          onClick={() => toggleMenu('vacancy')}
        >
          <div className={iconTextClasses}>
            <FaBell />
            {!collapsed && <span>Vacancies</span>}
          </div>
          {!collapsed && (
            <span className="ml-auto">
              {activeMenu === 'vacancy' ? <FaAngleDown /> : <FaAngleRight />}
            </span>
          )}
        </div>

        {activeMenu === 'vacancy' && !collapsed && (
          <div className="flex flex-col space-y-2 w-56 mx-auto mt-2">
            <NavLink to="/admin-dashboard/addvacancy" className={({ isActive }) =>
              `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
              }`
            }>
              Add Vacancy
            </NavLink>

            <NavLink to="/admin-dashboard/viewvacancies" className={({ isActive }) =>
              `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
              }`
            }>
              View Vacancies
            </NavLink>
          </div>
        )}

        {/* Salary Menu */}
        <div
          className={`${linkClasses} cursor-pointer`}
          onClick={() => toggleMenu('salary')}
        >
          <div className={iconTextClasses}>
            <FaDollarSign />
            {!collapsed && <span>Salary</span>}
          </div>
          {!collapsed && (
            <span className="ml-auto">
              {activeMenu === 'salary' ? <FaAngleDown /> : <FaAngleRight />}
            </span>
          )}
        </div>

        {activeMenu === 'salary' && !collapsed && (
          <div className="flex flex-col space-y-2 w-56 mx-auto mt-2">
            <NavLink to="/admin-dashboard/addsalary" className={({ isActive }) =>
              `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
              }`
            }>
              Add Salary
            </NavLink>

            <NavLink to="/admin-dashboard/viewsalary" className={({ isActive }) =>
              `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
              }`
            }>
              View Salary
            </NavLink>
            
          </div>
        )}

        {/* Payroll Menu */}
        <div
          className={`${linkClasses} cursor-pointer`}
          onClick={() => toggleMenu('payroll')}
        >
          <div className={iconTextClasses}>
            <FaMoneyCheckAlt />
            {!collapsed && <span>Payroll</span>}
          </div>
          {!collapsed && (
            <span className="ml-auto">
              {activeMenu === 'payroll' ? <FaAngleDown /> : <FaAngleRight />}
            </span>
          )}
        </div>

        {activeMenu === 'payroll' && !collapsed && (
          <div className="flex flex-col space-y-2 w-56 mx-auto mt-2">
            <NavLink to="/admin-dashboard/addpayroll" className={({ isActive }) =>
              `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
              }`
            }>
              Add Payroll
            </NavLink>

            <NavLink to="/admin-dashboard/viewpayroll" className={({ isActive }) =>
              `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
              }`
            }>
              View Payroll
            </NavLink>

           
          </div>
        )}

        {/* Leave Menu */}
        <div
          className={`${linkClasses} cursor-pointer`}
          onClick={() => toggleMenu('leave')}
        >
          <div className={iconTextClasses}>
            <FaCalendar />
            {!collapsed && <span>Leave</span>}
          </div>
          {!collapsed && (
            <span className="ml-auto">
              {activeMenu === 'leave' ? <FaAngleDown /> : <FaAngleRight />}
            </span>
          )}
        </div>

        {activeMenu === 'leave' && !collapsed && (
          <div className="flex flex-col space-y-2 w-56 mx-auto mt-2">
            <NavLink to="/admin-dashboard/addleave" className={({ isActive }) =>
              `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
              }`
            }>
              Add Leave
            </NavLink>

            <NavLink to="/admin-dashboard/viewleave" className={({ isActive }) =>
              `block w-full px-4 py-2 rounded-lg text-center transition-all duration-300 ${
                isActive
                  ? "bg-indigo-700 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
              }`
            }>
              View Leave
            </NavLink>
          </div>
        )}

       

        {/* WhatsApp */}
 <Link to="https://web.whatsapp.com/" className={linkClasses}>
  <div className={iconTextClasses}>
    <FaWhatsapp />
    {!collapsed && <span>WhatsApp Web</span>}
  </div>
</Link>
      </div>
    </div>
  );
};

export default AdminSidebar;
