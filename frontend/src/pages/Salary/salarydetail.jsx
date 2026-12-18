import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const SalaryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [salary, setSalary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSalary = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/salaries/${id}`);
        setSalary(res.data);
      } catch (err) {
        setError("Failed to fetch salary details");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSalary();
  }, [id]);

  if (loading)
    return <div style={{ textAlign: "center", marginTop: 50 }}>Loading...</div>;
  if (error)
    return (
      <div style={{ textAlign: "center", marginTop: 50, color: "red" }}>
        {error}
      </div>
    );
  if (!salary)
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        Salary record not found
      </div>
    );

  // Small helper to handle empty fields
  const safe = (val) => (val ? val : "N/A");

  return (
    <div style={{ maxWidth: 900, margin: "auto", padding: 20, marginLeft: "20%" }}>
      <h2 style={{ color: "DodgerBlue", textAlign: "center" }}>
        Salary Details
      </h2>

      {/* Top Profile Section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 20,
          padding: 20,
          border: "1px solid #ddd",
          borderRadius: 8,
          background: "#fafafa",
        }}
      >
        <div>
          <h3>{safe(salary.employeeName)}</h3>
          <p>
            <strong>Employee ID:</strong> {safe(salary.employeeId)}
          </p>
          <p>
            <strong>Employee Type:</strong> {safe(salary.employeeType)}
          </p>
          <p>
            <strong>Net Pay:</strong> ₹{safe(salary.netPay)}
          </p>
        </div>
      </div>

      {/* Details Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        <div style={cardStyle}>
          <h4>Earnings</h4>
          <p><strong>Basic Salary:</strong> ₹{safe(salary.basicSalary)}</p>
          <p><strong>House Rent Allowance:</strong> ₹{safe(salary.houseRentAllowance)}</p>
          <p><strong>Conveyance Allowance:</strong> ₹{safe(salary.conveyanceAllowance)}</p>
          <p><strong>Medical:</strong> ₹{safe(salary.medical)}</p>
          <p><strong>Leave Travel:</strong> ₹{safe(salary.leaveTravel)}</p>
          <p><strong>Performance Pay:</strong> ₹{safe(salary.performancePay)}</p>
          <p><strong>Other Allowance:</strong> ₹{safe(salary.otherAllowance)}</p>
        </div>

        <div style={cardStyle}>
          <h4>Deductions</h4>
          <p><strong>Professional Tax:</strong> ₹{safe(salary.professionalTax)}</p>
          <p><strong>Provident Fund:</strong> ₹{safe(salary.providentFund)}</p>
          <p><strong>Insurance:</strong> ₹{safe(salary.insurance)}</p>
          <p><strong>Other Deduction:</strong> ₹{safe(salary.otherDeduction)}</p>
        </div>
      </div>

      {/* Actions */}
      <div style={{ marginTop: 30, display: "flex", gap: 15 }}>
        <button
          onClick={() => window.history.back()}
          style={btnStyle}
        >
          ← Back to Salary List
        </button>
        <button
          onClick={() => navigate(`/admin-dashboard/addsalary/${salary._id}`)}
          style={{ ...btnStyle, backgroundColor: "#17a2b8" }}
        >
          ✎ Edit Salary
        </button>
      </div>
    </div>
  );
};

// Reusable styles
const cardStyle = {
  padding: 20,
  border: "1px solid #ddd",
  borderRadius: 8,
  background: "#fff",
};

const btnStyle = {
  padding: "10px 20px",
  backgroundColor: "#483D8B",
  color: "white",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
};

export default SalaryDetail;
