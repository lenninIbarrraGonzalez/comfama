import { useState, useEffect } from 'react';

/**
 * Custom hook para implementar debounce
 * @param value - El valor a debounce
 * @param delay - El delay en milisegundos (por defecto 700ms)
 * @returns El valor debounced
 */
export const useDebounce = <T>(value: T, delay: number = 700): T => {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
};
