import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  FaUser,
  FaBuilding,
  FaCreditCard,
  FaUniversity,
  FaMapMarker,
  FaRupeeSign,
  FaCalendar,
  FaCalculator
} from 'react-icons/fa';


const AddPayroll = () =>{
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    employeeType: '',
    employeeId: '',
    employeeName: '',
    department: '',
    position: '',
    // Bank Details
    accountHolder: '',
    accountNumber: '',
    ifscCode: '',
    bankName: '',
    branchName: '',
    // Salary Details
    basicSalary: '',
    totalAllowances: '',
    totalDeductions: '',
    netPay: '',
    // Pay Period Details
    payPeriod: '',
    startDate: '',
    endDate: '',
  });

  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedSalary, setSelectedSalary] = useState(null);
  const [loading, setLoading] = useState(isEditing);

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

  // Fetch employee details by empId
  const fetchEmployeeDetails = async (empId) => {
    try {
      console.log('Fetching employee details for empId:', empId);
      const response = await fetch(`http://localhost:5000/api/employees/empId/${empId}`);
      const data = await response.json();
      console.log('Employee API response:', response.status, data);
      setSelectedEmployee(data);
      const fullName = `${data.firstName} ${data.middleName || ''} ${data.lastName}`.trim();
      setFormData(prev => ({
        ...prev,
        employeeName: fullName,
        department: data.department,
        position: data.position,
        accountHolder: data.accountHolder,
        accountNumber: data.accountNumber,
        ifscCode: data.ifscCode,
        bankName: data.bankName,
        branchName: data.branchName,
      }));
      console.log('Employee details set successfully');
      // Fetch salary details using employee ID
      fetchSalaryDetails(data.empId);
    } catch (error) {
      console.error('Error fetching employee details:', error);
    }
  };

  // Fetch salary details by employeeId
  const fetchSalaryDetails = async (employeeId) => {
    try {
      console.log('Fetching salary details for employee ID:', employeeId);
      const response = await fetch(`http://localhost:5000/api/salaries/employee/${employeeId}`);
      const data = await response.json();
      console.log('Salary API response:', response.status, data);

      if (response.ok && data) {
        setSelectedSalary(data);
        setFormData(prev => ({
          ...prev,
          basicSalary: data.basicSalary || '',
          totalAllowances: data.allowances?.total || '',
          totalDeductions: data.deductions?.total || '',
          netPay: data.netPay || '',
        }));
        console.log('Salary details set successfully for employee ID:', employeeId);
      } else {
        // If no salary record exists, set defaults and log
        console.warn('No salary record found for employee ID:', employeeId, 'Setting defaults.');
        setSelectedSalary(null);
    setFormData(prev => ({
      ...prev,
      basicSalary: '',
      totalAllowances: '',
      totalDeductions: '',
      netPay: '',
      }));
        // Show user-friendly error message
        alert('No salary details found for this employee. Please enter manually or contact HR to add salary information.');
      }
    } catch (error) {
      console.error('Error fetching salary details for employee ID:', employeeId, error);
      setSelectedSalary(null);
      setFormData(prev => ({
        ...prev,
        basicSalary: '',
        totalAllowances: '',
        totalDeductions: '',
        netPay: '',
      }));
      // Show user-friendly error message
      alert('Failed to fetch salary details. Please try again or enter manually.');
    }
  };

  // Fetch existing payroll for editing
  const fetchExistingPayroll = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5000/api/payrolls/${id}`);
      const payroll = response.data;
      console.log('Fetched payroll for editing:', payroll);

      // Set form data from payroll
      setFormData(prev => ({
        ...prev,
        employeeType: payroll.employeeType || '',
        employeeId: payroll.employeeId || '',
        employeeName: payroll.employeeName || '',
        department: payroll.department || '',
        position: payroll.position || '',
        accountHolder: payroll.accountHolder || '',
        accountNumber: payroll.accountNumber || '',
        ifscCode: payroll.ifscCode || '',
        bankName: payroll.bankName || '',
        branchName: payroll.branchName || '',
        basicSalary: payroll.basicSalary || '',
        totalAllowances: payroll.totalAllowances || '',
        totalDeductions: payroll.totalDeductions || '',
        netPay: payroll.netPay || '',
        payPeriod: payroll.payPeriod || '',
        startDate: payroll.startDate ? new Date(payroll.startDate).toISOString().split('T')[0] : '',
        endDate: payroll.endDate ? new Date(payroll.endDate).toISOString().split('T')[0] : '',
      }));

      // Set selected employee and salary if available
      if (payroll.employeeDetails) {
        setSelectedEmployee(payroll.employeeDetails);
      }
      if (payroll.salaryDetails) {
        setSelectedSalary(payroll.salaryDetails);
      }

      // Trigger employee fetch if employeeId is set (for consistency)
      if (payroll.employeeId) {
        await fetchEmployeeDetails(payroll.employeeId);
      }

      setLoading(false);
    } catch (error) {
      console.error('Error fetching existing payroll:', error);
      alert('Failed to load payroll data for editing.');
      setLoading(false);
    }
  };

  // Effect to fetch existing payroll when component mounts (for editing)
  useEffect(() => {
    if (isEditing) {
      fetchExistingPayroll();
    }
  }, [id]);

  // Effect to fetch employees when employeeType changes
  useEffect(() => {
    if (formData.employeeType) {
      fetchEmployeesByType(formData.employeeType);
      setFormData(prev => ({
        ...prev,
        employeeId: '',
        employeeName: '',
        department: '',
        position: '',
        accountHolder: '',
        accountNumber: '',
        ifscCode: '',
        bankName: '',
        branchName: '',
        basicSalary: '',
        totalAllowances: '',
        totalDeductions: '',
        netPay: '',
      }));
      setSelectedEmployee(null);
      setSelectedSalary(null);
    }
  }, [formData.employeeType]);

  // Effect to fetch employee and salary details when employeeId changes
  useEffect(() => {
    if (formData.employeeId) {
      fetchEmployeeDetails(formData.employeeId);
    } else {
      setFormData(prev => ({
        ...prev,
        employeeName: '',
        department: '',
        position: '',
        accountHolder: '',
        accountNumber: '',
        ifscCode: '',
        bankName: '',
        branchName: '',
        basicSalary: '',
        totalAllowances: '',
        totalDeductions: '',
        netPay: '',
      }));
      setSelectedEmployee(null);
      setSelectedSalary(null);
    }
  }, [formData.employeeId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payrollData = {
        ...formData,
        employeeDetails: selectedEmployee,
        salaryDetails: selectedSalary,
      };

      let response;
      if (isEditing) {
        response = await fetch(`http://localhost:5000/api/payrolls/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payrollData),
        });
      } else {
        response = await fetch('http://localhost:5000/api/payrolls', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payrollData),
        });
      }

      if (response.ok) {
        alert(isEditing ? 'Payroll data updated successfully.' : 'Payroll data submitted successfully.');
        // Reset form
        setFormData({
          employeeType: '',
          employeeId: '',
          employeeName: '',
          department: '',
          position: '',
          accountHolder: '',
          accountNumber: '',
          ifscCode: '',
          bankName: '',
          branchName: '',
          basicSalary: '',
          totalAllowances: '',
          totalDeductions: '',
          netPay: '',
          payPeriod: '',
          startDate: '',
          endDate: '',
        });
        setSelectedEmployee(null);
        setSelectedSalary(null);
        setEmployees([]);
      } else {
        const errorData = await response.json();
        alert('Failed to submit payroll data: ' + (errorData.message || 'Unknown error'));
      }
    } catch (error) {
      alert('Error submitting payroll data: ' + error.message);
    }
  };

  return (
    <div className="max-w-8xl mx-auto p-6 bg-white shadow rounded-lg overflow-auto max-h-[80vh] ml-[16%]">
      <h2 className="text-2xl font-bold mb-4">Add Payroll</h2>
      <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={handleSubmit}>

        {/* Employee Selection Section */}
        <h3 className="col-span-full font-bold text-xl mt-6 mb-4">Employee Selection</h3>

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

        {/* Employee Information Section */}
        <h3 className="col-span-full font-bold text-xl mt-6 mb-4">Employee Information</h3>

        {/* Employee Name */}
        <div>
          <label className="block font-semibold">Employee Name*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaUser />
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

        {/* Department */}
        <div>
          <label className="block font-semibold">Department*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaBuilding />
            </span>
            <input
              type="text"
              name="department"
              value={formData.department}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Department"
              required
            />
          </div>
        </div>

        {/* Position */}
        <div>
          <label className="block font-semibold">Position*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaUser />
            </span>
            <input
              type="text"
              name="position"
              value={formData.position}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Position"
              required
            />
          </div>
        </div>

        {/* Bank Details Section */}
        <h3 className="col-span-full font-bold text-xl mt-6 mb-4">Bank Details</h3>

        {/* Account Holder Name */}
        <div>
          <label className="block font-semibold">Account Holder Name*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaUser />
            </span>
            <input
              type="text"
              name="accountHolder"
              value={formData.accountHolder}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Account Holder Name"
              required
            />
          </div>
        </div>

        {/* Account Number */}
        <div>
          <label className="block font-semibold">Account Number*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaCreditCard />
            </span>
            <input
              type="text"
              name="accountNumber"
              value={formData.accountNumber}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Account Number"
              required
            />
          </div>
        </div>

        {/* IFSC Code */}
        <div>
          <label className="block font-semibold">IFSC Code*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaCreditCard />
            </span>
            <input
              type="text"
              name="ifscCode"
              value={formData.ifscCode}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="IFSC Code"
              required
            />
          </div>
        </div>

        {/* Bank Name */}
        <div>
          <label className="block font-semibold">Bank Name*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaUniversity />
            </span>
            <input
              type="text"
              name="bankName"
              value={formData.bankName}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Bank Name"
              required
            />
          </div>
        </div>

        {/* Branch Name */}
        <div>
          <label className="block font-semibold">Branch Name*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaMapMarker />
            </span>
            <input
              type="text"
              name="branchName"
              value={formData.branchName}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Branch Name"
              required
            />
          </div>
        </div>

        {/* Salary Details Section */}
        <h3 className="col-span-full font-bold text-xl mt-6 mb-4">Salary Details</h3>

        {/* Basic Salary */}
        <div>
          <label className="block font-semibold">Basic Salary*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaRupeeSign />
            </span>
            <input
              type="number"
              name="basicSalary"
              value={formData.basicSalary}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Basic Salary"
              required
            />
          </div>
        </div>

        {/* Total Allowances */}
        <div>
          <label className="block font-semibold">Total Allowances*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaCalculator />
            </span>
            <input
              type="number"
              name="totalAllowances"
              value={formData.totalAllowances}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Total Allowances"
              required
            />
          </div>
        </div>

        {/* Total Deductions */}
        <div>
          <label className="block font-semibold">Total Deductions*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaCalculator />
            </span>
            <input
              type="number"
              name="totalDeductions"
              value={formData.totalDeductions}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Total Deductions"
              required
            />
          </div>
        </div>

        {/* Net Pay */}
        <div>
          <label className="block font-semibold">Net Pay*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaRupeeSign />
            </span>
            <input
              type="number"
              name="netPay"
              value={formData.netPay}
              readOnly
              className="w-full px-3 py-1 outline-none bg-gray-100"
              placeholder="Net Pay"
              required
            />
          </div>
        </div>

        {/* Pay Period Details Section */}
        <h3 className="col-span-full font-bold text-xl mt-6 mb-4">Pay Period Details</h3>

        {/* Pay Period */}
        <div>
          <label className="block font-semibold">Pay Period*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaCalendar />
            </span>
            <select
              name="payPeriod"
              value={formData.payPeriod}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              required
            >
              <option value="">Select Pay Period</option>
              <option value="Monthly">Monthly</option>
              <option value="Weekly">Weekly</option>
              <option value="Bi-weekly">Bi-weekly</option>
            </select>
          </div>
        </div>

        {/* Start Date */}
        <div>
          <label className="block font-semibold">Start Date*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaCalendar />
            </span>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              required
            />
          </div>
        </div>

        {/* End Date */}
        <div>
          <label className="block font-semibold">End Date*</label>
          <div className="flex items-center border rounded-md mt-1 overflow-hidden">
            <span className="bg-indigo-700 text-white px-3 py-2 flex items-center">
              <FaCalendar />
            </span>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full px-3 py-1 outline-none"
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="col-span-full mt-6">
          <button
            type="submit"
            className="bg-indigo-700 text-white px-6 py-2 rounded hover:bg-indigo-800"
          >
            Submit Payroll
          </button>
        </div>
      </form>
    </div>
  );

};

export default AddPayroll;
