import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ViewProject = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/projects");
      setProjects(res.data);
      setError("");
    } catch (error) {
      console.error("Error fetching projects:", error);
      setError("Failed to load projects.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await axios.delete(`http://localhost:5000/api/projects/${id}`);
        fetchProjects();
      } catch (error) {
        console.error("Error deleting project:", error);
      }
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>HRMS Project List</h1>

      {loading ? (
        <p style={styles.loading}>Loading projects...</p>
      ) : error ? (
        <p style={styles.error}>{error}</p>
      ) : projects.length === 0 ? (
        <p style={styles.noData}>No projects found.</p>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Project ID</th>
                <th style={styles.th}>Project Name</th>
                <th style={styles.th}>Project Manager</th>
                <th style={styles.th}>Location</th>
                <th style={styles.th}>Created At</th>
                <th style={styles.th}>Updated At</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project._id}>
                  <td style={styles.td}>{project.pid || "—"}</td>
                  <td style={styles.td}>{project.pname || "—"}</td>
                  <td style={styles.td}>{project.pmgr || "—"}</td>
                  <td style={styles.td}>{project.plocation || "—"}</td>
                  <td style={styles.td}>
                    {project.createdAt
                      ? new Date(project.createdAt).toLocaleString()
                      : "—"}
                  </td>
                  <td style={styles.td}>
                    {project.updatedAt
                      ? new Date(project.updatedAt).toLocaleString()
                      : "—"}
                  </td>
                  <td style={styles.td}>
                    <button
                      style={styles.btnEdit}
                      onClick={() =>
                        navigate(`/admin-dashboard/editproject/${project._id}`)
                      }
                    >
                      Edit
                    </button>
                    <button
                      style={styles.btnDelete}
                      onClick={() => handleDelete(project._id)}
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

// ✅ Styles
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

export default ViewProject;
