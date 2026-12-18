import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const AddSalary = () => {
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    employeeType: '',
    employeeId: '',
    employeeName: '',
    basicSalary: '',
    leaveTravel: '',
    performancePay: '',
    medical: '',
    houseRentAllowance: '',
    conveyanceAllowance: '',
    otherAllowance: '',
    professionalTax: '',
    providentFund: '',
    insurance: '',
    otherDeduction: '',
    netPay: '',
  });

  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Fetch employees by type
  const fetchEmployeesByType = async (type) => {
    try {
      const response = await fetch(`http://localhost:5000/api/employees/type/${type}`);
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  // Fetch employee by empId
  const fetchEmployeeById = async (empId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/employees/empId/${empId}`);
      const data = await response.json();
      setSelectedEmployee(data);
      const fullName = `${data.firstName} ${data.middleName || ''} ${data.lastName}`.trim();
      setFormData(prev => ({ ...prev, employeeName: fullName }));
    } catch (error) {
      console.error('Error fetching employee:', error);
    }
  };

  // Effect to fetch employees when employeeType changes
  useEffect(() => {
    if (formData.employeeType) {
      fetchEmployeesByType(formData.employeeType);
      setFormData(prev => ({ ...prev, employeeId: '', employeeName: '' }));
      setSelectedEmployee(null);
    }
  }, [formData.employeeType]);

  // Effect to fetch employee details when employeeId changes
  useEffect(() => {
    if (formData.employeeId) {
      fetchEmployeeById(formData.employeeId);
    } else {
      setFormData(prev => ({ ...prev, employeeName: '' }));
      setSelectedEmployee(null);
    }
  }, [formData.employeeId]);

  // Effect to fetch salary data when editing
  useEffect(() => {
    if (isEditing) {
      const fetchSalary = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/api/salaries/${id}`);
          setFormData({
            employeeType: res.data.employeeType,
            employeeId: res.data.employeeId,
            employeeName: res.data.employeeName,
            basicSalary: res.data.basicSalary,
            leaveTravel: res.data.leaveTravel,
            performancePay: res.data.performancePay,
            medical: res.data.medical,
            houseRentAllowance: res.data.houseRentAllowance,
            conveyanceAllowance: res.data.conveyanceAllowance,
            otherAllowance: res.data.otherAllowance,
            professionalTax: res.data.professionalTax,
            providentFund: res.data.providentFund,
            insurance: res.data.insurance,
            otherDeduction: res.data.otherDeduction,
            netPay: res.data.netPay,
          });
        } catch (err) {
          console.error("Error fetching salary:", err);
          alert("Error loading salary data.");
        }
      };
      fetchSalary();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const calculateNetPay = () => {
    const {
      basicSalary,
      leaveTravel,
      performancePay,
      medical,
      houseRentAllowance,
      conveyanceAllowance,
      otherAllowance,
      professionalTax,
      providentFund,
      insurance,
      otherDeduction,
    } = formData;

    const allowancesTotal =
      Number(leaveTravel) +
      Number(performancePay) +
      Number(medical) +
      Number(houseRentAllowance) +
      Number(conveyanceAllowance) +
      Number(otherAllowance);

    const deductionsTotal =
      Number(professionalTax) +
      Number(providentFund) +
      Number(insurance) +
      Number(otherDeduction);

    const netPay = Number(basicSalary) + allowancesTotal - deductionsTotal;
    return netPay.toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const netPay = calculateNetPay();
    const dataToSubmit = { ...formData, netPay };
    setFormData(prev => ({ ...prev, netPay }));

    try {
      let response;
      if (isEditing) {
        // Update existing salary
        response = await fetch(`http://localhost:5000/api/salaries/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dataToSubmit),
        });
      } else {
        // Create new salary
        response = await fetch('http://localhost:5000/api/salaries', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dataToSubmit),
        });
      }

      if (response.ok) {
        alert(isEditing ? 'Salary data updated successfully.' : 'Salary data submitted successfully.');
        // Optionally reset form or handle success
      } else {
        const errorData = await response.json();
        alert('Failed to submit salary data: ' + (errorData.message || 'Unknown error'));
      }
    } catch (error) {
      alert('Error submitting salary data: ' + error.message);
    }
  };

  return (
    <div className="max-w-8xl mx-auto p-6 bg-white shadow rounded-lg overflow-auto max-h-[80vh] ml-[16%]">
      <h2 className="text-2xl font-bold mb-4">Add Salary</h2>
      <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={handleSubmit}>
        {/* Employee Details Section */}
        <h3 className="col-span-full font-bold text-xl mt-6 mb-4">Employee Details</h3>

        {/* Employee Type */}
        <div>
          <label className="block font-semibold">Employee Type*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">ET</span>
            </span>
            <select
              name="employeeType"
              value={formData.employeeType}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              required
            >
              <option value="">Select Employee Type</option>
              <option value="Permanent">Permanent</option>
              <option value="Contract">Contract</option>
            </select>
          </div>
        </div>

        {/* Employee ID */}
        <div>
          <label className="block font-semibold">Employee ID*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">ID</span>
            </span>
            <select
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              required
              disabled={!formData.employeeType}
            >
              <option value="">Select Employee ID</option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp.empId}>
                  {emp.empId}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Employee Name */}
        <div>
          <label className="block font-semibold">Employee Name*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">Name</span>
            </span>
            <input
              type="text"
              name="employeeName"
              value={formData.employeeName}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Employee Name"
              required
            />
          </div>
        </div>

        {/* Salary Section */}
        <h3 className="col-span-full font-bold text-xl mt-6 mb-4">Salary</h3>

        {/* Basic Salary */}
        <div>
          <label className="block font-semibold">Basic Salary*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="basicSalary"
              value={formData.basicSalary}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="Basic Salary"
              required
            />
          </div>
        </div>

        {/* Allowances Section */}
        <h3 className="col-span-full font-bold text-xl mt-6 mb-4">Allowances</h3>

        {/* Leave Travel Allowance */}
        <div>
          <label className="block font-semibold">Leave Travel Allowance</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="leaveTravel"
              value={formData.leaveTravel}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="Leave Travel Allowance"
            />
          </div>
        </div>

        {/* Performance Pay */}
        <div>
          <label className="block font-semibold">Performance Pay</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="performancePay"
              value={formData.performancePay}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="Performance Pay"
            />
          </div>
        </div>

        {/* Medical Allowance */}
        <div>
          <label className="block font-semibold">Medical Allowance</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="medical"
              value={formData.medical}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="Medical Allowance"
            />
          </div>
        </div>

        {/* House Rent Allowance */}
        <div>
          <label className="block font-semibold">House Rent Allowance</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="houseRentAllowance"
              value={formData.houseRentAllowance}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="House Rent Allowance"
            />
          </div>
        </div>

        {/* Conveyance / Transport Allowance */}
        <div>
          <label className="block font-semibold">Conveyance / Transport Allowance</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="conveyanceAllowance"
              value={formData.conveyanceAllowance}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="Conveyance / Transport Allowance"
            />
          </div>
        </div>

        {/* Other Allowance */}
        <div>
          <label className="block font-semibold">Other Allowance</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="otherAllowance"
              value={formData.otherAllowance}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="Other Allowance"
            />
          </div>
        </div>

        {/* Deductions Section */}
        <h3 className="col-span-full font-bold text-xl mt-6 mb-4">Deductions</h3>

        {/* Professional Tax */}
        <div>
          <label className="block font-semibold">Professional Tax</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="professionalTax"
              value={formData.professionalTax}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="Professional Tax"
            />
          </div>
        </div>

        {/* Provident Fund */}
        <div>
          <label className="block font-semibold">Provident Fund</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="providentFund"
              value={formData.providentFund}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="Provident Fund"
            />
          </div>
        </div>

        {/* Insurance */}
        <div>
          <label className="block font-semibold">Insurance</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="insurance"
              value={formData.insurance}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="Insurance"
            />
          </div>
        </div>

        {/* Other Deduction */}
        <div>
          <label className="block font-semibold">Other Deduction</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="otherDeduction"
              value={formData.otherDeduction}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              placeholder="Other Deduction"
            />
          </div>
        </div>

        {/* Calculate Button */}
        <div className="col-span-full mt-4">
          <button
            type="button"
            onClick={() => {
              const netPay = calculateNetPay();
              setFormData(prev => ({ ...prev, netPay }));
            }}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Calculate
          </button>
        </div>

        {/* Net Pay Section */}
        <h3 className="col-span-full font-bold text-xl mt-6 mb-4">Net Pay</h3>

        {/* Net Pay */}
        <div>
          <label className="block font-semibold">Net Pay</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <span className="text-sm">₹</span>
            </span>
            <input
              type="number"
              name="netPay"
              value={formData.netPay}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Net Pay"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="col-span-full mt-6">
          <button
            type="submit"
            className="bg-indigo-700 text-white px-6 py-2 rounded hover:bg-indigo-800"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddSalary;
