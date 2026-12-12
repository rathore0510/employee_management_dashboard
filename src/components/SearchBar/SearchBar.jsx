import React from "react";
import "../../components/components.css";

function SearchBar({ value, onChange, placeholder = "Search..." }) {
    return (
        <input
            className="search-input"
            type="search"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
        />
    );
}

export default SearchBar;
