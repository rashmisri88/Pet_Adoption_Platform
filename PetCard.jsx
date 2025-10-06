import React from "react";
import { Link } from "react-router-dom";
import "./PetCard.css";

function PetCard({ pet }) {
  return (
    <div className="pet-card">
      <img src={pet.image} alt={pet.name} />
      <div className="pet-card-content">
        <h3>{pet.name}</h3>
        <p><strong>Breed:</strong> {pet.breed}</p>
        <p><strong>Age:</strong> {pet.age} years</p>
        <span className="badge">{pet.vaccinated ? "Vaccinated ✅" : "Not Vaccinated ❌"}</span>
        <Link to={`/pet/${pet.id}`} className="view-btn">View Details</Link>
      </div>
    </div>
  );
}

export default PetCard;
