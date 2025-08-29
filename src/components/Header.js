import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={{ padding: "15px", background: "#222", color: "white" }}>
      <h2>TechSavv</h2>
      <nav style={{ marginTop: "10px" }}>
        <Link to="/" style={{ margin: "0 10px", color: "white" }}>Home</Link>|{" "}
        <Link to="/products" style={{ margin: "0 10px", color: "white" }}>Products</Link> |{" "}
        <Link to="/blog" style={{ margin: "0 10px", color: "white" }}>Blog</Link>
        <Link to="/about" style={{ margin: "0 10px", color: "white" }}>About</Link>
        <Link to="/contact" style={{ margin: "0 10px", color: "white" }}>Contact</Link>
      </nav>
    </header>
    
  );
}

export default Header;
