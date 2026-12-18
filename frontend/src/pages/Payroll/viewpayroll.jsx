// ViewPayroll.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const ViewPayroll = () => {
  const [payrolls, setPayrolls] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const limit = 10;

  const fetchPayrolls = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/payrolls", {
        params: { search, page, limit },
      });
      setPayrolls(res.data.payrolls);
      setTotalPages(res.data.totalPages);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch payroll records.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayrolls();
  }, [search, page]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this payroll record?")) {
      try {
        await axios.delete(`http://localhost:5000/api/payrolls/${id}`);
        fetchPayrolls();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>HRMS Payroll Details</h1>

      {/* Search Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setPage(1);
          fetchPayrolls();
        }}
        style={styles.searchForm}
      >
        <input
          type="text"
          placeholder="Search "
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />
        <button type="submit" style={styles.searchBtn}>
          🔍
        </button>
      </form>

      {/* Data State Handling */}
      {loading ? (
        <p style={styles.loading}>Loading payrolls...</p>
      ) : error ? (
        <p style={styles.error}>{error}</p>
      ) : payrolls.length === 0 ? (
        <p style={styles.noData}>No payroll records found.</p>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Employee Name</th>
                <th style={styles.th}>Employee ID</th>
                <th style={styles.th}>Department</th>
                <th style={styles.th}>Net Pay</th>
                <th style={styles.th}>Pay Period</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {payrolls.map((payroll) => {
                const fullName =
                  payroll.employeeName ||
                  (payroll.employee
                    ? `${payroll.employee.firstName} ${payroll.employee.lastName}`
                    : "N/A");
                const netPay =
                  payroll.netPay ||
                  (payroll.salary ? payroll.salary.netPay : "N/A");

                return (
                  <tr key={payroll._id}>
                    <td style={styles.td}>{fullName}</td>
                    <td style={styles.td}>{payroll.employeeId}</td>
                    <td style={styles.td}>{payroll.department}</td>
                    <td style={styles.td}>₹{netPay}</td>
                    <td style={styles.td}>{payroll.payPeriod}</td>
                    <td style={styles.td}>
                      <Link
                        to={`/admin-dashboard/payrolldetail/${payroll._id}`}
                        style={styles.btnView}
                      >
                        View
                      </Link>
                      <button
                        onClick={() =>
                          navigate(`/admin-dashboard/addpayroll/${payroll._id}`)
                        }
                        style={styles.btnEdit}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(payroll._id)}
                        style={styles.btnDelete}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={styles.pagination}>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i + 1}
              onClick={() => setPage(i + 1)}
              style={{
                ...styles.pageBtn,
                backgroundColor: page === i + 1 ? "#3949ab" : "#eee",
                color: page === i + 1 ? "white" : "black",
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Styles (matching ViewVacancies style)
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
  searchForm: {
    display: "flex",
    justifyContent: "flex-end",
    margin: "0 auto 20px",
    width: "90%",
  },
  searchInput: {
    padding: "8px",
    width: "250px",
    marginRight: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  searchBtn: {
    padding: "8px 16px",
    border: "none",
    borderRadius: "5px",
    background: "#3949ab",
    color: "white",
    cursor: "pointer",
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
    borderRadius: "5px",
    background: "#17a2b8",
    color: "white",
    textDecoration: "none",
    fontSize: "13px",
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
  },
  btnDelete: {
    padding: "6px 12px",
    border: "none",
    borderRadius: "5px",
    background: "#e53935",
    color: "white",
    cursor: "pointer",
    fontSize: "13px",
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
  pagination: {
    marginTop: "20px",
    textAlign: "center",
  },
  pageBtn: {
    margin: "0 5px",
    padding: "5px 10px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default ViewPayroll;
