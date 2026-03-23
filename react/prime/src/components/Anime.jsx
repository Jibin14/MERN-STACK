import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaStar, FaPlus, FaPlay } from "react-icons/fa";
import { IoInformationCircleOutline } from "react-icons/io5";
import "./Anime.css";
import { Container } from "react-bootstrap";

const slides = [
    {
    id: 1,
    title: "ATTACK ON TITAN",
    rating: "9.8/10",
    rank: "#1 in Action Anime",
    languages: "Japanese | Hindi | Tamil",
    description: "Humanity fights for survival against giant humanoid titans that have pushed them to the brink of extinction behind massive walls...",
    bg: "https://4kwallpapers.com/images/walls/thumbs_2t/10363.jpg"
},
{
    id: 2,
    title: "DEMON SLAYER",
    rating: "9.5/10",
    rank: "#2 in Fantasy Anime",
    languages: "Japanese | Hindi | Telugu",
    description: "A kind-hearted boy becomes a demon slayer after his family is slaughtered and his sister is turned into a demon...",
    bg: "https://4kwallpapers.com/images/walls/thumbs_3t/22988.jpg"
},
{
    id: 3,
    title: "FULLMETAL ALCHEMIST",
    rating: "9.6/10",
    rank: "#1 in Adventure Anime",
    languages: "Japanese | Hindi | Tamil",
    description: "Two brothers use alchemy to search for the Philosopher's Stone after a forbidden ritual leaves them permanently scarred...",
    bg: "https://4kwallpapers.com/images/walls/thumbs_3t/10398.png"
},
{
    id: 4,
    title: "DEATH NOTE",
    rating: "9.4/10",
    rank: "#1 in Psychological Anime",
    languages: "Japanese | Hindi | English",
    description: "A genius student discovers a supernatural notebook that kills anyone whose name is written in it and decides to reshape the world...",
    bg: "https://4kwallpapers.com/images/walls/thumbs_2t/16516.jpg"
},
{
    id: 5,
    title: "JUJUTSU KAISEN",
    rating: "9.3/10",
    rank: "#2 in Action Anime",
    languages: "Japanese | Hindi | Telugu",
    description: "A high school student swallows a cursed talisman and joins a secret school to battle deadly supernatural curses...",
    bg: "https://4kwallpapers.com/images/walls/thumbs_2t/19746.jpg"
},
{
    id: 6,
    title: "NARUTO SHIPPUDEN",
    rating: "9.2/10",
    rank: "#3 in Adventure Anime",
    languages: "Japanese | Hindi | Tamil",
    description: "A young ninja with a demon fox sealed inside him trains relentlessly to become the greatest ninja and leader of his village...",
    bg: "https://4kwallpapers.com/images/walls/thumbs_2t/25105.jpg"
},
{
    id: 7,
    title: "ONE PIECE",
    rating: "9.1/10",
    rank: "#1 in Adventure Anime",
    languages: "Japanese | Hindi | Tamil",
    description: "A young pirate with rubber powers sets sail across the Grand Line to find the legendary One Piece treasure and become King of the Pirates...",
    bg: "https://4kwallpapers.com/images/walls/thumbs_3t/18913.jpg"
},
{
    id: 8,
    title: "VINLAND SAGA",
    rating: "9.4/10",
    rank: "#2 in Historical Anime",
    languages: "Japanese | Hindi | English",
    description: "A young Viking warrior seeks revenge against the ruthless mercenary who killed his father in the brutal Norse world...",
    bg: "https://4kwallpapers.com/images/walls/thumbs_3t/14816.jpg"
},
{
    id: 9,
    title: "BLEACH",
    rating: "9.1/10",
    rank: "#3 in Action Anime",
    languages: "Japanese | Hindi | Telugu",
    description: "A teenager gains the powers of a Soul Reaper and must protect the living world from evil spirits called Hollows while uncovering dark secrets...",
    bg: "https://4kwallpapers.com/images/walls/thumbs_2t/20239.jpg"
},
{
    id: 10,
    title: "SOLO LEVELING",
    rating: "9.4/10",
    rank: "#1 in Fantasy Anime",
    languages: "Japanese | Hindi | English",
    description: "The world's weakest hunter enters a double dungeon and awakens a mysterious power that allows only him to level up beyond all limits...",
    bg: "https://4kwallpapers.com/images/walls/thumbs_2t/17277.jpg"
},
];



