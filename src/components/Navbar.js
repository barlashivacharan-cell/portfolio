import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="nav">
      <h2 className="logo">MyPortfolio</h2>
      <div>
        <NavLink to="/" className="link">Home</NavLink>
        <NavLink to="/projects" className="link">Projects</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;