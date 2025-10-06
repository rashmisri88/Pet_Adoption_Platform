// frontend/src/components/AdminDashboard.jsx 
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [pets, setPets] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newPet, setNewPet] = useState({
    name: "",
    type: "",
    age: ""
  });
  const [petSearch, setPetSearch] = useState("");
  const [messageSearch, setMessageSearch] = useState("");
  const navigate = useNavigate();

  // -------------------------
  // Check admin login
  // -------------------------
  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) navigate("/admin-login");
  }, [navigate]);

  // -------------------------
  // Fetch pets & messages
  // -------------------------
  const fetchData = async () => {
    try {
      const petsRes = await fetch("http://localhost:5000/api/admin/pets");
      const petsData = await petsRes.json();
      setPets(Array.isArray(petsData) ? petsData : []);

      const messagesRes = await fetch("http://localhost:5000/api/admin/adoptions");
      const messagesData = await messagesRes.json();
      setMessages(Array.isArray(messagesData) ? messagesData : []);
    } catch (err) {
      console.error("Fetch data error:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // -------------------------
  // Add new pet
  // -------------------------
  const handleAddPet = async (e) => {
    e.preventDefault();
    try {
      const petData = { 
        ...newPet, 
        addedBy: "Admin", 
        time: new Date().toLocaleString() // date & time when added
      };
      const res = await fetch("http://localhost:5000/api/admin/pets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(petData)
      });
      const savedPet = await res.json();
      if (res.ok) {
        alert("✅ Pet added successfully!");
        setNewPet({ name: "", type: "", age: "" });
        setPets(prev => [...prev, savedPet]);
      } else alert(savedPet.error || "Failed to add pet");
    } catch (err) {
      console.error("Add pet error:", err);
      alert("❌ Error adding pet. Check backend!");
    }
  };

  // -------------------------
  // Update pet
  // -------------------------
  const handleUpdatePet = async (pet) => {
    const name = prompt("Enter new pet name:", pet.name);
    const type = prompt("Enter new type:", pet.type);
    const ageInput = prompt("Enter new age:", pet.age);
    const age = parseInt(ageInput);

    if (!name || !type || isNaN(age)) {
      alert("Invalid input! Update cancelled.");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/admin/pets/${pet._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, age, addedBy: pet.addedBy, time: pet.time })
      });

      const updated = await res.json();
      if (res.ok && updated._id) {
        setPets(prev => prev.map(p => p._id === pet._id ? updated : p));
        alert("✅ Pet updated successfully!");
      } else {
        alert(updated.error || "Failed to update pet");
      }
    } catch (err) {
      console.error("Update pet error:", err);
      alert("❌ Error updating pet. Check backend!");
    }
  };

  // -------------------------
  // Delete pet
  // -------------------------
  const handleDeletePet = async (id) => {
    if (!window.confirm("Are you sure to delete this pet?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/admin/pets/${id}`, { method: "DELETE" });
      const result = await res.json();
      if (res.ok) setPets(prev => prev.filter(p => p._id !== id));
      else alert(result.error || "Failed to delete pet");
    } catch (err) {
      console.error("Delete pet error:", err);
      alert("❌ Error deleting pet. Check backend!");
    }
  };

  // -------------------------
  // Approve / Reject adoption
  // -------------------------
  const handleApprove = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/adoptions/${id}/approve`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" }
      });

      const updated = await res.json();
      if (res.ok) {
        setMessages(prev => prev.map(m => m._id === id ? { ...m, status: "Approved" } : m));
        alert("✅ Adoption request approved!");
      } else {
        alert(updated.error || "Failed to approve");
      }
    } catch (err) {
      console.error("Approve error:", err);
      alert("❌ Error approving request. Check backend!");
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/adoptions/${id}/reject`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" }
      });

      const updated = await res.json();
      if (res.ok) {
        setMessages(prev => prev.map(m => m._id === id ? { ...m, status: "Rejected" } : m));
        alert("❌ Adoption request rejected!");
      } else {
        alert(updated.error || "Failed to reject");
      }
    } catch (err) {
      console.error("Reject error:", err);
      alert("❌ Error rejecting request. Check backend!");
    }
  };

  // -------------------------
  // Logout
  // -------------------------
  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin-login");
  };

  // -------------------------
  // Filter pets & messages
  // -------------------------
  const filteredPets = pets.filter(p =>
    p.name.toLowerCase().includes(petSearch.toLowerCase()) ||
    p.type.toLowerCase().includes(petSearch.toLowerCase())
  );

  const filteredMessages = messages.filter(m =>
    m.name.toLowerCase().includes(messageSearch.toLowerCase()) ||
    m.email.toLowerCase().includes(messageSearch.toLowerCase()) ||
    m.message.toLowerCase().includes(messageSearch.toLowerCase())
  );

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      {/* Manage Pets */}
      <div className="dashboard-section">
        <h3>Manage Pets</h3>
        <form onSubmit={handleAddPet} className="add-pet-form">
          <input type="text" placeholder="Name" value={newPet.name} onChange={e => setNewPet({ ...newPet, name: e.target.value })} required/>
          <input type="text" placeholder="Type" value={newPet.type} onChange={e => setNewPet({ ...newPet, type: e.target.value })} required/>
          <input type="number" placeholder="Age" value={newPet.age} onChange={e => setNewPet({ ...newPet, age: e.target.value })} required/>
          <button type="submit">Add Pet</button>
        </form>

        <input className="admin-search-bar" placeholder="Search pets..." value={petSearch} onChange={e => setPetSearch(e.target.value)} />
        <table className="pet-table">
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Type</th><th>Age</th><th>Added By</th><th>Time</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPets.map(p => (
              <tr key={p._id}>
                <td>{p._id}</td>
                <td>{p.name}</td>
                <td>{p.type}</td>
                <td>{p.age}</td>
                <td>{p.addedBy || "Admin"}</td>
                <td>{p.time || "-"}</td>
                <td>
                  <button onClick={() => handleUpdatePet(p)}>Edit</button>
                  <button onClick={() => handleDeletePet(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Adoption Requests */}
      <div className="dashboard-section">
        <h3>Adoption Requests</h3>
        <input className="admin-search-bar" placeholder="Search messages..." value={messageSearch} onChange={e => setMessageSearch(e.target.value)} />
        <table className="message-table">
          <thead>
            <tr><th>ID</th><th>Name</th><th>Email</th><th>Message</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filteredMessages.map(m => (
              <tr key={m._id}>
                <td>{m._id}</td><td>{m.name}</td><td>{m.email}</td><td>{m.message}</td><td>{m.status || "Pending"}</td>
                <td>
                  <button className="approve" onClick={() => handleApprove(m._id)}>Approve</button>
                  <button className="reject" onClick={() => handleReject(m._id)}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
