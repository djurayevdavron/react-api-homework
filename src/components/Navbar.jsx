import "../styles/navbar.css";
import Clock from "./Clock";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <h1>React API Homework</h1>
      <div className="nav-right">
        <Clock />
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </nav>
  );
}
export default Navbar;