import { useState } from "react";
import { FaPlay, FaPlus } from "react-icons/fa";
import "./MovieRow.css";

const MovieRows = [
    {
        category: "Top Movies",
        movies: [
            {
                id: 1,
                title: "Shadow Realm",
                rank: "#1 in India",
                year: 2024,
                duration: "2h 30min",
                rating: "U/A 13+",
                badge: "NEW MOVIE",
                languages: "Hindi | Tamil | Telugu",
                description: "A lone warrior enters the shadow realm to rescue his people from an ancient evil that has plagued their land for centuries...",
                img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400"
            },
            {
                id: 2,
                title: "Ocean's Deep",
                rank: "#2 in India",
                year: 2024,
                duration: "2h 10min",
                rating: "U/A 16+",
                badge: "TRENDING",
                languages: "English | Hindi",
                description: "A marine biologist discovers a terrifying species deep in the ocean that threatens all life on the surface...",
                img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400"
            },
            {
                id: 3,
                title: "Neon City",
                rank: "#3 in India",
                year: 2024,
                duration: "1h 55min",
                rating: "U/A 13+",
                badge: "",
                languages: "English | Japanese",
                description: "In a dystopian future, a rebel hacker fights to bring down a corrupt megacorporation controlling all of humanity...",
                img: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400"
            },
            {
                id: 4,
                title: "Desert Storm",
                rank: "#4 in India",
                year: 2024,
                duration: "2h 05min",
                rating: "U/A 13+",
                badge: "NEW MOVIE",
                languages: "Arabic | English | Hindi",
                description: "Stranded in the Sahara, a group of survivors must cross 500 miles of deadly desert to reach civilization...",
                img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400"
            },
            {
                id: 5,
                title: "Frozen Peak",
                rank: "#5 in India",
                year: 2024,
                duration: "2h 20min",
                rating: "U/A 16+",
                badge: "TRENDING",
                languages: "English | Norwegian",
                description: "A mountaineer attempts the impossible — a solo winter ascent of the world's deadliest peak...",
                img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400"
            },
            {
                id: 6,
                title: "Dark Forest",
                rank: "#6 in India",
                year: 2024,
                duration: "1h 45min",
                rating: "A",
                badge: "",
                languages: "English | German",
                description: "A family moves to a remote cabin only to discover the surrounding forest holds a terrifying ancient secret...",
                img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400"
            },
        ]
    },
    {
        category: "Recently Added",
        movies: [
            {
                id: 7,
                title: "Galaxy War",
                rank: "#1 in Sci-Fi",
                year: 2025,
                duration: "2h 45min",
                rating: "U/A 13+",
                badge: "TRENDING",
                languages: "English | Hindi",
                description: "Two civilizations from opposite ends of the galaxy clash in an epic war that will determine the fate of the universe...",
                img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400"
            },
            {
                id: 8,
                title: "Last City",
                rank: "#2 in Drama",
                year: 2025,
                duration: "2h 00min",
                rating: "U/A 16+",
                badge: "TRENDING",
                languages: "English | Spanish",
                description: "After a catastrophic virus wipes out civilization, the last survivors fight to rebuild humanity in the ruins...",
                img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400"
            },
            {
                id: 9,
                title: "Thunder Blade",
                rank: "#3 in Fantasy",
                year: 2025,
                duration: "2h 15min",
                rating: "U/A 13+",
                badge: "TRENDING",
                languages: "Hindi | Tamil | Telugu",
                description: "A legendary sword with the power of thunder is discovered by a young farmer who must save his kingdom...",
                img: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400"
            },
            {
                id: 10,
                title: "Silent Wave",
                rank: "#4 in Thriller",
                year: 2025,
                duration: "1h 50min",
                rating: "U/A 13+",
                badge: "NEW MOVIE",
                languages: "English | Korean",
                description: "A deaf musician uncovers a government conspiracy after witnessing a murder no one believes happened...",
                img: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400"
            },
            {
                id: 11,
                title: "Red Horizon",
                rank: "#5 in Action",
                year: 2025,
                duration: "2h 10min",
                rating: "A",
                badge: "",
                languages: "English | Hindi",
                description: "A retired spy is pulled back into action when his daughter is kidnapped by a ruthless syndicate...",
                img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400"
            },
            {
                id: 12,
                title: "Iron Fist",
                rank: "#6 in Action",
                year: 2025,
                duration: "2h 30min",
                rating: "U/A 16+",
                badge: "NEW MOVIE",
                languages: "English | Hindi",
                description: "An underground fighter rises through the ranks to challenge the world champion in a brutal tournament...",
                img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400"
            },
        ]
    },
    {
        category: "Movies in English",
        movies: [
            {
                id: 13,
                title: "Shadow Realm",
                rank: "#1 in Action",
                year: 2024,
                duration: "2h 30min",
                rating: "U/A 13+",
                badge: "NEW MOVIE",
                languages: "English",
                description: "A lone warrior enters the shadow realm to rescue his people...",
                img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400"
            },
            {
                id: 14,
                title: "Neon City",
                rank: "#2 in Sci-Fi",
                year: 2024,
                duration: "1h 55min",
                rating: "U/A 13+",
                badge: "",
                languages: "English",
                description: "In a dystopian future, a rebel hacker fights to bring down a corrupt megacorporation...",
                img: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400"
            },
            {
                id: 15,
                title: "Ocean's Deep",
                rank: "#3 in Thriller",
                year: 2024,
                duration: "2h 10min",
                rating: "U/A 16+",
                badge: "TRENDING",
                languages: "English",
                description: "A marine biologist discovers a terrifying species deep in the ocean...",
                img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400"
            },
            {
                id: 16,
                title: "Silent Wave",
                rank: "#4 in Thriller",
                year: 2025,
                duration: "1h 50min",
                rating: "U/A 13+",
                badge: "",
                languages: "English",
                description: "A deaf musician uncovers a government conspiracy after witnessing a murder...",
                img: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400"
            },
            {
                id: 17,
                title: "Galaxy War",
                rank: "#5 in Sci-Fi",
                year: 2025,
                duration: "2h 45min",
                rating: "U/A 13+",
                badge: "TRENDING",
                languages: "English",
                description: "Two civilizations from opposite ends of the galaxy clash in an epic war...",
                img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400"
            },
            {
                id: 18,
                title: "Last City",
                rank: "#6 in Drama",
                year: 2025,
                duration: "2h 00min",
                rating: "U/A 16+",
                badge: "",
                languages: "English",
                description: "After a catastrophic virus wipes out civilization, survivors fight to rebuild...",
                img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400"
            },
        ]
    }
];

