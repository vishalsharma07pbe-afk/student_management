import { useEffect } from "react";
import ThemeContext from "../context/ThemeContext";
import useLocalStorage from "../hooks/useLocalStorage";
import useTheme from "../hooks/useTheme";

function ThemeProvider({ children }) {
    const [savedTheme, setSavedTheme] = useLocalStorage("theme", "light");
    const { theme, toggleTheme, setTheme } = useTheme(savedTheme);
    const darkMode = theme === "dark";

    useEffect(() => {
        setSavedTheme(theme);
    }, [setSavedTheme, theme]);

    const setDarkMode = (value) => {
        setTheme(value ? "dark" : "light");
    };

    return (
        <ThemeContext.Provider value={{ darkMode, setDarkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );  
}
export default ThemeProvider;
