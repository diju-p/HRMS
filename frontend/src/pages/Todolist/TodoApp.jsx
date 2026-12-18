// src/pages/Todolist/TodoApp.jsx
import React, { useState, useEffect } from "react";
import AdminSidebar from "../../Components/AdminSidebar";
import Navbar from "../../Components/Navbar";

const TodoApp = () => {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_BASE = 'http://localhost:5000/api';
  const token = localStorage.getItem('token');

  const fetchTodos = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/todos`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setTodos(data);
      } else {
        setError(data.message || "Failed to fetch todos");
      }
    } catch (error) {
      setError("Network error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!task || !date || !time) {
      alert("Please fill all fields.");
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ task, datetime: `${date} ${time}` })
      });
      const data = await res.json();
      if (res.ok) {
        fetchTodos();
        setTask("");
        setDate("");
        setTime("");
      } else {
        alert(data.message || "Failed to add task");
      }
    } catch (error) {
      alert("Network error");
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/todos/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchTodos();
      } else {
        const data = await res.json();
        alert(data.message || "Failed to delete task");
      }
    } catch (error) {
      alert("Network error");
      console.error(error);
    }
  };

  const toggleStatus = async (id) => {
    const todo = todos.find(t => t._id === id);
    const newStatus = todo.status === 'Done' ? 'Pending' : 'Done';
    try {
      const res = await fetch(`${API_BASE}/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        fetchTodos();
      } else {
        const data = await res.json();
        alert(data.message || "Failed to update task");
      }
    } catch (error) {
      alert("Network error");
      console.error(error);
    }
  };

  return (
   <div className="flex min-h-screen bg-gray-100">
  {/* Sidebar */}
  <AdminSidebar />

  {/* Main content */}
  <div className="flex-1 flex flex-col">
    {/* Navbar */}
    <Navbar />

    {/* Page Content */}
    <div className="p-6 flex justify-center">
       <div className="w-full max-w-5xl bg-white shadow rounded p-6 min-h-[60vh] ml-60 mt-20">
        <h2 className="text-2xl font-bold mb-4 text-indigo-600">Todo List</h2>

        {/* Form */}
        <form onSubmit={handleAddTask} className="mb-6 space-y-4">
          <input
            type="text"
            placeholder="Task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border rounded px-3 py-2"
            />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="border rounded px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Add Task
          </button>
        </form>

        {/* Table */}
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-indigo-600 text-white">
              <th className="p-2 text-left">Task</th>
              <th className="p-2 text-left">Date & Time</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {todos.length > 0 ? (
              todos.map((todo) => (
                <tr key={todo._id} className="border-t">
                  <td className="p-2">{todo.task}</td>
                  <td className="p-2">{todo.datetime}</td>
                  <td className="p-2">{todo.status}</td>
                  <td className="p-2 space-x-2">
                    <button
                      type="button"
                      onClick={() => toggleStatus(todo._id)}
                      className="px-2 py-1 bg-yellow-400 rounded hover:bg-yellow-500"
                    >
                      Toggle
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(todo._id)}
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-4 text-center text-gray-500">
                  No tasks yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>

  );
};

export default TodoApp;