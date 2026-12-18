// EmployeeView.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const EmployeeView = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [modalImg, setModalImg] = useState(null);
  const [modalAlt, setModalAlt] = useState('');

  const limit = 10;

  const fetchEmployees = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/employees', {
        params: { search, page, limit },
      });
      setEmployees(res.data.employees);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [search, page]);

  const handleDelete = async (empId) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await axios.delete(`http://localhost:5000/api/employees/${empId}`);
        fetchEmployees();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const openModal = (src, alt) => {
    setModalImg(src);
    setModalAlt(alt);
  };

  const closeModal = () => {
    setModalImg(null);
    setModalAlt('');
  };

  return (
   <div style={{ maxWidth: 1100, margin: 'auto', padding: 20, marginLeft: '20%' }}>
      <h2 style={{ color: '#4338ca', textAlign: 'center',  fontWeight: "bold" ,  fontSize: "32px" }}>Employee View</h2>

     <form
        onSubmit={(e) => {
          e.preventDefault();
          setPage(1);
          fetchEmployees();
        }}
        style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}
      >
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: 8, width: 300, marginRight: 10 }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>
          🔍 
        </button>
        </form>

      <div style={{ overflowY: 'auto', maxHeight: 600, background: '#fff', border: '1px solid #ddd', borderRadius: 4 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#483D8B', color: 'white' }}>
            <tr>
              <th style={{ padding: 10 }}>Profile Photo</th>
              <th style={{ padding: 10 }}>Name</th>
              <th style={{ padding: 10, textAlign: 'center' }}>Employee Id</th>
              <th style={{ padding: 10, textAlign: 'center' }}>Full Detail</th>
              <th style={{ padding: 10, textAlign: 'center' }}>Delete</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => {
              const fullName = [emp.firstName, emp.middleName, emp.lastName]
                .filter(Boolean)
                .map((n) => n.charAt(0).toUpperCase() + n.slice(1))
                .join(' ');

              const profileSrc = emp.profileImage
                ? `http://localhost:5000/uploads/profileImages/${emp.profileImage}`
                : 'https://via.placeholder.com/80x80?text=No+Image';

              return (
                <tr key={emp._id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: 10, width: 140 }}>
                    <img
                      src={profileSrc}
                      alt={fullName}
                      style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', cursor: 'pointer' }}
                      onClick={() => openModal(profileSrc, fullName)}
                    />
                  </td>
                  <td style={{ padding: 10 }}>{fullName}</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>{emp.empId}</td>
                  <td style={{ padding: 10, textAlign: 'center' }}>
                   <Link 
  to={`/admin-dashboard/detailview/${emp._id}`} 
  style={{ color: '#17a2b8', textDecoration: 'none' }}
>
  View
</Link>


                  </td>
                  <td style={{ padding: 10, textAlign: 'center' }}>
                    <button onClick={() => handleDelete(emp._id)} style={{ color: 'red', cursor: 'pointer' }}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 20, textAlign: 'center' }}>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            onClick={() => setPage(i + 1)}
            style={{
              margin: '0 5px',
              padding: '5px 10px',
              backgroundColor: page === i + 1 ? '#483D8B' : '#eee',
              color: page === i + 1 ? 'white' : 'black',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer',
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Modal */}
      {modalImg && (
        <div
          onClick={closeModal}
          style={{
            position: 'fixed',
            zIndex: 1000,
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            overflow: 'auto',
            backgroundColor: 'rgba(0,0,0,0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <img src={modalImg} alt={modalAlt} style={{ maxWidth: '90%', maxHeight: '80%' }} />
          <div style={{ color: 'white', marginTop: 10, textAlign: 'center' }}>{modalAlt}</div>
        </div>
      )}
    </div>
  );
};

export default EmployeeView;
