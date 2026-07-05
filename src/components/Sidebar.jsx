import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <div className="sidebar">
            <div className="sidebar-profile">
                <img src="https://img.icons8.com/ios-filled/50/000000/user.png" alt="User Icon" />
                <div>
                    <strong>Admin Panel</strong>
                    <span>Student workspace</span>
                </div>
            </div>

            <ul>
                <li>
                    <NavLink to="/">Dashboard</NavLink>
                </li>
                <li>
                    <NavLink to="/students">Students</NavLink>
                </li>
                <li>
                    <NavLink to="/login">Login</NavLink>
                </li>
                <li>
                    <NavLink to="/signup">Sign Up</NavLink>
                </li>
            </ul>
        </div>  
    )
}
export default Sidebar;
