import React from 'react'
import { useAuth } from '../context/authContext.jsx'
import AdminSidebar from '../components/AdminSidebar.jsx'
import Navbar from '../components/Navbar.jsx'
import AdminSummary from '../components/AdminSummary.jsx'
import { Outlet, useLocation } from 'react-router-dom'

const AdminDashboard = () => {
  const { user } = useAuth()
  const location = useLocation()

  return (
    <div className="flex">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main content area */}
      <div className="flex-1 bg-gray-100 h-screen overflow-y-auto">
        <Navbar />

        {/* Show summary only on main dashboard */}
        {location.pathname === "/admin-dashboard" ? (
          <AdminSummary />
        ) : (
          <div className="p-6">
            <Outlet /> {/* Nested routes like AddEmployee, ViewEmployees load here */}
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard