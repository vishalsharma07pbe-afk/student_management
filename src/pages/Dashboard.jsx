import { Link } from "react-router-dom";

function Dashboard() {
    return (
        <section className="dashboard-page">
            <div className="app-header">
                <div>
                    <h1>Student Management System</h1>
                    <p>Practice React Router with pages, layouts, links, and nested routes.</p>
                </div>
                <Link className="primary-link" to="/students">Manage Students</Link>
            </div>

            <div className="dashboard-grid">
                <div className="route-card">
                    <h2>Dashboard Route</h2>
                    <p>This page is rendered at the <span>/</span> route.</p>
                </div>

                <div className="route-card">
                    <h2>Students Route</h2>
                    <p>The student CRUD screen is rendered at the <span>/students</span> route.</p>
                </div>

                <div className="route-card">
                    <h2>Auth Routes</h2>
                    <p>Login and sign up pages are rendered at <span>/login</span> and <span>/signup</span>.</p>
                </div>
            </div>
        </section>
    );
}

export default Dashboard;
