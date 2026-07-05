import { Link } from "react-router-dom";

function SignUp() { 
    return (
        <div className="auth-page">
            <h2>Sign Up</h2>
            <form>
                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input type="text" id="username" />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" />
                </div>
                <button className="primary-button" type="submit">Sign Up</button>
            </form>
            <p className="auth-helper">
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
}
export default SignUp;
