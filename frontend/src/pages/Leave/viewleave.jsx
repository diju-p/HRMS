// LeaveRequest.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaThumbsUp, FaThumbsDown } from "react-icons/fa";

const LeaveRequest = () => {
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [acceptedLeaves, setAcceptedLeaves] = useState([]);
  const [deniedLeaves, setDeniedLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all leaves
  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/leaves");
      const leaves = res.data || [];

      setPendingLeaves(leaves.filter((l) => l.status === "Pending"));
      setAcceptedLeaves(leaves.filter((l) => l.status === "Accept"));
      setDeniedLeaves(leaves.filter((l) => l.status === "Denied"));
    } catch (err) {
      console.error("Error fetching leave data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  // Handle Accept/Deny actions
  const handleAction = async (id, action) => {
    try {
      await axios.patch(`http://localhost:5000/api/leaves/${id}`, {
        status: action,
      });
      fetchLeaves();
    } catch (err) {
      console.error("Error updating leave status:", err);
    }
  };

  // Render table rows
  const renderLeaveRow = (leave, index, showActions = false) => (
    <tr key={leave._id || index}>
      <td className="px-3 py-2">{index + 1}</td>
      <td className="px-3 py-2">{leave.employeeName || "N/A"}</td>
      <td className="px-3 py-2">{leave.EmpId || "N/A"}</td>
      <td className="px-3 py-2">
        <span className="badge bg-info text-dark">
          {leave.leave_type || "N/A"}
        </span>
      </td>
      <td className="px-3 py-2">{leave.reason || "—"}</td>
      <td className="px-3 py-2">
        {leave.start_date
          ? new Date(leave.start_date).toLocaleDateString()
          : "N/A"}
      </td>
      <td className="px-3 py-2">
        {leave.end_date
          ? new Date(leave.end_date).toLocaleDateString()
          : "N/A"}
      </td>
      {showActions && (
        <td className="px-3 py-2 text-center">
       <button
  className="btn btn-sm text-white"
  style={{
    backgroundColor: "#28a745", // Green
    borderRadius: "6px",
    padding: "4px 12px",
    marginRight: "10px", // ✅ space between buttons
    boxShadow: "0 2px 6px rgba(0,0,0,0.15)", // subtle shadow
  }}
  onClick={() => handleAction(leave._id, "Accept")}
>
  <FaThumbsUp className="me-1" /> Accept
</button>

<button
  className="btn btn-sm text-white"
  style={{
    backgroundColor: "#dc3545", // Red
    borderRadius: "6px",
    padding: "4px 12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.15)", // subtle shadow
  }}
  onClick={() => handleAction(leave._id, "Denied")}
>
  <FaThumbsDown className="me-1" /> Deny
</button>

        </td>
      )}
    </tr>
  );

  const LeaveTable = ({ title, color, leaves, showActions = false }) => (
    <div className="card shadow-sm mb-4">
      <div
        className="card-header text-white"
        style={{ background: color }}
      >
        <h5 className="mb-0 text-center">{title}</h5>
      </div>
      <div className="card-body"  style={{ marginLeft: "120px" }}>
        {leaves.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle text-center">
              <thead className="table-light">
                <tr>
                  <th className="px-3 py-2">#</th>
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Emp ID</th>
                  <th className="px-3 py-2">Leave Type</th>
                  <th className="px-3 py-2">Reason</th>
                  <th className="px-3 py-2">Start Date</th>
                  <th className="px-3 py-2">End Date</th>
                  {showActions && <th className="px-3 py-2">Action</th>}
                </tr>
              </thead>
              <tbody>
                {leaves.map((l, i) => renderLeaveRow(l, i, showActions))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-muted mb-0">No records found.</p>
        )}
      </div>
    </div>
  );

  if (loading) {
    return (
      <p className="text-center mt-4 fw-bold">⏳ Loading leave data...</p>
    );
  }

  return (
     <div
      className="d-flex justify-content-center align-items-center"
      style={{ marginLeft: "200px",  background: "#f8f9fa" }}
    >
      <div
        className="card shadow-lg"
        style={{
          width: "90%",
          maxWidth: "1100px",
          maxHeight: "90vh",
          overflowY: "auto",
           marginLeft: "80px",
        }}
      >
        <div className="card-header bg-primary text-white text-center">
          <h4 className="mb-0" style={{
        color: "#4338ca",
        fontSize: "28px",
        fontWeight: "bold",
        marginBottom: "10px",
      }}
      >Leave Management</h4>
        </div>
        <div className="card-body">
          <LeaveTable
            title="📩 Pending Leave Requests"
            color="#ffc107"
            leaves={pendingLeaves}
            showActions={true}
          />
          <LeaveTable
            title="✅ Accepted Leaves"
            color="#198754"
            leaves={acceptedLeaves}
          />
          <LeaveTable
            title="❌ Denied Leaves"
            color="#dc3545"
            leaves={deniedLeaves}
          />
        </div>
      </div>
    </div>
  );
};

export default LeaveRequest;
