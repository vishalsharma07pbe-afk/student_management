import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import LoginContext from "../context/LoginContext";

function Login() {
    const navigate = useNavigate();
    const { setIsLoggedIn } = useContext(LoginContext);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoggedIn(true);
        navigate("/students", { replace: true });
    };

    return (
        <div className="auth-page">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input type="text" id="username" />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" />
                </div>
                <button className="primary-button" type="submit">Login</button>
            </form>
        </div>
    );
}
export default Login;
