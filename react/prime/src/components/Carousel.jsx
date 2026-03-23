import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaStar, FaPlus } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import "./Carousel.css";

const slides = [
    {
        id: 1,
        title: "SHADOW REALM",
        rating: "8.5/10",
        rank: "#1 in Action Movies",
        languages: "English | Hindi | Tamil",
        description: "A lone warrior enters the shadow realm to rescue his people from an ancient evil that has plagued their land for centuries...",
        bg: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600"
    },
    {
        id: 2,
        title: "OCEAN'S DEEP",
        rating: "7.9/10",
        rank: "#3 in Thriller",
        languages: "English | French",
        description: "A marine biologist discovers a terrifying species deep in the ocean that threatens all life on the surface...",
        bg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600"
    },
    {
        id: 3,
        title: "NEON CITY",
        rating: "8.1/10",
        rank: "#2 in Sci-Fi",
        languages: "English | Japanese",
        description: "In a dystopian future, a rebel hacker fights to bring down a corrupt megacorporation controlling all of humanity...",
        bg: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1600"
    },
    {
        id: 4,
        title: "DESERT STORM",
        rating: "7.5/10",
        rank: "#5 in Adventure",
        languages: "Arabic | English | Hindi",
        description: "Stranded in the Sahara, a group of survivors must cross 500 miles of deadly desert to reach civilization...",
        bg: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1600"
    },
    {
        id: 5,
        title: "FROZEN PEAK",
        rating: "8.3/10",
        rank: "#1 in Drama",
        languages: "English | Norwegian",
        description: "A mountaineer attempts the impossible — a solo winter ascent of the world's deadliest peak...",
        bg: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
    },
    {
        id: 6,
        title: "DARK FOREST",
        rating: "7.7/10",
        rank: "#4 in Horror",
        languages: "English | German",
        description: "A family moves to a remote cabin only to discover the surrounding forest holds a terrifying ancient secret...",
        bg: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600"
    },
    {
        id: 7,
        title: "GALAXY WAR",
        rating: "8.7/10",
        rank: "#1 in Sci-Fi",
        languages: "English | Hindi",
        description: "Two civilizations from opposite ends of the galaxy clash in an epic war that will determine the fate of the universe...",
        bg: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600"
    },
    {
        id: 8,
        title: "LAST CITY",
        rating: "8.0/10",
        rank: "#2 in Post-Apocalyptic",
        languages: "English | Spanish",
        description: "After a catastrophic virus wipes out civilization, the last survivors fight to rebuild humanity in the ruins...",
        bg: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600"
    },
    {
        id: 9,
        title: "THUNDER BLADE",
        rating: "7.8/10",
        rank: "#3 in Fantasy",
        languages: "Hindi | Tamil | Telugu",
        description: "A legendary sword with the power of thunder is discovered by a young farmer who must save his kingdom...",
        bg: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1600"
    },
    {
        id: 10,
        title: "SILENT WAVE",
        rating: "8.2/10",
        rank: "#2 in Thriller",
        languages: "English | Korean",
        description: "A deaf musician uncovers a government conspiracy after witnessing a murder no one believes happened...",
        bg: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1600"
    },
];

const Carousel = () => {
    const [current, setCurrent] = useState(0);

    const prev = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);
    const next = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);

    const slide = slides[current];

    return (
        <div className="carousel-container" style={{ backgroundImage: `url(${slide.bg})` }}>
            
            {/* Gradient overlay */}
            <div className="carousel-overlay" />

            {/* Left Arrow */}
            <button className="carousel-arrow left" onClick={prev}>
                <FaChevronLeft />
            </button>

            {/* Content */}
            <div className="carousel-content">
                <div className="carousel-rating">
                    <FaStar color="#f5c518" />
                    <span className="imdb-badge">IMDb {slide.rating}</span>
                </div>

                <h1 className="carousel-title">{slide.title}</h1>

                <p className="carousel-languages">{slide.languages}</p>
                <p className="carousel-rank">{slide.rank}</p>
                <p className="carousel-desc">{slide.description}</p>

                <div className="carousel-buttons">
                    <button className="btn-watch">Join Prime<br />Watch now</button>
                    <button className="btn-icon"><FaPlus /></button>
                    <button className="btn-icon"><IoInformationCircleOutline size={22} /></button>
                </div>

                <p className="carousel-membership">🎁 Watch with a Prime membership</p>
            </div>

            {/* Right Arrow */}
            <button className="carousel-arrow right" onClick={next}>
                <FaChevronRight />
            </button>

            {/* Dots */}
            <div className="carousel-dots">
                {slides.map((_, i) => (
                    <span
                        key={i}
                        className={`dot ${i === current ? "active" : ""}`}
                        onClick={() => setCurrent(i)}
                    />
                ))}
            </div>

        </div>
    );
};

export default Carousel;