export const movieRows = [
    ...MovieRows
];

const MovieRow = () => {
    const [hoveredMovie, setHoveredMovie] = useState(null);

    return (
        <div className="movie-rows-container">
            {movieRows.map((row) => (
                <div key={row.category} className="movie-row">

                    {/* Row Header */}
                    <div className="row-header">
                        <h2>{row.category}</h2>
                        <span className="see-more">See more &gt;</span>
                    </div>

                    {/* Movie Cards */}
                    <div className="movies-scroll">
                        {row.movies.map((movie) => (
                            <div
                                key={movie.id}
                                className="movie-card"
                                onMouseEnter={() => setHoveredMovie(movie.id)}
                                onMouseLeave={() => setHoveredMovie(null)}
                            >
                                {/* Badge */}
                                {movie.badge && (
                                    <span className="movie-badge">{movie.badge}</span>
                                )}

                                {/* Poster */}
                                <img src={movie.img} alt={movie.title} />

                                {/* Hover Popup */}
                                {hoveredMovie === movie.id && (
                                    <div className="hover-card">

                                        {/* Top Image */}
                                        <div className="hover-img-wrapper">
                                            <img src={movie.img} alt={movie.title} className="hover-img" />
                                            <span className="prime-logo">prime</span>
                                            <p className="hover-languages">{movie.languages}</p>
                                        </div>

                                        {/* Info */}
                                        <div className="hover-info">
                                            <h3>{movie.title}</h3>
                                            <p className="hover-rank">{movie.rank}</p>

                                            {/* Buttons */}
                                            <div className="hover-buttons">
                                                <button className="hover-btn-play"><FaPlay size={14} /></button>
                                                <button className="hover-btn-add"><FaPlus size={14} /></button>
                                            </div>

                                            {/* Membership */}
                                            <p className="hover-membership">🎁 Watch with a Prime membership</p>

                                            {/* Meta */}
                                            <div className="hover-meta">
                                                {movie.badge && <span className="meta-badge">{movie.badge}</span>}
                                                <span>{movie.year}</span>
                                                <span>{movie.duration}</span>
                                                <span className="meta-rating">{movie.rating}</span>
                                            </div>

                                            {/* Subtitle icon */}
                                            <div className="hover-subtitle-icon">⬛</div>

                                            {/* Description */}
                                            <p className="hover-desc">{movie.description}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MovieRow;