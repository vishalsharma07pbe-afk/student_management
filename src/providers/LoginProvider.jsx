import LoginContext from "../context/LoginContext";
import useLocalStorage from "../hooks/useLocalStorage";

function LoginProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useLocalStorage("isLoggedIn", false);

    return (
        <LoginContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
            {children}
        </LoginContext.Provider>
    );
}

export default LoginProvider;
