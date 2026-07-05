import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="route-card not-found">
            <h2>404 - Not Found</h2>
            <p>The page you are looking for does not exist.</p>
            <Link className="primary-link" to="/">Go to Dashboard</Link>
        </div>
    );
}
export default NotFound;
