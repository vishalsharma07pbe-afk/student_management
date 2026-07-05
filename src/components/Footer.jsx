import { Link } from "react-router-dom";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="app-footer">
            <div className="footer-brand">
                <h3>Student Management</h3>
                <p>Simple tools to organize students, courses, and records.</p>
            </div>

            <div className="footer-links">
                <Link to="/">Dashboard</Link>
                <Link to="/students">Students</Link>
                <Link to="/login">Login</Link>
                <Link to="/signup">Sign Up</Link>
            </div>

            <div className="footer-social">
                <span>Follow us</span>
                <div className="social-links">
                    <a href="#">Facebook</a>
                    <a href="#">Instagram</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">Twitter</a>
                </div>
            </div>

            <p className="footer-copy">© {currentYear} Student Management. All rights reserved.</p>
        </footer>
    );
}

export default Footer;
