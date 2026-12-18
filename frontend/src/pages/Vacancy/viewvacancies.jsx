import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ViewVacancies = () => {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchVacancies = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/vacancies");
      setVacancies(res.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch vacancies.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVacancies();
  }, []);

  const handleDelete = async (vid) => {
    if (window.confirm("Are you sure you want to delete this vacancy?")) {
      try {
        await axios.delete(`http://localhost:5000/api/vacancies/${vid}`);
        fetchVacancies();
      } catch (err) {
        alert("Failed to delete vacancy.");
      }
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>HRMS Vacancy Details</h1>

      {loading ? (
        <p style={styles.loading}>Loading vacancies...</p>
      ) : error ? (
        <p style={styles.error}>{error}</p>
      ) : vacancies.length === 0 ? (
        <p style={styles.noData}>No vacancies found.</p>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Vacancy Id</th>
                <th style={styles.th}>Vacancy Name</th>
                <th style={styles.th}>Issue Date</th>
                <th style={styles.th}>Expiry Date</th>
                <th style={styles.th}>For Post</th>
                <th style={styles.th}>Degree Required</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {vacancies.map((row) => (
                <tr key={row.vid}>
                  <td style={styles.td}>{row.vid}</td>
                  <td style={styles.td}>{row.vname}</td>
                  <td style={styles.td}>{row.vidate ? row.vidate.split('T')[0] : ''}</td>
                  <td style={styles.td}>{row.vedate ? row.vedate.split('T')[0] : ''}</td>
                  <td style={styles.td}>{row.vpreq}</td>
                  <td style={styles.td}>{row.vdreq}</td>
                  <td style={styles.td}>
                    <button
                      style={styles.btnEdit}
                      onClick={() => navigate(`/admin-dashboard/editvacancy/${row.vid}`)}
                    >
                      Edit
                    </button>
                    <button
                      style={styles.btnDelete}
                      onClick={() => handleDelete(row.vid)}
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

export default ViewVacancies;
