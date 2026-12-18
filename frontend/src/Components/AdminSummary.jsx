import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaUsers, FaCalendarAlt, FaTasks, FaBriefcase } from "react-icons/fa";
import axios from "axios";
import CalendarButton from "./CalendarButton";
import Event from "./Event";
import "font-awesome/css/font-awesome.min.css";



const AdminSummary = () => {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [pendingLeaves, setPendingLeaves] = useState(0);
  const [totalProjects, setTotalProjects] = useState(0);
  const [totalVacancies, setTotalVacancies] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [empRes, leaveRes, projRes, vacRes] = await Promise.all([
          axios.get("http://localhost:5000/api/employees/count"),
          axios.get("http://localhost:5000/api/leaves/pending-count"),
          axios.get("http://localhost:5000/api/projects/count"),
          axios.get("http://localhost:5000/api/vacancies/count"),
        ]);
        setTotalEmployees(empRes.data.count);
        setPendingLeaves(leaveRes.data.count);
        setTotalProjects(projRes.data.count);
        setTotalVacancies(vacRes.data.count);
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    };
    fetchCounts();
  }, []);

  return (
  <div className=" bg-gray-80 text-black font-sans p-8 ml-64 ">
    {/* Navbar */}
    <nav className="bg-gradient-to-r from-[#0f172a] via-[#3152ac] to-[#0f172a] shadow-md rounded-lg px-6 py-3 flex items-center justify-between text-white space-x-12 mb-12">
      <div
        className="text-white font-semibold text-lg tracking-wide hover:text-teal-300 transition"
      >
        EMPLOYEE
      </div>
      
      <div
        className="text-white font-semibold text-lg tracking-wide hover:text-teal-300 transition"
      >
        PROJECT
      </div>

    <div className="flex items-center gap-4"> {/* 👈 smaller gap only here */}
      <CalendarButton />
      <Event />
      <Link to="/todoapp" className="text-white font-semibold text-lg tracking-wide hover:text-teal-300 transition">
        <i className="fa fa-plus-circle"></i>
        </Link>
    </div>
    </nav>

    {/* Container */}
    <div className="container mx-auto w-[95%] max-w-[1200px]">
      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Employee Card */}
        <Link to="/admin-dashboard/viewemployee">
          <div className="group bg-white text-black rounded-xl border border-gray-200 shadow-md hover:-translate-y-2 hover:shadow-2xl transition-all relative overflow-hidden">
            {/* Decorative Shapes */}
            <div className="absolute top-2 right-2 w-12 h-12 bg-orange-500/20 rotate-45 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute bottom-5 left-5 w-0 h-0 border-l-[15px] border-r-[15px] border-b-[25px] border-l-transparent border-r-transparent border-b-green-400/30 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute -top-10 -left-10 w-36 h-36 rounded-full bg-teal-400/20 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-indigo-600/20 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>

            {/* Card Body */}
            <div className="relative z-10 p-8 text-center">
              <div className="text-gray-500 text-6xl mb-4 hover:text-teal-400 transition-colors">
                <FaUsers />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-800">
                Employee
              </h3>
              <h4 className="text-2xl font-bold text-indigo-600">
                {totalEmployees}
              </h4>
            </div>
          </div>
        </Link>

        {/* Leave Request Card */}
        <Link to="/admin-dashboard/viewleave">
          <div className="group bg-white text-black rounded-xl border border-gray-200 shadow-md hover:-translate-y-2 hover:shadow-2xl transition-all relative overflow-hidden">
            <div className="absolute top-2 right-2 w-12 h-12 bg-orange-500/20 rotate-45 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute bottom-5 left-5 w-0 h-0 border-l-[15px] border-r-[15px] border-b-[25px] border-l-transparent border-r-transparent border-b-green-400/30 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute -top-10 -left-10 w-36 h-36 rounded-full bg-teal-400/20 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-indigo-600/20 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>

            <div className="relative z-10 p-8 text-center">
              <div className="text-gray-500 text-6xl mb-4 hover:text-teal-400 transition-colors">
                <FaCalendarAlt />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-800">
                Leave Request
              </h3>
              <h4 className="text-2xl font-bold text-indigo-600">
                {pendingLeaves}
              </h4>
            </div>
          </div>
        </Link>

        {/* Projects Card */}
        <Link to="/admin-dashboard/viewproject">
          <div className="group bg-white text-black rounded-xl border border-gray-200 shadow-md hover:-translate-y-2 hover:shadow-2xl transition-all relative overflow-hidden">
            <div className="absolute top-2 right-2 w-12 h-12 bg-orange-500/20 rotate-45 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute bottom-5 left-5 w-0 h-0 border-l-[15px] border-r-[15px] border-b-[25px] border-l-transparent border-r-transparent border-b-green-400/30 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute -top-10 -left-10 w-36 h-36 rounded-full bg-teal-400/20 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-indigo-600/20 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>

            <div className="relative z-10 p-8 text-center">
              <div className="text-gray-500 text-6xl mb-4 hover:text-teal-400 transition-colors">
                <FaTasks />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-800">
                Projects
              </h3>
              <h4 className="text-2xl font-bold text-indigo-600">
                {totalProjects}
              </h4>
            </div>
          </div>
        </Link>

        {/* Vacancies Card */}
        <Link to="/admin-dashboard/viewvacancies">
          <div className="group bg-white text-black rounded-xl border border-gray-200 shadow-md hover:-translate-y-2 hover:shadow-2xl transition-all relative overflow-hidden">
            <div className="absolute top-2 right-2 w-12 h-12 bg-orange-500/20 rotate-45 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute bottom-5 left-5 w-0 h-0 border-l-[15px] border-r-[15px] border-b-[25px] border-l-transparent border-r-transparent border-b-green-400/30 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute -top-10 -left-10 w-36 h-36 rounded-full bg-teal-400/20 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>
            <div className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-indigo-600/20 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all"></div>

            <div className="relative z-10 p-8 text-center">
              <div className="text-gray-500 text-6xl mb-4 hover:text-teal-400 transition-colors">
                <FaBriefcase />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-800">
                Vacancies
              </h3>
              <h4 className="text-2xl font-bold text-indigo-600">
                {totalVacancies}
              </h4>
            </div>
          </div>
        </Link>
      </div>

      {/* Divider */}
      <hr className="my-12 border-t-4 border-indigo-700 rounded-lg shadow" />

      
    </div>
  </div>
  );
};

export default AdminSummary;
