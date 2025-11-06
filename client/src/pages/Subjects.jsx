import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Subjects.css";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({ name: "", totalHours: "", progress: "" });

  const API_URL = "http://localhost:5000/api/subjects";

  // Fetch subjects
  const fetchSubjects = async () => {
    const res = await axios.get(API_URL);
    setSubjects(res.data);
  };

  useEffect(() => { fetchSubjects(); }, []);

  // Add subject
  const handleAdd = async (e) => {
    e.preventDefault();
    await axios.post(API_URL, form);
    setForm({ name: "", totalHours: "", progress: "" });
    fetchSubjects();
  };

  // Delete subject
  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchSubjects();
  };

  return (
    <div className="subjects">
      <h2>📚 Subjects</h2>
      <form onSubmit={handleAdd} className="subject-form">
        <input
          type="text"
          placeholder="Subject name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Total hours"
          value={form.totalHours}
          onChange={(e) => setForm({ ...form, totalHours: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Progress %"
          value={form.progress}
          onChange={(e) => setForm({ ...form, progress: e.target.value })}
          required
        />
        <button type="submit">Add Subject</button>
      </form>

      <div className="subject-list">
        {subjects.map((s) => (
          <div key={s._id} className="subject-card">
            <h3>{s.name}</h3>
            <p>Total Hours: {s.totalHours}</p>
            <p>Progress: {s.progress}%</p>
            <button onClick={() => handleDelete(s._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