const AnimeRows = [
   {
    category: "Top Anime Shows",
    movies: [
        {
            id: 1,
            title: "Attack on Titan",
            rank: "#1 in India",
            year: 2023,
            duration: "S4 • 28 Episodes",
            rating: "U/A 16+",
            badge: "TRENDING",
            languages: "Japanese | Hindi | Tamil",
            description: "Humanity fights for survival against giant humanoid titans that have pushed them to the brink of extinction behind massive walls...",
            img: "https://4kwallpapers.com/images/walls/thumbs_2t/10363.jpg"
        },
        {
            id: 2,
            title: "Demon Slayer",
            rank: "#2 in India",
            year: 2024,
            duration: "S4 • 8 Episodes",
            rating: "U/A 16+",
            badge: "NEW SERIES",
            languages: "Japanese | Hindi | Telugu",
            description: "A kind-hearted boy becomes a demon slayer after his family is slaughtered and his sister is turned into a demon...",
            img: "https://4kwallpapers.com/images/walls/thumbs_3t/22988.jpg"
        },
        {
            id: 3,
            title: "Death Note",
            rank: "#3 in India",
            year: 2024,
            duration: "S1 • 37 Episodes",
            rating: "U/A 13+",
            badge: "",
            languages: "Japanese | Hindi | English",
            description: "A genius student discovers a supernatural notebook that kills anyone whose name is written in it and decides to reshape the world...",
            img: "https://4kwallpapers.com/images/walls/thumbs_2t/16516.jpg"
        },
        {
            id: 4,
            title: "Jujutsu Kaisen",
            rank: "#4 in India",
            year: 2024,
            duration: "S2 • 23 Episodes",
            rating: "U/A 16+",
            badge: "NEW SERIES",
            languages: "Japanese | Hindi | Tamil",
            description: "A high school student swallows a cursed talisman and joins a secret school to battle deadly supernatural curses...",
            img: "https://4kwallpapers.com/images/walls/thumbs_2t/19746.jpg"
        },
        {
            id: 5,
            title: "Fullmetal Alchemist",
            rank: "#5 in India",
            year: 2023,
            duration: "S1 • 64 Episodes",
            rating: "U/A 13+",
            badge: "TRENDING",
            languages: "Japanese | Hindi | Telugu",
            description: "Two brothers use alchemy to search for the Philosopher's Stone after a forbidden ritual leaves them permanently scarred...",
            img: "https://4kwallpapers.com/images/walls/thumbs_3t/10398.png"
        },
        {
            id: 6,
            title: "Vinland Saga",
            rank: "#6 in India",
            year: 2024,
            duration: "S2 • 24 Episodes",
            rating: "U/A 16+",
            badge: "",
            languages: "Japanese | Hindi | English",
            description: "A young Viking warrior seeks revenge against the ruthless mercenary who killed his father in the brutal Norse world...",
            img: "https://4kwallpapers.com/images/walls/thumbs_3t/14816.jpg"
        },
    ]
},
{
    category: "Recently Added",
    movies: [
        {
            id: 7,
            title: "Hunter x Hunter",
            rank: "#1 in Action",
            year: 2024,
            duration: "S1 • 148 Episodes",
            rating: "U/A 13+",
            badge: "TRENDING",
            languages: "Japanese | Hindi | Tamil",
            description: "A young boy dreams of becoming a Hunter to find his missing father in a world full of dangerous creatures and secret treasures...",
            img: "https://4kwallpapers.com/images/walls/thumbs_2t/10550.jpg"
        },
        {
            id: 8,
            title: "Steins Gate",
            rank: "#2 in Sci-Fi",
            year: 2024,
            duration: "S1 • 24 Episodes",
            rating: "U/A 13+",
            badge: "TRENDING",
            languages: "Japanese | Hindi | English",
            description: "A self-proclaimed mad scientist accidentally discovers time travel and must face the catastrophic consequences of altering the past...",
            img: "https://4kwallpapers.com/images/walls/thumbs_2t/16184.jpg"
        },
        {
            id: 9,
            title: "Naruto Shippuden",
            rank: "#3 in Adventure",
            year: 2024,
            duration: "S1 • 500 Episodes",
            rating: "U/A 13+",
            badge: "TRENDING",
            languages: "Japanese | Hindi | Tamil",
            description: "A young ninja with a demon fox sealed inside him trains relentlessly to become the greatest ninja and leader of his village...",
            img: "https://4kwallpapers.com/images/walls/thumbs_2t/25105.jpg"
        },
        {
            id: 10,
            title: "One Piece",
            rank: "#4 in Adventure",
            year: 2024,
            duration: "S1 • 1000+ Episodes",
            rating: "U/A 13+",
            badge: "NEW SERIES",
            languages: "Japanese | Hindi | Tamil",
            description: "A young pirate with rubber powers sets sail across the Grand Line to find the legendary One Piece treasure and become King of the Pirates...",
            img: "https://4kwallpapers.com/images/walls/thumbs_3t/18913.jpg"
        },
        {
    id: 11,
    title: "Bleach",
    rank: "#5 in Action",
    year: 2024,
    duration: "S1 • 17 Episodes",
    rating: "U/A 16+",
    badge: "TRENDING",
    languages: "Japanese | Hindi | Telugu",
    description: "A teenager gains the powers of a Soul Reaper and must protect the living world from evil spirits called Hollows...",
    img: "https://4kwallpapers.com/images/walls/thumbs_2t/20239.jpg"
},
{
    id: 12,
    title: "Solo Leveling",
    rank: "#6 in Fantasy",
    year: 2024,
    duration: "S1 • 12 Episodes",
    rating: "U/A 13+",
    badge: "NEW SERIES",
    languages: "Japanese | Hindi | Tamil",
    description: "The world's weakest hunter enters a double dungeon and awakens a mysterious power that allows only him to level up...",
    img: "https://4kwallpapers.com/images/walls/thumbs_2t/17277.jpg"
},
    ]
},
{
    category: "Anime in Japanese",
    movies: [
        {
            id: 13,
            title: "Attack on Titan",
            rank: "#1 in Action",
            year: 2023,
            duration: "S4 • 28 Episodes",
            rating: "U/A 16+",
            badge: "TRENDING",
            languages: "Japanese",
            description: "Humanity fights for survival against giant humanoid titans behind massive walls in a world of despair...",
            img: "https://4kwallpapers.com/images/walls/thumbs_2t/10363.jpg"
        },
        {
            id: 14,
            title: "Demon Slayer",
            rank: "#2 in Fantasy",
            year: 2024,
            duration: "S4 • 8 Episodes",
            rating: "U/A 16+",
            badge: "",
            languages: "Japanese",
            description: "A boy becomes a demon slayer to save his sister and avenge his family in feudal Japan...",
            img: "https://4kwallpapers.com/images/walls/thumbs_3t/22988.jpg"
        },
        {
            id: 15,
            title: "Death Note",
            rank: "#3 in Thriller",
            year: 2024,
            duration: "S1 • 37 Episodes",
            rating: "U/A 13+",
            badge: "TRENDING",
            languages: "Japanese",
            description: "A genius discovers a notebook that kills anyone whose name is written in it and becomes a god of the new world...",
            img: "https://4kwallpapers.com/images/walls/thumbs_2t/16516.jpg"
        },
        {
            id: 16,
            title: "Jujutsu Kaisen",
            rank: "#4 in Action",
            year: 2025,
            duration: "S2 • 23 Episodes",
            rating: "U/A 16+",
            badge: "",
            languages: "Japanese",
            description: "A boy joins a secret school to battle deadly supernatural curses after swallowing a cursed talisman...",
            img: "https://4kwallpapers.com/images/walls/thumbs_2t/19746.jpg"
        },
        {
            id: 17,
            title: "Steins Gate",
            rank: "#5 in Sci-Fi",
            year: 2025,
            duration: "S1 • 24 Episodes",
            rating: "U/A 13+",
            badge: "TRENDING",
            languages: "Japanese",
            description: "A mad scientist discovers time travel and faces the devastating consequences of changing the past...",
            img: "https://4kwallpapers.com/images/walls/thumbs_2t/16184.jpg"
        },
        {
            id: 18,
            title: "Vinland Saga",
            rank: "#6 in Historical",
            year: 2025,
            duration: "S2 • 24 Episodes",
            rating: "U/A 16+",
            badge: "",
            languages: "Japanese",
            description: "A Viking warrior seeks revenge in a brutal Norse world where war and survival are the only constants...",
            img: "https://4kwallpapers.com/images/walls/thumbs_3t/14816.jpg"
        },
    ]
},
];

export const animeRows = [
    ...AnimeRows
];
const Anime = () => {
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
                    {AnimeRows.map((row) => (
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


export default Anime;
