import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
    const [error, setError] = useState(null);
    const [value, setValue] = useState(() => {
        try {
            const storedValue = window.localStorage.getItem(key);
            return storedValue ? JSON.parse(storedValue) : initialValue;
        } catch (error) {
            setError(error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Unable to save ${key} to localStorage`, error);
        }
    }, [key, value]);

    return [value, setValue, error];
}
export default useLocalStorage;
