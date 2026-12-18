import React, { useState, useEffect } from "react";

const EmployeeAttendance = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [attendedEmployees, setAttendedEmployees] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/employees");
        const data = await response.json();
        if (response.ok) {
          setEmployees(data.employees.map(emp => ({
            id: emp._id,
            name: `${emp.firstName} ${emp.lastName}`,
            empId: emp.empId
          })));
        } else {
          console.error("Failed to fetch employees:", data.message);
        }
      } catch (error) {
        console.error("Error fetching employees:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setAttendedEmployees([]); // Reset selection for new date
  };

  const handleEmployeeSelect = (empId) => {
    setAttendedEmployees((prev) =>
      prev.includes(empId)
        ? prev.filter((id) => id !== empId)
        : [...prev, empId]
    );
  };

  const handleSubmitAttendance = async () => {
    if (!selectedDate) {
      alert("Please select a date for attendance.");
      return;
    }
    try {
      const attendanceData = attendedEmployees.map(empId => ({
        employeeId: empId,
        date: selectedDate.toISOString(),
        status: "Present"
      }));

      const response = await fetch("http://localhost:5000/api/attendance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ attendance: attendanceData })
      });

      const result = await response.json();

      if (response.ok) {
        alert(`Attendance submitted for ${selectedDate.toDateString()}`);
      } else {
        alert(`Failed to submit attendance: ${result.message}`);
      }
    } catch (error) {
      console.error("Error submitting attendance:", error);
      alert("Error submitting attendance. Please try again.");
    }
  };

  // Simple calendar component with live attendance restrictions
  const renderCalendar = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // Calculate allowed dates for attendance
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    const dayBeforeYesterday = new Date(today);
    dayBeforeYesterday.setDate(today.getDate() - 2);

    const allowedDates = [
      today.toDateString(),
      yesterday.toDateString(),
      dayBeforeYesterday.toDateString()
    ];

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="w-10 h-10"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const dateString = date.toDateString();
      const isToday = dateString === today.toDateString();
      const isYesterday = dateString === yesterday.toDateString();
      const isDayBeforeYesterday = dateString === dayBeforeYesterday.toDateString();
      const isSelected = selectedDate && dateString === selectedDate.toDateString();
      const isAllowed = allowedDates.includes(dateString);
      const isFuture = date > today;

      let buttonClass = "w-10 h-10 border rounded ";
      let buttonProps = {};

      if (isSelected && isAllowed) {
        buttonClass += "bg-indigo-700 text-white";
        buttonProps.onClick = () => handleDateClick(date);
      } else if (isToday && isAllowed) {
        buttonClass += "bg-indigo-200 text-indigo-800 hover:bg-indigo-300";
        buttonProps.onClick = () => handleDateClick(date);
      } else if ((isYesterday || isDayBeforeYesterday) && isAllowed) {
        buttonClass += "bg-green-200 text-green-800 hover:bg-green-300";
        buttonProps.onClick = () => handleDateClick(date);
      } else if (isFuture || !isAllowed) {
        buttonClass += "bg-gray-100 text-gray-400 cursor-not-allowed opacity-50";
        buttonProps.disabled = true;
      } else {
        buttonClass += "hover:bg-gray-100";
        buttonProps.onClick = () => handleDateClick(date);
      }

      days.push(
        <button
          key={day}
          className={buttonClass}
          {...buttonProps}
        >
          {day}
        </button>
      );
    }

    return (
      <div className="grid grid-cols-7 gap-2 mb-6">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="font-semibold text-center">
            {day}
          </div>
        ))}
        {days}
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow rounded-lg overflow-auto max-h-[110vh] ml-[20%]">
      <h2 className="text-[28px] font-bold mb-4 text-center text-indigo-700">
        Employee Attendance
      </h2>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Select Date</h3>
        {renderCalendar()}
      </div>

      {selectedDate && (
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Attendance for {selectedDate.toDateString()}
          </h3>

          <div className="overflow-y-auto max-h-96 bg-gray-50 border rounded-lg">
            <table className="w-full border-collapse">
              <thead className="bg-indigo-700 text-white">
                <tr>
                  <th className="px-4 py-2 text-left">Select</th>
                  <th className="px-4 py-2 text-left">Employee ID</th>
                  <th className="px-4 py-2 text-left">Name</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id} className="border-b hover:bg-gray-100">
                    <td className="px-4 py-2">
                      <input
                        type="checkbox"
                        checked={attendedEmployees.includes(employee.id)}
                        onChange={() => handleEmployeeSelect(employee.id)}
                        className="w-4 h-4"
                      />
                    </td>
                    <td className="px-4 py-2">{employee.empId}</td>
                    <td className="px-4 py-2">{employee.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            <button
              onClick={handleSubmitAttendance}
              className="bg-indigo-700 text-white px-6 py-2 rounded hover:bg-indigo-800"
            >
              Submit Attendance
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeAttendance;
