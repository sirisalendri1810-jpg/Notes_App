import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({
    title: "",
    content: ""
  });

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notes", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setNotes(res.data);
    } catch (error) {
      alert("Failed to fetch notes");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addNote = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/notes", form, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setForm({ title: "", content: "" });
      fetchNotes();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add note");
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      fetchNotes();
    } catch (error) {
      alert("Failed to delete note");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const totalNotes = notes.length;

  const totalWords = useMemo(() => {
    return notes.reduce((acc, note) => {
      const text = `${note.title} ${note.content}`.trim();
      const words = text ? text.split(/\s+/).length : 0;
      return acc + words;
    }, 0);
  }, [notes]);

  const latestNote = notes.length > 0 ? notes[0].title : "No notes yet";

  return (
    <div className="dashboard-page">
      <div className="dashboard-wrapper">
        <div className="dashboard-top">
          <div>
            <p className="dashboard-tag">Workspace</p>
            <h1 className="dashboard-title">My Notes Dashboard</h1>
            <p className="dashboard-subtitle">
              Organize your thoughts, ideas, and tasks in one clean place.
            </p>
          </div>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <p>Total Notes</p>
            <h2>{totalNotes}</h2>
          </div>

          <div className="stat-card">
            <p>Total Words</p>
            <h2>{totalWords}</h2>
          </div>

          <div className="stat-card">
            <p>Latest Note</p>
            <h3>{latestNote}</h3>
          </div>
        </div>

        <div className="dashboard-main">
          <div className="create-note-card glass-card">
            <div className="section-head">
              <h2>Create Note</h2>
              <span>Quick capture</span>
            </div>

            <form className="note-form" onSubmit={addNote}>
              <input
                type="text"
                name="title"
                placeholder="Enter note title"
                value={form.title}
                onChange={handleChange}
              />

              <textarea
                name="content"
                placeholder="Write your note content here..."
                rows="6"
                value={form.content}
                onChange={handleChange}
              />

              <button type="submit" className="primary-btn">
                Add Note
              </button>
            </form>
          </div>

          <div className="notes-section">
            <div className="section-head notes-head">
              <h2>Your Notes</h2>
              <span>{notes.length} saved</span>
            </div>

            {notes.length === 0 ? (
              <div className="empty-notes glass-card">
                <h3>No notes yet</h3>
                <p>Add your first note to get started.</p>
              </div>
            ) : (
              <div className="notes-grid-pro">
                {notes.map((note, index) => (
                  <div className="note-card-pro glass-card" key={note._id}>
                    <div className="note-card-top">
                      <div className="note-badge">#{index + 1}</div>
                    </div>

                    <h3>{note.title}</h3>
                    <p>{note.content}</p>

                    <div className="note-footer">
                      <button
                        className="delete-btn"
                        onClick={() => deleteNote(note._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;