import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about">
      <h2>About PetAdopt</h2>
      <p>We are dedicated to connecting loving homes with pets in need.</p>

      <h3>Our Mission</h3>
      <p>To promote adoption and reduce stray animals by creating awareness.</p>

      <h3>Our Vision</h3>
      <p>A world where every pet has a safe and loving home.</p>

      <h3>Adoption Process</h3>
      <ol>
        <li>Browse pets</li>
        <li>Choose your pet</li>
        <li>Fill out adoption form</li>
        <li>Get approval and welcome your new friend!</li>
      </ol>
    </div>
  );
};

export default About;
