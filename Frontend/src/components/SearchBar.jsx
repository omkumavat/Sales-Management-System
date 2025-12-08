import { useState, useEffect } from "react";

const SearchBar = ({ onSearch, className }) => {
    const [value, setValue] = useState("");

    // Debounce: wait 300ms after user stops typing
    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(value);
        }, 300);

        return () => clearTimeout(timer);
    }, [value]);

    return (
        <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Name, Phone no."
            className={className}
        />
    );
};

export default SearchBar;
