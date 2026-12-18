import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EmployeeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/employees/${id}`);
        setEmployee(res.data);
      } catch (err) {
        setError("Failed to fetch employee details");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id]);

  if (loading)
    return <div style={{ textAlign: "center", marginTop: 50 }}>Loading...</div>;
  if (error)
    return (
      <div style={{ textAlign: "center", marginTop: 50, color: "red" }}>
        {error}
      </div>
    );
  if (!employee)
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        Employee not found
      </div>
    );

  const fullName = [employee.firstName, employee.middleName, employee.lastName]
    .filter(Boolean)
    .map((n) => n.charAt(0).toUpperCase() + n.slice(1))
    .join(" ");

  const profileSrc = employee.profileImage
    ? `http://localhost:5000/uploads/profileImages/${employee.profileImage}`
    : "https://via.placeholder.com/150x150?text=No+Image";

  // Small helper to handle empty fields
  const safe = (val) => (val ? val : "N/A");

  return (
    <div style={{ maxWidth: 900, margin: "auto", padding: 20, marginLeft: "20%" }}>
      <h2 style={{ color: "DodgerBlue", textAlign: "center" }}>
        Employee Details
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
        <img
          src={profileSrc}
          alt={fullName}
          style={{
            width: 150,
            height: 150,
            borderRadius: "50%",
            objectFit: "cover",
            marginRight: 20,
          }}
        />
        <div>
          <h3>{fullName}</h3>
          <p>
            <strong>Employee ID:</strong> {safe(employee.empId)}
          </p>
          <p>
            <strong>Status:</strong> {safe(employee.status)}
          </p>
          <p>
            <strong>Role:</strong> {safe(employee.role)}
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
          <h4>Personal Information</h4>
          <p><strong>First Name:</strong> {safe(employee.firstName)}</p>
          <p><strong>Middle Name:</strong> {safe(employee.middleName)}</p>
          <p><strong>Last Name:</strong> {safe(employee.lastName)}</p>
          <p><strong>Gender:</strong> {safe(employee.gender)}</p>
          <p><strong>Birth Date:</strong> {employee.birthDate ? new Date(employee.birthDate).toLocaleDateString() : "N/A"}</p>
          <p><strong>Marital Status:</strong> {safe(employee.maritalStatus)}</p>
          <p><strong>Mobile Number:</strong> {safe(employee.mobileNumber)}</p>
          <p><strong>Email:</strong> {safe(employee.email)}</p>
          <p><strong>Aadhar Number:</strong> {safe(employee.aadharNumber)}</p>
          <p><strong>PAN Card:</strong> {safe(employee.pancard)}</p>
        </div>

        <div style={cardStyle}>
          <h4>Address Information</h4>
          <p><strong>Local Address:</strong> {safe(employee.localAddress)}</p>
          <p><strong>Permanent Address:</strong> {safe(employee.permanentAddress)}</p>
          <p><strong>State:</strong> {safe(employee.state)}</p>
          <p><strong>City:</strong> {safe(employee.city)}</p>
        </div>

        <div style={cardStyle}>
          <h4>Employment Information</h4>
          <p><strong>Join Date:</strong> {employee.joinDate ? new Date(employee.joinDate).toLocaleDateString() : "N/A"}</p>
          <p><strong>Department:</strong> {safe(employee.department)}</p>
          <p><strong>Position:</strong> {safe(employee.position)}</p>
        </div>

        <div style={cardStyle}>
          <h4>Bank Information</h4>
          <p><strong>Bank Name:</strong> {safe(employee.bankName)}</p>
          <p><strong>Account Holder:</strong> {safe(employee.accountHolder)}</p>
          <p><strong>Account Number:</strong> {safe(employee.accountNumber)}</p>
          <p><strong>IFSC Code:</strong> {safe(employee.ifscCode)}</p>
          <p><strong>Branch Name:</strong> {safe(employee.branchName)}</p>
        </div>
      </div>

      {/* Actions */}
      <div style={{ marginTop: 30, display: "flex", gap: 15 }}>
        <button
          onClick={() => window.history.back()}
          style={btnStyle}
        >
          ← Back to Employee List
        </button>
        <button
          onClick={() => navigate(`/admin-dashboard/employeeedit/${employee._id}`)}
          style={{ ...btnStyle, backgroundColor: "#17a2b8" }}
        >
          ✎ Edit Employee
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

export default EmployeeDetail;
