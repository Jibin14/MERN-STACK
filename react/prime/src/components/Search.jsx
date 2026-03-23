import { useState, useEffect, useRef } from "react";
import { FaSearch } from "react-icons/fa";
import "./Search.css";

import { movieRows } from "../components/MovieRow";
import { tvRows } from "../components/Tvshow";
import { animeRows } from "../components/Anime";

const getAllSuggestions = () => {
    const allRows = [...movieRows, ...tvRows, ...animeRows];
    const suggestions = [];
    allRows.forEach((row) => {
        row.movies.forEach((item) => {
            if (!suggestions.find((s) => s.title === item.title)) {
                suggestions.push({
                    title: item.title,
                    type: row.category,
                    img: item.img
                });
            }
        });
    });
    return suggestions;
};

const suggestions = getAllSuggestions();

const Search = ({ onClose }) => {
    const [query, setQuery] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);
    const containerRef = useRef(null);

    // ✅ Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                onClose();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [onClose]);

    // ✅ Close on Escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleEsc);
        return () => document.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    const filtered = suggestions.filter((s) =>
        s.title.toLowerCase().includes(query.toLowerCase())
    );

    const handleClear = () => {
        setQuery("");
        setShowDropdown(false);
    };

    const handleSelect = (item) => {
        setQuery(item.title);
        setShowDropdown(false);
    };

    return (
        <div className="search-page">
            <div className="search-overlay">
                <div className="search-bar-container" ref={containerRef}>

                    {/* Search Bar */}
                    <div className="search-bar">
                        <FaSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search"
                            value={query}
                            autoFocus
                            onChange={(e) => {
                                setQuery(e.target.value);
                                setShowDropdown(true);
                            }}
                            onFocus={() => setShowDropdown(true)}
                        />
                        {query && (
                            <span className="search-clear" onClick={handleClear}>
                                Clear
                            </span>
                        )}
                    </div>

                    {/* Dropdown */}
                    {showDropdown && query && filtered.length > 0 && (
                        <div className="search-dropdown">
                            {filtered.map((item, index) => (
                                <div
                                    key={index}
                                    className="search-suggestion"
                                    onClick={() => handleSelect(item)}
                                >
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="suggestion-img"
                                    />
                                    <div className="suggestion-info">
                                        <span className="suggestion-title">{item.title}</span>
                                        <span className="suggestion-type">{item.type}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* No results */}
                    {showDropdown && query && filtered.length === 0 && (
                        <div className="search-no-results">
                            <p>No results found for "<span>{query}</span>"</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Search;