import React, { useState } from "react";
import { useParams } from "react-router-dom";
import petsData from "../data/petsData";
import "./PetDetails.css";

const PetDetails = () => {
  const { id } = useParams();
  const pet = petsData.find((p) => p.id === parseInt(id));
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!pet) return <h2>Pet not found</h2>;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pet-details">
      <img src={pet.image} alt={pet.name} className="detail-img" />
      <h2>{pet.name}</h2>
      <p><strong>Type:</strong> {pet.type}</p>
      <p><strong>Age:</strong> {pet.age}</p>
      <p>{pet.description}</p>
      <p><strong>Status:</strong> {pet.vaccinated ? "✅ Vaccinated" : "❌ Not Vaccinated"}</p>

      {!submitted ? (
        <>
          <button className="adopt-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "Adopt Me"}
          </button>

          {showForm && (
            <form className="adoption-form" onSubmit={handleSubmit}>
              <input type="text" placeholder="Your Full Name" required />
              <input type="email" placeholder="Your Email" required />
              <input type="text" placeholder="Phone Number" required />
              <textarea placeholder="Why do you want to adopt?" required></textarea>
              <input type="text" placeholder="Your Address" required />
              <button type="submit">Submit Application</button>
            </form>
          )}
        </>
      ) : (
        <div className="success-msg">
          🎉 Thank you! Your adoption request for <strong>{pet.name}</strong> has been submitted.
        </div>
      )}
    </div>
  );
};

export default PetDetails;
