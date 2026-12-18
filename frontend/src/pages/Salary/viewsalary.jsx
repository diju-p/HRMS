// ViewSalary.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ViewSalary = () => {
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchSalaries = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/salaries");
      setSalaries(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching salaries:", error);
      setError("Failed to fetch salary records.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalaries();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this salary record?")) {
      try {
        await axios.delete(`http://localhost:5000/api/salaries/${id}`);
        fetchSalaries();
      } catch (error) {
        console.error("Error deleting salary record:", error);
      }
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>HRMS Salary Details</h1>

      {loading ? (
        <p style={styles.loading}>Loading salaries...</p>
      ) : error ? (
        <p style={styles.error}>{error}</p>
      ) : salaries.length === 0 ? (
        <p style={styles.noData}>No salary records found.</p>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Employee ID</th>
                <th style={styles.th}>Employee Name</th>
                <th style={styles.th}>Net Pay</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {salaries.map((salary) => (
                <tr key={salary._id}>
                  <td style={styles.td}>{salary.employeeId}</td>
                  <td style={styles.td}>{salary.employeeName}</td>
                  <td style={styles.td}>₹{salary.netPay}</td>
                  <td style={styles.td}>
                    <button
                      style={styles.btnView}
                      onClick={() =>
                        navigate(`/admin-dashboard/viewsalary/${salary._id}`)
                      }
                    >
                      View
                    </button>
                    <button
                      style={styles.btnEdit}
                      onClick={() =>
                        navigate(`/admin-dashboard/addsalary/${salary._id}`)
                      }
                    >
                      Edit
                    </button>
                    <button
                      style={styles.btnDelete}
                      onClick={() => handleDelete(salary._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Styles
const styles = {
  page: {
    fontFamily: "Segoe UI, sans-serif",
    background: "#f9fafb",
    padding: "30px",
    marginLeft: "16%",
  },
  heading: {
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    color: "#1a237e",
    marginBottom: "25px",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "90%",
    margin: "0 auto",
    borderCollapse: "collapse",
    background: "#fff",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  },
  th: {
    background: "#3949ab",
    color: "white",
    textAlign: "center",
    padding: "12px",
    fontSize: "14px",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #ddd",
    textAlign: "center",
    fontSize: "14px",
  },
  btnView: {
    padding: "6px 12px",
    marginRight: "6px",
    border: "none",
    borderRadius: "5px",
    background: "#2196f3",
    color: "white",
    cursor: "pointer",
    fontSize: "13px",
    transition: "0.3s",
  },
  btnEdit: {
    padding: "6px 12px",
    marginRight: "6px",
    border: "none",
    borderRadius: "5px",
    background: "#4caf50",
    color: "white",
    cursor: "pointer",
    fontSize: "13px",
    transition: "0.3s",
  },
  btnDelete: {
    padding: "6px 12px",
    border: "none",
    borderRadius: "5px",
    background: "#e53935",
    color: "white",
    cursor: "pointer",
    fontSize: "13px",
    transition: "0.3s",
  },
  loading: {
    textAlign: "center",
    fontSize: "16px",
    marginTop: "20px",
  },
  error: {
    textAlign: "center",
    color: "red",
    fontWeight: "bold",
    marginTop: "20px",
  },
  noData: {
    textAlign: "center",
    fontSize: "16px",
    marginTop: "20px",
    color: "#555",
  },
};

export default ViewSalary;
