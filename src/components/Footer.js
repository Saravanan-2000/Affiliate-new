import React from "react";

function Footer() {
  return (
    <footer style={{ padding: "15px", marginTop: "30px", background: "#222", color: "white", textAlign: "center" }}>
      <p>© {new Date().getFullYear()} TechSavv | All rights reserved.</p>
    </footer>
  );
}

export default Footer;
