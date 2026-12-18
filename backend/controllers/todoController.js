import Todo from "../models/Todo.js";

// Add new todo
export const addTodo = async (req, res) => {
  try {
    const { task, datetime } = req.body;
    if (!task || !datetime) {
      return res.status(400).json({ message: "Task and datetime are required" });
    }
    const newTodo = new Todo({
      task,
      datetime,
      status: "Pending",
      userId: req.user._id,
    });
    await newTodo.save();
    res.status(201).json({ message: "Todo added successfully", todo: newTodo });
  } catch (error) {
    console.error("Error adding todo:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all todos for the user
export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (error) {
    console.error("Error fetching todos:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update todo (e.g., toggle status)
export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: id, userId: req.user._id },
      { status, updatedAt: new Date() },
      { new: true, runValidators: true }
    );
    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json({ message: "Todo updated successfully", todo: updatedTodo });
  } catch (error) {
    console.error("Error updating todo:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete todo
export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTodo = await Todo.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!deletedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    console.error("Error deleting todo:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
