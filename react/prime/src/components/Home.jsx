import "./Home.css"
import { Col, Container, Row } from "react-bootstrap";

const Home = () => {

    return (
        <>
            <Container fluid className="bbb">
                <div className="hero-section">

                    {/* LEFT SIDE */}
                    <div className="hero-left">
                        <h1 className="pr1">Welcome to Prime Video</h1>
                        <p className="pr2">Watch the latest movies, TV shows, and award-winning Originals</p>

                        <div className="hero-buttons">
                            <button className="pr3">Join Prime Lite at ₹799/year</button>
                            <span>Effectively ₹67/month</span>

                            <button className="pr3">Join Prime Annual at ₹1499/year</button>
                            <span>Effectively ₹125/month</span>

                            <button className="pr3">Join Prime Monthly at ₹299/month</button>

                            <button className="pr3">Compare All Plans</button>
                        </div>
                    </div>

                    {/* RIGHT SIDE - Single Image */}
                    <div className="hero-right">
                        <img src="img1.png" alt="hero" />
                    </div>

                </div>

            </Container>


            <Container fluid className="bbb">
                <div className="hero-section">

                    {/* LEFT SIDE */}
                    <div className="hero-left">
                        <h1 className="pr4">Movie rentals on Amazone Prime Video</h1>
                        <p className="pr5">Watch the latest movies, TV shows, and award-winning Originals</p>
                    </div>

                    {/* RIGHT SIDE - Single Image */}
                    <div className="hero-right">
                        <img src="img2.png" alt="hero" />
                    </div>

                </div>

            </Container>

            <Container fluid className="bbb">
                <div className="subs-section">

                    {/* LEFT */}
                    <div className="subs-left">
                        <h2>Your favorite subscriptions all in one place</h2>
                        <p>Customers can subscribe to get access to a variety of premium and specialty content, easily accessible within the Prime Video app</p>
                    </div>

                    {/* RIGHT - Grid */}
                    <div className="subs-right">
                        <div className="subs-grid">
                            <div className="subs-card">Apple TV+</div>
                            <div className="subs-card">Crunchyroll</div>
                            <div className="subs-card">Lionsgate Play</div>
                            <div className="subs-card">Discovery+</div>
                            <div className="subs-card">Anime Times</div>
                            <div className="subs-card">Manorama Max</div>
                            <div className="subs-card">Chaupal</div>
                            <div className="subs-card">BBC Player</div>
                            <div className="subs-card">FanCode</div>
                        </div>
                    </div>

                </div>
            </Container>


        </>
    )
}
export default Home;