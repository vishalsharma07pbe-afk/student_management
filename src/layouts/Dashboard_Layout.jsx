import { Outlet } from "react-router-dom";
import { useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
    const [isSidebarVisible, setIsSidebarVisible] = useState(true);

    return (
        <>
            <div className="app-container">
                <Navbar />
                <div className={isSidebarVisible ? "dashboard-shell" : "dashboard-shell sidebar-hidden"}>
                    <main className="page-content">
                        <Outlet />
                    </main>
                    <aside className={isSidebarVisible ? "side-panel" : "side-panel collapsed"}>
                        <button
                            className="sidebar-toggle"
                            type="button"
                            aria-label={isSidebarVisible ? "Collapse side panel" : "Expand side panel"}
                            onClick={() => setIsSidebarVisible(!isSidebarVisible)}
                        >
                            {isSidebarVisible ? ">" : "<"}
                        </button>
                        {isSidebarVisible && <Sidebar />}
                    </aside>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default DashboardLayout;
