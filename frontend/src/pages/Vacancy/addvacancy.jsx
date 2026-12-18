import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const AddVacancy = () => {
  const { vid } = useParams();
  const isEditing = !!vid;

  const [formData, setFormData] = useState({
    vid: "",
    vname: "",
    vidate: "",
    vedate: "",
    vpreq: "",
    vdreq: "",
  });

  useEffect(() => {
    if (isEditing) {
      const fetchVacancy = async () => {
        try {
          const response = await axios.get(`http://localhost:5000/api/vacancies/${vid}`);
          setFormData(response.data);
        } catch (error) {
          console.error("Error fetching vacancy:", error);
          alert("Error loading vacancy data. Please try again.");
        }
      };
      fetchVacancy();
    }
  }, [vid, isEditing]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res;
      if (isEditing) {
        res = await axios.put(`http://localhost:5000/api/vacancies/${vid}`, formData);
        alert(res.data.message || "Vacancy updated successfully!");
      } else {
        res = await axios.post("http://localhost:5000/api/vacancies", formData);
        alert(res.data.message || "Vacancy added successfully!");
        setFormData({
          vid: "",
          vname: "",
          vidate: "",
          vedate: "",
          vpreq: "",
          vdreq: "",
        });
      }
    } catch (err) {
      console.error("Error submitting vacancy:", err);
      alert("Error submitting vacancy. Please try again.");
    }
  };

  const handleReset = () => {
    setFormData({
      vid: "",
      vname: "",
      vidate: "",
      vedate: "",
      vpreq: "",
      vdreq: "",
    });
  };

  return (
    <div>
  <div
    style={{
      width: "100%",
      maxWidth: "700px",
      height: "600px", // ✅ fixed height for internal scroll
      padding: "30px",
      background: "#fff",
      borderRadius: "10px",
      boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
      textAlign: "center",
      fontFamily: "Montserrat, sans-serif",
      overflowY: "auto", // ✅ only inner content scrolls
      marginLeft: "35%",
    }}
  >
    <h1
      style={{
        color: "#4338ca",
        fontSize: "28px",
        fontWeight: "bold",
        marginBottom: "30px",
      }}
    >
      HRMS Vacancy
    </h1>

    <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
      {/* Vacancy ID */}
      <label style={{ fontWeight: "600", fontSize: "14px", color: "#333" }}>
        Vacancy ID
      </label>
      <input
        type="text"
        name="vid"
        value={formData.vid}
        onChange={handleChange}
        placeholder="e.g. 123"
        required
        style={{
          width: "100%",
          height: "40px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          padding: "0 12px",
          fontSize: "14px",
          marginBottom: "15px",
        }}
      />

      {/* Vacancy Name */}
      <label style={{ fontWeight: "600", fontSize: "14px", color: "#333" }}>
        Vacancy Name
      </label>
      <input
        type="text"
        name="vname"
        value={formData.vname}
        onChange={handleChange}
        placeholder="e.g. Developer"
        required
        style={{
          width: "100%",
          height: "40px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          padding: "0 12px",
          fontSize: "14px",
          marginBottom: "15px",
        }}
      />

      {/* Issue Date */}
      <label style={{ fontWeight: "600", fontSize: "14px", color: "#333" }}>
        Issue Date
      </label>
      <input
        type="date"
        name="vidate"
        value={formData.vidate}
        onChange={handleChange}
        required
        style={{
          width: "100%",
          height: "40px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          padding: "0 12px",
          fontSize: "14px",
          marginBottom: "15px",
        }}
      />

      {/* Expire Date */}
      <label style={{ fontWeight: "600", fontSize: "14px", color: "#333" }}>
        Expire Date
      </label>
      <input
        type="date"
        name="vedate"
        value={formData.vedate}
        onChange={handleChange}
        required
        style={{
          width: "100%",
          height: "40px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          padding: "0 12px",
          fontSize: "14px",
          marginBottom: "15px",
        }}
      />

      {/* Post Required */}
      <label style={{ fontWeight: "600", fontSize: "14px", color: "#333" }}>
        Post Required
      </label>
      <input
        type="text"
        name="vpreq"
        value={formData.vpreq}
        onChange={handleChange}
        placeholder="e.g. Senior Developer"
        required
        style={{
          width: "100%",
          height: "40px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          padding: "0 12px",
          fontSize: "14px",
          marginBottom: "15px",
        }}
      />

      {/* Degree Required */}
      <label style={{ fontWeight: "600", fontSize: "14px", color: "#333" }}>
        Degree Required
      </label>
      <input
        type="text"
        name="vdreq"
        value={formData.vdreq}
        onChange={handleChange}
        placeholder="e.g. B.E"
        required
        style={{
          width: "100%",
          height: "40px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          padding: "0 12px",
          fontSize: "14px",
          marginBottom: "25px",
        }}
      />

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
          fontSize: "14px",
          cursor: "pointer",
          marginBottom: "15px",
        }}
      >
        Submit
      </button>

      <button
        type="reset"
        onClick={handleReset}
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
      >
        Reset
      </button>
    </form>
  </div>
</div>

  );
};

export default AddVacancy;
