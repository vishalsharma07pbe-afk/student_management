import { useState } from "react";

function useTheme(initialValue = "light") {
    const [theme, setTheme] = useState(initialValue);

    const toggleTheme = () => {
        setTheme(prev => prev === "light" ? "dark" : "light");
    };

    return { theme, toggleTheme, setTheme };
}
export default useTheme;
