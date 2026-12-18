// AddLeave.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import { FaCalendar, FaPencilAlt, FaSun, FaUser } from "react-icons/fa";

const AddLeave = () => {
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [leaveDetails, setLeaveDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    employeeName: "",
    EmpId: "",
    leave_type: "",
    reason: "",
    start_date: "",
    end_date: "",
  });

  // Fetch leave types + leave records + employees
  useEffect(() => {
    fetchLeaveTypes();
    fetchLeaves();
    fetchEmployees();
  }, []);

  const fetchLeaveTypes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/leaves/leave-types");
      setLeaveTypes(res.data || []);
    } catch (err) {
      console.error("Error fetching leave types:", err);
    }
  };

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/leaves");
      setLeaveDetails(res.data || []);
    } catch (err) {
      console.error("Error fetching leave data:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/employees");
      // Fix: Use res.data or res.data.employees, depending on your API response
      setEmployees(res.data.employees || res.data || []);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  // Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle employee ID selection change
  const handleEmpIdChange = (e) => {
    const selectedEmpId = e.target.value;
    const selectedEmployee = employees.find((emp) => emp.empId === selectedEmpId);
    setFormData({
      ...formData,
      EmpId: selectedEmpId,
      employeeName: selectedEmployee
        ? `${selectedEmployee.firstName} ${selectedEmployee.lastName}`
        : "",
    });
  };

  // Submit leave request
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.employeeName || !formData.EmpId) {
      return alert("❌ Employee Name and EmpId are required!");
    }
    try {
      await axios.post("http://localhost:5000/api/leaves", {
        ...formData,
        status: "Pending",
      });
      setFormData({
        employeeName: "",
        EmpId: "",
        leave_type: "",
        reason: "",
        start_date: "",
        end_date: "",
      });
      fetchLeaves();
      alert("✅ Leave request submitted successfully!");
    } catch (err) {
      console.error("Error submitting leave:", err);
      alert("❌ Failed to submit leave.");
    }
  };

 return (
  
  <div
>
    <div
      className="card shadow-lg mx-auto mb-5"
      style={{
        maxWidth: "1000px",
        borderRadius: "12px",
        marginTop: "40px",
        
          marginLeft: "340px",
       
        
      }}
    >
      <div
  style={{
    maxHeight: "500px",   // set the max height
    overflowY: "auto",    // enable vertical scroll
    paddingRight: "8px", 
     // avoid scrollbar overlap
  }}
>
      {/* Header */}
      <div className="text-center py-4">
        <h3 className="mb-0 fw-bold"  style={{
        color: "#4338ca",
        fontSize: "28px",
        fontWeight: "bold",
        marginBottom: "30px",
      }}>
           Apply Leave
        </h3>
      </div>

      {/* Body */}
      <div className="card-body p-4">
        <form onSubmit={handleSubmit}>
          {/* Employee ID + Name */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <label
                style={{ fontWeight: "600", fontSize: "14px", color: "#333", padding: "12px 20px"}}
                className="form-label"
              >
                Employee ID
              </label>
              <select
                name="EmpId"
                className="form-control"
                style={{
                  height: "40px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  padding: "0 12px",
                  fontSize: "14px",
                }}
                value={formData.EmpId}
                onChange={handleEmpIdChange}
                required
              >
                <option value="">e.g. EMP123</option>
                {employees.map((emp) => (
                  <option key={emp._id || emp.empId} value={emp.empId}>
                    {emp.empId}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label
                style={{ fontWeight: "600", fontSize: "14px", color: "#333", padding: "12px 20px"}}
                className="form-label"
              >
                Employee Name
              </label>
              <input
                type="text"
                name="employeeName"
                className="form-control"
                placeholder="e.g. John Doe"
                style={{
                  height: "40px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  padding: "0 12px",
                  fontSize: "14px",
                }}
                value={formData.employeeName}
                readOnly
                required
              />
            </div>
          </div>

          {/* Leave Type */}
          <div className="mb-3">
            <label
              style={{ fontWeight: "600", fontSize: "14px", color: "#333" , padding: "12px 20px" }}
              className="form-label"
            >
              Type of Leave
            </label>
            <select
              name="leave_type"
              className="form-control"
              style={{
                height: "40px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                padding: "0 12px",
                fontSize: "14px",
              }}
              value={formData.leave_type}
              onChange={handleChange}
              required
            >
              <option value="">e.g. Sick Leave</option>
              <option value="Sick Leave">Sick Leave</option>
              <option value="Casual Leave">Casual Leave</option>
              <option value="Earned Leave">Earned Leave</option>
              <option value="Maternity Leave">Maternity Leave</option>
              {leaveTypes.map((lt) => (
                <option key={lt._id || lt.LeaveId} value={lt.Type_of_Name}>
                  {lt.Type_of_Name}
                </option>
              ))}
            </select>
          </div>

          {/* Reason */}
          <div className="mb-3">
            <label
              style={{ fontWeight: "600", fontSize: "14px", color: "#333" , padding: "12px 20px" }}
              className="form-label"
            >
              Reason
            </label>
            <input
              type="text"
              name="reason"
              className="form-control"
              placeholder="e.g. Personal Work"
              style={{
                height: "40px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                padding: "0 12px",
                fontSize: "14px",
              }}
              value={formData.reason}
              onChange={handleChange}
              required
            />
          </div>
{/* Dates */}
<div className="row">
  <div className="col-md-6 mb-3">
    <label
      style={{ fontWeight: "600", fontSize: "14px", color: "#333" , padding: "12px 20px"}}
      className="form-label"
    >
      Start Date
    </label>
    <Flatpickr
      className="form-control"
      placeholder="S-Date"
      style={{
        height: "40px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        padding: "0 12px",
        fontSize: "14px",
      }}
      value={formData.start_date}
      options={{ dateFormat: "Y-m-d" }}
      onChange={(date) =>
        setFormData({
          ...formData,
          start_date: date[0]
            ? date[0].toLocaleDateString("en-CA") // ✅ local YYYY-MM-DD
            : "",
        })
      }
      required
    />
  </div>

  <div className="col-md-6 mb-3">
    <label
      style={{ fontWeight: "600", fontSize: "14px", color: "#333" , padding: "12px 20px"}}
      className="form-label"
    >
      End Date
    </label>
    <Flatpickr
      className="form-control"
      placeholder="E-Date"
      style={{
        height: "40px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        padding: "0 12px",
        fontSize: "14px",
      }}
      value={formData.end_date}
      options={{ dateFormat: "Y-m-d" }}
      onChange={(date) =>
        setFormData({
          ...formData,
          end_date: date[0]
            ? date[0].toLocaleDateString("en-CA") // ✅ local YYYY-MM-DD
            : "",
        })
      }
      required
    />
  </div>
</div>


          {/* Buttons */}
          <div className="d-flex flex-column gap-3 mt-4">
            <button
              type="submit"
              className="btn fw-bold text-white"
              style={{
                width: "100%",
                height: "45px",
                background: "#4338ca",
                borderRadius: "8px",
                border: "none",
                fontWeight: "bold",
                textTransform: "uppercase",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              SUBMIT
            </button>

            <button
              type="reset"
              className="btn fw-bold"
              style={{
                width: "100%",
                height: "45px",
                background: "#eee",
                borderRadius: "8px",
                border: "none",
                color: "#333",
                fontWeight: "bold",
                textTransform: "uppercase",
                fontSize: "14px",
                cursor: "pointer",
              }}
              onClick={() =>
                setFormData({
                  employeeName: "",
                  EmpId: "",
                  leave_type: "",
                  reason: "",
                  start_date: "",
                  end_date: "",
                })
              }
            >
              RESET
            </button>
          </div>
          {/* View Leave Records */}
      <div
        className="card shadow-lg mx-auto mt-5"
        style={{ maxWidth: "1000px", borderRadius: "12px" }}
      >
        <div
          className="text-center py-3"
          style={{
            background: "#3b2eb8",
            borderTopLeftRadius: "12px",
            borderTopRightRadius: "12px",
          }}
        >
          <h3 className="mb-0 text-white" h1
      style={{
        fontSize: "24px",
        fontWeight: "bold",
      }}> View Leave Records</h3>
        </div>

        {/* Scrollable Body */}
        <div className="card-body p-3" style={{ maxHeight: "400px", overflowY: "auto" }}>
          {loading ? (
            <p className="text-center">⏳ Loading leave records...</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered text-center align-middle"
              style={{ borderSpacing: "0 10px" }}>
                
                <thead style={{ background: "#f5f7fa", color: "#3b2eb8" }}>
    <tr>
      <th style={{ padding: "12px 20px" }}>ID</th>
      <th style={{ padding: "12px 20px" }}>Employee Name</th>
      <th style={{ padding: "12px 20px" }}>Employee ID</th>
      <th style={{ padding: "12px 20px" }}>Leave Type</th>
      <th style={{ padding: "12px 20px" }}>Reason</th>
      <th style={{ padding: "12px 20px" }}>Start Date</th>
      <th style={{ padding: "12px 20px" }}>End Date</th>
      <th style={{ padding: "12px 20px" }}>Status</th>
    </tr>
  </thead>
                <tbody>
                  {leaveDetails.length > 0 ? (
                    leaveDetails.map((lv, index) => (
                      <tr key={lv._id || index}>
                        <td>{index + 1}</td>
                        <td>{lv.employeeName}</td>
                        <td>{lv.EmpId}</td>
                        <td>{lv.leave_type}</td>
                        <td>{lv.reason}</td>
                        <td>{lv.start_date?.split("T")[0]}</td>
                        <td>{lv.end_date?.split("T")[0]}</td>
                        <td>
                          {lv.status === "Pending" && (
                            <span className="badge bg-warning text-dark">⏳ Pending</span>
                          )}
                          {lv.status === "Accept" && (
                            <span className="badge bg-success">✔ Accepted</span>
                          )}
                          {lv.status === "Denied" && (
                            <span className="badge bg-danger">❌ Denied</span>
                          )}
                          {!lv.status && (
                            <span className="badge bg-secondary">N/A</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center text-muted">
                        No leave records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
        </div>
        </form>
        </div>
      </div>
    </div>
  </div>
);

  

};

export default AddLeave;