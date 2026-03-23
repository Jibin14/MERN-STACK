import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaStar, FaPlus, FaPlay } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import "./Tvshow.css";
import { Container } from "react-bootstrap";

const slides = [
    {
    id: 1,
    title: "DARK EMPIRE",
    rating: "9.1/10",
    rank: "#1 in Sci-Fi Shows",
    languages: "English | Hindi | Tamil",
    description: "In a galaxy ruled by a tyrannical empire, a small group of rebels fight to restore freedom and justice to billions...",
    bg: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600"
},
{
    id: 2,
    title: "BLOOD THRONE",
    rating: "8.9/10",
    rank: "#2 in Drama Series",
    languages: "English | Hindi",
    description: "Five powerful families battle for control of a kingdom where loyalty is the rarest currency and betrayal is the only constant...",
    bg: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1600"
},
{
    id: 3,
    title: "NEON NIGHTS",
    rating: "8.6/10",
    rank: "#3 in Crime Thriller",
    languages: "English | Japanese",
    description: "A detective navigates the neon-lit underworld of a futuristic city where crime and technology are dangerously intertwined...",
    bg: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1600"
},
{
    id: 4,
    title: "WILD EARTH",
    rating: "8.4/10",
    rank: "#4 in Documentary",
    languages: "English | Hindi | Malayalam",
    description: "An breathtaking journey across the most remote corners of our planet revealing nature's most extraordinary secrets...",
    bg: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1600"
},
{
    id: 5,
    title: "SHADOW AGENTS",
    rating: "8.7/10",
    rank: "#1 in Action Series",
    languages: "English | Hindi | Telugu",
    description: "An elite team of covert operatives runs missions that governments deny and history will never record...",
    bg: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600"
},
{
    id: 6,
    title: "MIND GAME",
    rating: "8.3/10",
    rank: "#2 in Psychological Thriller",
    languages: "English | Korean",
    description: "A brilliant psychologist finds herself trapped inside a mind-bending conspiracy where nothing is real and no one can be trusted...",
    bg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600"
},
{
    id: 7,
    title: "IRON COAST",
    rating: "8.5/10",
    rank: "#3 in Action Series",
    languages: "English | Spanish",
    description: "A retired navy commander is forced back into action when a deadly weapon threatens to sink an entire coastal nation...",
    bg: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1600"
},
{
    id: 8,
    title: "LOST SIGNAL",
    rating: "8.8/10",
    rank: "#1 in Mystery Series",
    languages: "English | Hindi",
    description: "When a remote mountain town loses all contact with the outside world, its residents uncover a terrifying truth buried beneath it...",
    bg: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600"
},
{
    id: 9,
    title: "CYBER HUNT",
    rating: "8.2/10",
    rank: "#2 in Sci-Fi Series",
    languages: "English | Tamil | Telugu",
    description: "A young hacker is recruited by a secret agency to track down a rogue AI that has gained control of the world's financial systems...",
    bg: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600"
},
{
    id: 10,
    title: "FROZEN NORTH",
    rating: "8.6/10",
    rank: "#2 in Drama Series",
    languages: "English | Norwegian",
    description: "A small arctic community is torn apart when a mysterious stranger arrives carrying secrets that could destroy everything they know...",
    bg: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
},
];



