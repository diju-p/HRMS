import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const PayrollDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [payroll, setPayroll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPayslipModal, setShowPayslipModal] = useState(false);

  useEffect(() => {
    const fetchPayroll = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/payrolls/${id}`);
        setPayroll(res.data);
      } catch (err) {
        setError("Failed to fetch payroll details");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPayroll();
  }, [id]);

  if (loading)
    return <div style={{ textAlign: "center", marginTop: 50 }}>Loading...</div>;
  if (error)
    return (
      <div style={{ textAlign: "center", marginTop: 50, color: "red" }}>
        {error}
      </div>
    );
  if (!payroll)
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        Payroll not found
      </div>
    );

  const fullName = payroll.employeeName || (payroll.employee ? `${payroll.employee.firstName} ${payroll.employee.lastName}` : 'N/A');

  // Small helper to handle empty fields
  const safe = (val) => (val ? val : "N/A");

  const generatePDF = () => {
    const doc = new jsPDF();
    const salary = payroll.salary || {};
    const otherDed = (salary.otherDeduction || 0) + (salary.insurance || 0);

    // Header
    doc.setFontSize(16);
    doc.text('Payslip', 105, 20, { align: 'center' });
    doc.setFontSize(10);
    doc.text(`Emp ID: ${safe(payroll.employeeId)}`, 20, 40);
    doc.text(`Emp Name: ${fullName}`, 20, 50);
    doc.text('Employer: Your Company', 20, 60);
    doc.text(`Bank Name: ${safe(payroll.bankName)} | Acc No: ${safe(payroll.accountNumber)} | IFSC: ${safe(payroll.ifscCode)}`, 20, 70);
    const period = `${safe(payroll.payPeriod)} (${payroll.startDate ? new Date(payroll.startDate).toLocaleDateString() : "N/A"} to ${payroll.endDate ? new Date(payroll.endDate).toLocaleDateString() : "N/A"})`;
    doc.text(`Pay Period: ${period}`, 20, 80);

    // Earnings Table
    const earningsHeaders = [['Earnings', 'Amount']];
    const earningsBody = [
      ['Basic Salary', safe(payroll.basicSalary)],
      ['Leave Travel Allowance', safe(salary.leaveTravel || 0)],
      ['Performance Pay Allowance', safe(salary.performancePay || 0)],
      ['Medical Allowance', safe(salary.medical || 0)],
      ['House Rent Allowance', safe(salary.houseRentAllowance || 0)],
      ['Conveyance Allowance', safe(salary.conveyanceAllowance || 0)],
      ['Other Allowances', safe(salary.otherAllowance || 0)],
      ['Total Earnings', safe(payroll.totalAllowances)]
    ];
    autoTable(doc, {
      startY: 90,
      head: earningsHeaders,
      body: earningsBody,
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [242, 242, 242] },
      columnStyles: { 1: { halign: 'right' } },
      margin: { left: 20, right: 20 }
    });

    // Deductions Table
    const deductionsHeaders = [['Deduction', 'Amount']];
    const deductionsBody = [
      ['Professional Tax', safe(salary.professionalTax || 0)],
      ['Provident Fund', safe(salary.providentFund || 0)],
      ['Other Deduction', otherDed],
      ['Total Deduction', safe(payroll.totalDeductions)]
    ];
    const deductionsY = doc.lastAutoTable.finalY + 10;
    autoTable(doc, {
      startY: deductionsY,
      head: deductionsHeaders,
      body: deductionsBody,
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [242, 242, 242] },
      columnStyles: { 1: { halign: 'right' } },
      margin: { left: 20, right: 20 }
    });

    // Net Pay
    const netY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text(`Net Pay: ${safe(payroll.netPay)}`, 160, netY, { align: 'right' });

    doc.save(`payslip-${payroll.employeeId || 'unknown'}.pdf`);
  };

  return (
    <div style={{ maxWidth: 900, margin: "auto", padding: 20, marginLeft: "20%" }}>
      <h2 style={{ color: "DodgerBlue", textAlign: "center" }}>
        Payroll Details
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
        <div>
          <h3>{fullName}</h3>
          <p>
            <strong>Employee ID:</strong> {safe(payroll.employeeId)}
          </p>
          <p>
            <strong>Department:</strong> {safe(payroll.department)}
          </p>
          <p>
            <strong>Position:</strong> {safe(payroll.position)}
          </p>
          <p>
            <strong>Status:</strong> {safe(payroll.status)}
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
          <h4>Employee Information</h4>
          <p><strong>Employee Type:</strong> {safe(payroll.employeeType)}</p>
          <p><strong>Employee Name:</strong> {fullName}</p>
          <p><strong>Employee ID:</strong> {safe(payroll.employeeId)}</p>
          <p><strong>Department:</strong> {safe(payroll.department)}</p>
          <p><strong>Position:</strong> {safe(payroll.position)}</p>
        </div>

        <div style={cardStyle}>
          <h4>Salary Details</h4>
          <p><strong>Basic Salary:</strong> {safe(payroll.basicSalary)}</p>
          <p><strong>Total Allowances:</strong> {safe(payroll.totalAllowances)}</p>
          <p><strong>Total Deductions:</strong> {safe(payroll.totalDeductions)}</p>
          <p><strong>Net Pay:</strong> {safe(payroll.netPay)}</p>
        </div>

        <div style={cardStyle}>
          <h4>Bank Details</h4>
          <p><strong>Account Holder:</strong> {safe(payroll.accountHolder)}</p>
          <p><strong>Account Number:</strong> {safe(payroll.accountNumber)}</p>
          <p><strong>IFSC Code:</strong> {safe(payroll.ifscCode)}</p>
          <p><strong>Bank Name:</strong> {safe(payroll.bankName)}</p>
          <p><strong>Branch Name:</strong> {safe(payroll.branchName)}</p>
        </div>

        <div style={cardStyle}>
          <h4>Pay Period Details</h4>
          <p><strong>Pay Period:</strong> {safe(payroll.payPeriod)}</p>
          <p><strong>Start Date:</strong> {payroll.startDate ? new Date(payroll.startDate).toLocaleDateString() : "N/A"}</p>
          <p><strong>End Date:</strong> {payroll.endDate ? new Date(payroll.endDate).toLocaleDateString() : "N/A"}</p>
          <p><strong>Status:</strong> {safe(payroll.status)}</p>
        </div>
      </div>

      {/* Actions */}
      <div style={{ marginTop: 30, display: "flex", gap: 15 }}>
        <button
          onClick={() => window.history.back()}
          style={btnStyle}
        >
          ← Back to Payroll List
        </button>
        <button
          onClick={() => navigate(`/admin-dashboard/addpayroll/${payroll._id}`)}
          style={{ ...btnStyle, backgroundColor: "#17a2b8" }}
        >
          ✎ Edit Payroll
        </button>
        <button
          onClick={() => setShowPayslipModal(true)}
          style={{ ...btnStyle, backgroundColor: "#28a745" }}
        >
          📄 Generate Payslip
        </button>
      </div>

      {/* Payslip Modal */}
      {showPayslipModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
          onClick={() => setShowPayslipModal(false)}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: 20,
              borderRadius: 8,
              maxWidth: "90%",
              maxHeight: "90%",
              overflowY: "auto",
              position: "relative",
              minWidth: 600,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowPayslipModal(false)}
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                background: "none",
                border: "none",
                fontSize: 20,
                cursor: "pointer",
              }}
            >
              ×
            </button>
            <h3 style={{ textAlign: "center", marginBottom: 20 }}>Payslip Preview</h3>
            <div id="payslip-content" style={{ fontFamily: "Arial, sans-serif", fontSize: 12 }}>
              {/* Header */}
              <div style={{ marginBottom: 20, textAlign: "center" }}>
                <h2>Payslip</h2>
                <p><strong>Emp ID:</strong> {safe(payroll.employeeId)}</p>
                <p><strong>Emp Name:</strong> {fullName}</p>
                <p><strong>Employer:</strong> Your Company</p>
                <p><strong>Bank Name:</strong> {safe(payroll.bankName)} | <strong>Acc No:</strong> {safe(payroll.accountNumber)} | <strong>IFSC:</strong> {safe(payroll.ifscCode)}</p>
                <p><strong>Pay Period:</strong> {safe(payroll.payPeriod)} ({payroll.startDate ? new Date(payroll.startDate).toLocaleDateString() : "N/A"} to {payroll.endDate ? new Date(payroll.endDate).toLocaleDateString() : "N/A"})</p>
              </div>

              {/* Earnings Table */}
              <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 20 }}>
                <thead>
                  <tr style={{ backgroundColor: "#f2f2f2" }}>
                    <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Earnings</th>
                    <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td style={{ border: "1px solid #ddd", padding: 8 }}>Basic Salary</td><td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.basicSalary)}</td></tr>
                  <tr><td style={{ border: "1px solid #ddd", padding: 8 }}>Leave Travel Allowance</td><td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.salary?.leaveTravel || 0)}</td></tr>
                  <tr><td style={{ border: "1px solid #ddd", padding: 8 }}>Performance Pay Allowance</td><td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.salary?.performancePay || 0)}</td></tr>
                  <tr><td style={{ border: "1px solid #ddd", padding: 8 }}>Medical Allowance</td><td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.salary?.medical || 0)}</td></tr>
                  <tr><td style={{ border: "1px solid #ddd", padding: 8 }}>House Rent Allowance</td><td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.salary?.houseRentAllowance || 0)}</td></tr>
                  <tr><td style={{ border: "1px solid #ddd", padding: 8 }}>Conveyance Allowance</td><td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.salary?.conveyanceAllowance || 0)}</td></tr>
                  <tr><td style={{ border: "1px solid #ddd", padding: 8 }}>Other Allowances</td><td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.salary?.otherAllowance || 0)}</td></tr>
                  <tr style={{ backgroundColor: "#f9f9f9", fontWeight: "bold" }}>
                    <td style={{ border: "1px solid #ddd", padding: 8 }}>Total Earnings</td>
                    <td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.totalAllowances)}</td>
                  </tr>
                </tbody>
              </table>

              {/* Deductions Table */}
              <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 20 }}>
                <thead>
                  <tr style={{ backgroundColor: "#f2f2f2" }}>
                    <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Deduction</th>
                    <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td style={{ border: "1px solid #ddd", padding: 8 }}>Professional Tax</td><td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.salary?.professionalTax || 0)}</td></tr>
                  <tr><td style={{ border: "1px solid #ddd", padding: 8 }}>Provident Fund</td><td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.salary?.providentFund || 0)}</td></tr>
                  <tr><td style={{ border: "1px solid #ddd", padding: 8 }}>Other Deduction</td><td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe((payroll.salary?.otherDeduction || 0) + (payroll.salary?.insurance || 0))}</td></tr>
                  <tr style={{ backgroundColor: "#f9f9f9", fontWeight: "bold" }}>
                    <td style={{ border: "1px solid #ddd", padding: 8 }}>Total Deduction</td>
                    <td style={{ border: "1px solid #ddd", padding: 8, textAlign: "right" }}>{safe(payroll.totalDeductions)}</td>
                  </tr>
                </tbody>
              </table>

              {/* Net Pay */}
              <div style={{ textAlign: "right", fontWeight: "bold", borderTop: "2px solid #000", paddingTop: 10 }}>
                <p>Net Pay: {safe(payroll.netPay)}</p>
              </div>
            </div>

            {/* Buttons */}
            <div style={{ marginTop: 20, textAlign: "center" }}>
              <button
                onClick={generatePDF}
                style={{ ...btnStyle, backgroundColor: "#007bff", marginRight: 10 }}
              >
                Download PDF
              </button>
              <button
                onClick={() => setShowPayslipModal(false)}
                style={{ ...btnStyle, backgroundColor: "#6c757d" }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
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

export default PayrollDetail;
