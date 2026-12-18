import Leave from "../models/Leave.js";
console.log("Leave controller loaded");

// Add new leave request
export const addLeave = async (req, res) => {
  try {
    const leaveData = req.body;
    const newLeave = new Leave(leaveData);
    await newLeave.save();
    res.status(201).json({ message: "Leave request submitted successfully", leave: newLeave });
  } catch (error) {
    console.error("Error adding leave:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all leave requests
export const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().sort({ createdAt: -1 });
    res.status(200).json(leaves);
  } catch (error) {
    console.error("Error fetching leaves:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update leave status
export const updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updatedLeave = await Leave.findByIdAndUpdate(
      id,
      { status, updatedAt: new Date() },
      { new: true, runValidators: true }
    );
    if (!updatedLeave) {
      return res.status(404).json({ message: "Leave not found" });
    }
    res.status(200).json({ message: "Leave status updated successfully", leave: updatedLeave });
  } catch (error) {
    console.error("Error updating leave status:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get leave types
export const getLeaveTypes = async (req, res) => {
  try {
    const leaveTypes = [
      { Type_of_Name: "Sick Leave" },
      { Type_of_Name: "Casual Leave" },
      { Type_of_Name: "Earned Leave" },
      { Type_of_Name: "Maternity Leave" },
    ];
    res.status(200).json(leaveTypes);
  } catch (error) {
    console.error("Error fetching leave types:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get pending leave count
export const getPendingLeavesCount = async (req, res) => {
  try {
    const count = await Leave.countDocuments({ status: "Pending" });
    res.status(200).json({ count });
  } catch (error) {
    console.error("Error fetching pending leaves count:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
