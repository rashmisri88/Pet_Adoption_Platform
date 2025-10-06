import React, { useState, useEffect } from "react"; 
import { useNavigate } from "react-router-dom";
import "./BrowsePets.css";

export default function BrowsePets() {
  const [pets, setPets] = useState([]);
  const [search, setSearch] = useState("");
  const [expandedPet, setExpandedPet] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/pets") // ✅ matches backend
      .then(res => res.json())
      .then(data => {
        console.log("Fetched pets:", data); // ✅ debug log
        setPets(data);
      })
      .catch(err => console.error("Error fetching pets:", err));
  }, []);

  const handleSearch = (e) => setSearch(e.target.value);

  const filteredPets = pets.filter((pet) =>
    pet.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleViewDetails = (id) => {
    setExpandedPet(expandedPet === id ? null : id);
  };

  const handleAdopt = (pet) => {
    localStorage.setItem("selectedPet", JSON.stringify(pet));
    navigate("/adoption-form");
  };

  return (
    <div className="browse-pets">
      <h2>🐾 Browse Pets</h2>
      <input
        type="text"
        placeholder="Search pets..."
        value={search}
        onChange={handleSearch}
        className="search-bar"
      />
      <div className="pet-grid">
        {filteredPets.length === 0 ? (
          <p>No pets available.</p>
        ) : (
          filteredPets.map((pet) => (
            <div key={pet._id} className="pet-card">
              <img 
                src={pet.image || "https://placedog.net/400/300"} 
                alt={pet.name} 
                className="pet-img" 
              />
              <h3>{pet.name}</h3>
              {/* ✅ Safe age display */}
              <p>{pet.age ? `${pet.age} years old` : "Age not specified"}</p>
              
              {expandedPet === pet._id && (
                <div className="pet-details">
                  <p><b>Breed:</b> {pet.breed || "Unknown"}</p>
                  <p><b>Location:</b> {pet.location || "Unknown"}</p>
                  <p><b>Vaccinated:</b> {pet.vaccinated ? "Yes" : "No"}</p>
                  <p><b>About:</b> {pet.description || "No description"}</p>
                </div>
              )}
              <div className="pet-actions">
                <button onClick={() => handleViewDetails(pet._id)}>
                  {expandedPet === pet._id ? "Hide Details" : "View Details"}
                </button>
                <button className="adopt-btn" onClick={() => handleAdopt(pet)}>
                  Adopt Me
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
