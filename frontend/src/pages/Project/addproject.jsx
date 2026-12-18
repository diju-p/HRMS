import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const AddProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    pid: "",
    pname: "",
    pmgr: "",
    plocation: "",
  });

  useEffect(() => {
    if (isEditing) {
      const fetchProject = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/api/projects/${id}`);
          setFormData({
            pid: res.data.pid,
            pname: res.data.pname,
            pmgr: res.data.pmgr,
            plocation: res.data.plocation,
          });
        } catch (err) {
          console.error("Error fetching project:", err);
          alert("Error loading project data.");
        }
      };
      fetchProject();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.pid || isNaN(formData.pid) || formData.pid.length < 3) {
      alert("Please enter a valid Project ID with at least 3 digits.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (isEditing) {
        const res = await axios.put(`http://localhost:5000/api/projects/${id}`, formData);
        alert(res.data.message || "Project updated successfully!");
        navigate("/admin-dashboard/viewproject");
      } else {
        const res = await axios.post("http://localhost:5000/api/projects", formData);
        alert(res.data.message || "Project added successfully!");
        setFormData({ pid: "", pname: "", pmgr: "", plocation: "" });
      }
    } catch (err) {
      console.error("Error saving project:", err);
      alert("Error saving project. Please try again.");
    }
  };

  return (
     <div className="p-2"
      style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fa",
    fontFamily: "Montserrat, sans-serif",
    marginLeft: "230px",
    marginTop: "20px",
  }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          padding: "30px",
          background: "#fff",
          borderRadius: "10px",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
          textAlign: "center",
          
        }}
      >
        <h1
          style={{
            color: "#4338ca",
            fontSize: "28px",
            fontWeight: "bold",
            marginBottom: "20px",
          }}
        >
          {isEditing ? "Edit Project" : "HRMS Projects"}
        </h1>
        <form onSubmit={handleSubmit}>
          {/* Project ID */}
          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label style={{ fontWeight: "600", fontSize: "14px", color: "#333" }}>
              Project ID
            </label>
            <input
              type="text"
              name="pid"
              value={formData.pid}
              onChange={handleChange}
              placeholder="e.g. 123"
              required
              disabled={isEditing}
              style={{
                width: "100%",
                height: "40px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                padding: "0 12px",
                marginTop: "6px",
                fontSize: "14px",
                backgroundColor: isEditing ? "#f5f5f5" : "#fff",
              }}
            />
          </div>

          {/* Project Name */}
          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label style={{ fontWeight: "600", fontSize: "14px", color: "#333" }}>
              Project Name
            </label>
            <input
              type="text"
              name="pname"
              value={formData.pname}
              onChange={handleChange}
              placeholder="e.g. Website"
              required
              style={{
                width: "100%",
                height: "40px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                padding: "0 12px",
                marginTop: "6px",
                fontSize: "14px",
              }}
            />
          </div>

          {/* Project Manager */}
          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label style={{ fontWeight: "600", fontSize: "14px", color: "#333" }}>
              Project Manager
            </label>
            <input
              type="text"
              name="pmgr"
              value={formData.pmgr}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              required
              style={{
                width: "100%",
                height: "40px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                padding: "0 12px",
                marginTop: "6px",
                fontSize: "14px",
              }}
            />
          </div>

          {/* Project Location */}
          <div style={{ marginBottom: "20px", textAlign: "left" }}>
            <label style={{ fontWeight: "600", fontSize: "14px", color: "#333" }}>
              Project Location
            </label>
            <input
              type="text"
              name="plocation"
              value={formData.plocation}
              onChange={handleChange}
              placeholder="e.g. Bangalore"
              required
              style={{
                width: "100%",
                height: "40px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                padding: "0 12px",
                marginTop: "6px",
                fontSize: "14px",
              }}
            />
          </div>

          {/* Buttons */}
          <button
            type="submit"
            style={{
              width: "100%",
              height: "45px",
              background: "#4338ca",
              borderRadius: "8px",
              border: "none",
              color: "#fff",
              fontWeight: "bold",
              textTransform: "uppercase",
              fontSize: "15px",
              cursor: "pointer",
              marginBottom: "12px",
            }}
          >
            Submit
          </button>
          <button
            type="reset"
            onClick={() =>
              setFormData({ pid: "", pname: "", pmgr: "", plocation: "" })
            }
            style={{
              width: "100%",
              height: "45px",
              background: "#eee",
              borderRadius: "8px",
              border: "none",
              color: "#333",
              fontWeight: "bold",
              textTransform: "uppercase",
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            Reset
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProject;