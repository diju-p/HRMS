import Attendance from "../models/Attendance.js";

// Add attendance record
export const addAttendanceRecord = async (req, res) => {
  try {
    const { attendance } = req.body; // Expecting array of { employeeId, date, status }
    if (!attendance || !Array.isArray(attendance)) {
      return res.status(400).json({ message: "Invalid attendance data" });
    }

    // Remove existing attendance records for the dates and employees to avoid duplicates
    const dates = [...new Set(attendance.map(a => new Date(a.date).toDateString()))];
    for (const dateStr of dates) {
      const date = new Date(dateStr);
      const employeeIds = attendance.filter(a => new Date(a.date).toDateString() === dateStr).map(a => a.employeeId);
      await Attendance.deleteMany({ employeeId: { $in: employeeIds }, date: date });
    }

    // Insert new attendance records
    const attendanceDocs = attendance.map(a => ({
      employeeId: a.employeeId,
      date: new Date(a.date),
      status: a.status,
    }));

    await Attendance.insertMany(attendanceDocs);

    res.status(201).json({ message: "Attendance records saved successfully" });
  } catch (error) {
    console.error("Error saving attendance records:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get attendance records for a date
export const getAttendanceRecords = async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ message: "Date query parameter is required" });
    }
    const queryDate = new Date(date);
    const records = await Attendance.find({ date: queryDate }).populate("employeeId", "empId firstName lastName");
    res.status(200).json(records);
  } catch (error) {
    console.error("Error fetching attendance records:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
