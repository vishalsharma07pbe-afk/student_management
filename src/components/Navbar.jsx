import { NavLink } from "react-router-dom";
import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";
import LoginContext from "../context/LoginContext";


function Navbar() {
    const { darkMode, toggleTheme } = useContext(ThemeContext);
    const { isLoggedIn, setIsLoggedIn } = useContext(LoginContext);

    const onLogout = () => {
        setIsLoggedIn(false);
    }

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <NavLink to="/">Student Management</NavLink>
            </div>

            <ul className="nav-links">
                <li>
                    <NavLink to="/">Dashboard</NavLink>
                </li>
                <li>
                    <NavLink to="/students">Students</NavLink>
                </li>
                {isLoggedIn ? (
                    <li>
                        <button className="nav-button" type="button" onClick={onLogout}>Logout</button>
                    </li>
                ) : (
                    <>
                        <li>
                            <NavLink to="/login">Login</NavLink>
                        </li>
                        <li>
                            <NavLink to="/signup">Sign Up</NavLink>
                        </li>
                    </>
                )}   
                <li>
                    <button className="theme-button" type="button" onClick={toggleTheme}>
                        {darkMode ? "Light Mode" : "Dark Mode"}
                    </button>
                </li>
            </ul>
        </nav>
    );
}
export default Navbar;