const TvRows = [
   {
    category: "Top TV Shows",
    movies: [
        {
            id: 1,
            title: "Dark Empire",
            rank: "#1 in India",
            year: 2024,
            duration: "S1 • 8 Episodes",
            rating: "U/A 16+",
            badge: "NEW SERIES",
            languages: "English | Hindi | Tamil",
            description: "In a galaxy ruled by a tyrannical empire, a small group of rebels fight to restore freedom and justice to billions...",
            img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400"
        },
        {
            id: 2,
            title: "Blood Throne",
            rank: "#2 in India",
            year: 2024,
            duration: "S2 • 10 Episodes",
            rating: "U/A 16+",
            badge: "TRENDING",
            languages: "English | Hindi",
            description: "Five powerful families battle for control of a kingdom where loyalty is the rarest currency and betrayal is the only constant...",
            img: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400"
        },
        {
            id: 3,
            title: "Neon Nights",
            rank: "#3 in India",
            year: 2024,
            duration: "S1 • 6 Episodes",
            rating: "U/A 13+",
            badge: "",
            languages: "English | Japanese",
            description: "A detective navigates the neon-lit underworld of a futuristic city where crime and technology are dangerously intertwined...",
            img: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400"
        },
        {
            id: 4,
            title: "Wild Earth",
            rank: "#4 in India",
            year: 2024,
            duration: "S3 • 12 Episodes",
            rating: "U/A 13+",
            badge: "NEW SERIES",
            languages: "English | Hindi | Malayalam",
            description: "A breathtaking journey across the most remote corners of our planet revealing nature's most extraordinary secrets...",
            img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400"
        },
        {
            id: 5,
            title: "Shadow Agents",
            rank: "#5 in India",
            year: 2024,
            duration: "S2 • 8 Episodes",
            rating: "U/A 16+",
            badge: "TRENDING",
            languages: "English | Hindi | Telugu",
            description: "An elite team of covert operatives runs missions that governments deny and history will never record...",
            img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400"
        },
        {
            id: 6,
            title: "Mind Game",
            rank: "#6 in India",
            year: 2024,
            duration: "S1 • 9 Episodes",
            rating: "A",
            badge: "",
            languages: "English | Korean",
            description: "A brilliant psychologist finds herself trapped inside a mind-bending conspiracy where nothing is real and no one can be trusted...",
            img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400"
        },
    ]
},
{
    category: "Recently Added",
    movies: [
        {
            id: 7,
            title: "Lost Signal",
            rank: "#1 in Mystery",
            year: 2025,
            duration: "S1 • 7 Episodes",
            rating: "U/A 13+",
            badge: "TRENDING",
            languages: "English | Hindi",
            description: "When a remote mountain town loses all contact with the outside world, its residents uncover a terrifying truth buried beneath it...",
            img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400"
        },
        {
            id: 8,
            title: "Cyber Hunt",
            rank: "#2 in Sci-Fi",
            year: 2025,
            duration: "S1 • 10 Episodes",
            rating: "U/A 16+",
            badge: "TRENDING",
            languages: "English | Tamil | Telugu",
            description: "A young hacker is recruited by a secret agency to track down a rogue AI that has gained control of the world's financial systems...",
            img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400"
        },
        {
            id: 9,
            title: "Frozen North",
            rank: "#3 in Drama",
            year: 2025,
            duration: "S2 • 8 Episodes",
            rating: "U/A 13+",
            badge: "TRENDING",
            languages: "English | Norwegian",
            description: "A small arctic community is torn apart when a mysterious stranger arrives carrying secrets that could destroy everything they know...",
            img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400"
        },
        {
            id: 10,
            title: "Iron Coast",
            rank: "#4 in Action",
            year: 2025,
            duration: "S1 • 6 Episodes",
            rating: "U/A 13+",
            badge: "NEW SERIES",
            languages: "English | Spanish",
            description: "A retired navy commander is forced back into action when a deadly weapon threatens to sink an entire coastal nation...",
            img: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400"
        },
        {
            id: 11,
            title: "The Last Code",
            rank: "#5 in Thriller",
            year: 2025,
            duration: "S1 • 5 Episodes",
            rating: "U/A 16+",
            badge: "",
            languages: "English | Hindi",
            description: "A cryptographer discovers a hidden message inside a global broadcast that could expose the world's most powerful secret society...",
            img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400"
        },
        {
            id: 12,
            title: "Storm Valley",
            rank: "#6 in Drama",
            year: 2025,
            duration: "S3 • 12 Episodes",
            rating: "U/A 13+",
            badge: "NEW SERIES",
            languages: "English | Hindi",
            description: "A family torn apart by tragedy reunites in a storm-prone valley only to face a danger far greater than nature itself...",
            img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400"
        },
    ]
},
{
    category: "Shows in English",
    movies: [
        {
            id: 13,
            title: "Dark Empire",
            rank: "#1 in Sci-Fi",
            year: 2024,
            duration: "S1 • 8 Episodes",
            rating: "U/A 16+",
            badge: "NEW SERIES",
            languages: "English",
            description: "In a galaxy ruled by a tyrannical empire, a small group of rebels fight to restore freedom...",
            img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400"
        },
        {
            id: 14,
            title: "Neon Nights",
            rank: "#2 in Crime",
            year: 2024,
            duration: "S1 • 6 Episodes",
            rating: "U/A 13+",
            badge: "",
            languages: "English",
            description: "A detective navigates the neon-lit underworld of a futuristic city where crime and technology collide...",
            img: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400"
        },
        {
            id: 15,
            title: "Mind Game",
            rank: "#3 in Thriller",
            year: 2024,
            duration: "S1 • 9 Episodes",
            rating: "A",
            badge: "TRENDING",
            languages: "English",
            description: "A brilliant psychologist finds herself trapped inside a mind-bending conspiracy where nothing is real...",
            img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400"
        },
        {
            id: 16,
            title: "Lost Signal",
            rank: "#4 in Mystery",
            year: 2025,
            duration: "S1 • 7 Episodes",
            rating: "U/A 13+",
            badge: "",
            languages: "English",
            description: "When a remote mountain town loses all contact with the outside world, a terrifying truth is uncovered...",
            img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400"
        },
        {
            id: 17,
            title: "Cyber Hunt",
            rank: "#5 in Sci-Fi",
            year: 2025,
            duration: "S1 • 10 Episodes",
            rating: "U/A 16+",
            badge: "TRENDING",
            languages: "English",
            description: "A young hacker is recruited by a secret agency to track down a rogue AI threatening the financial world...",
            img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400"
        },
        {
            id: 18,
            title: "Frozen North",
            rank: "#6 in Drama",
            year: 2025,
            duration: "S2 • 8 Episodes",
            rating: "U/A 13+",
            badge: "",
            languages: "English",
            description: "A small arctic community is torn apart when a mysterious stranger arrives with secrets that could destroy them all...",
            img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400"
        },
    ]
},
];
export const tvRows = [
    ...TvRows
];
const Tvshow = () => {
    const [current, setCurrent] = useState(0);

    const prev = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);
    const next = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);

    const slide = slides[current];


    const [hoveredMovie, setHoveredMovie] = useState(null);






    return (
        <>
            <Container fluid>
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
            </Container>



            <Container fluid>
                <div className="movie-rows-container">
                    {TvRows.map((row) => (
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
            </Container>
        </>
    );
};

export default Tvshow;