import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} PetAdopt | Made with ❤️</p>
    </footer>
  );
};

export default Footer;
