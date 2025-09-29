import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
    const [value, setValue] = useState<T | null>(null);

    useEffect(() => {
        try {
            const item = localStorage.getItem(key);
            setValue(item ? JSON.parse(item) : initialValue);
        } catch (err) {
            console.warn(`Error reading localStorage key "${key}"`, err);
            setValue(initialValue);
        }
    }, [key]);

    useEffect(() => {
        if (value !== null) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch (err) {
                console.warn(`Error setting localStorage key "${key}"`, err);
            }
        }
    }, [key, value]);

    return [value, setValue] as const;
}
