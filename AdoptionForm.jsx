import React, { useState } from "react"; 
import "./AdoptionForm.css";

const AdoptionForm = () => {
  const selectedPet = JSON.parse(localStorage.getItem("selectedPet"));

  const [formData, setFormData] = useState({
    petId: selectedPet?._id || "",
    petName: selectedPet?.name || "",
    name: "",
    email: "",
    phone: "",
    address: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting:", formData); // frontend debug

    if (!selectedPet) {
      alert("❌ Please select a pet first!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/adoptions", { // ✅ no /api
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          petId: formData.petId,
          petName: formData.petName,
          name: formData.name,      // match backend schema
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          message: formData.message
        })
      });

      const data = await res.json();
      if (res.ok) {
        alert(`✅ Thank you ${formData.name}, your adoption request for ${formData.petName} has been submitted!`);
        setFormData({
          petId: selectedPet?._id || "",
          petName: selectedPet?.name || "",
          name: "",
          email: "",
          phone: "",
          address: "",
          message: ""
        });
      } else {
        alert(`❌ Failed to submit: ${data.error}`);
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("❌ Error submitting form. Check if backend is running!");
    }
  };

  if (!selectedPet) return <p>Please select a pet first!</p>;

  return (
    <div className="adoption-form">
      <h2>Adopt {selectedPet.name}</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />

        <label>Phone:</label>
        <input type="text" name="phone" value={formData.phone} onChange={handleChange} />

        <label>Address:</label>
        <input type="text" name="address" value={formData.address} onChange={handleChange} />

        <label>Message:</label>
        <textarea name="message" value={formData.message} onChange={handleChange}></textarea>

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
};

export default AdoptionForm;
