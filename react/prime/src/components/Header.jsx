import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import { IoPersonCircle } from "react-icons/io5";
import "./Header.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import Search from "./Search";
import Enpage from "./Enpage";
import { useDispatch } from "react-redux";
import { userLogoutData } from "../redux/userSlicer";
import { toast } from "react-toastify";

const Header = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [showSearch, setShowSearch] = useState(false);

  const handleNavClick = (linkName) => {
    setActiveLink(linkName);
  };
  const [showLanguage, setShowLanguage] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(userLogoutData());
    toast.success("loged out succesfuly")

  }

  return (
    <>
      <Navbar expand="lg" className="prime-navbar" fixed="top">
        <Container fluid>
          <Navbar.Toggle aria-controls="prime-navbar-nav" />

          <Navbar.Collapse id="prime-navbar-nav">

            {/* Left Links */}
            <Nav className="me-auto nav-links">
              <Nav.Link
                className={activeLink === "prime" ? "active" : ""}
                onClick={() => handleNavClick("prime")}
              >
                Prime video
              </Nav.Link>
              <Nav.Link
                as={Link} to="/"
                className={activeLink === "home" ? "active" : ""}
                onClick={() => handleNavClick("home")}
              >
                Home
              </Nav.Link>
              <Nav.Link
                as={Link} to="/movie"
                className={activeLink === "movie" ? "active" : ""}
                onClick={() => handleNavClick("movie")}
              >
                Movie
              </Nav.Link>
              <Nav.Link
                as={Link} to="/tv"
                className={activeLink === "tvshows" ? "active" : ""}
                onClick={() => handleNavClick("tvshows")}
              >
                TV Shows
              </Nav.Link>
              <Nav.Link
                as={Link} to="/anime"
                className={activeLink === "anime" ? "active" : ""}
                onClick={() => handleNavClick("anime")}
              >
                Anime
              </Nav.Link>
            </Nav>

            {/* Right Section */}
            <Nav className="align-items-center right-section">

              {/* ✅ Fixed search icon - single clean onClick */}
              <Nav.Link
                as={Link} to="/search"
                onClick={(e) => {
                  e.preventDefault(); // ✅ stop routing
                  setShowSearch(true);
                  handleNavClick("search");
                }}
                className={activeLink === "search" ? "active" : ""}
              >
                <FaSearch className="icon" style={{ cursor: "pointer" }} />
              </Nav.Link>

              <Nav.Link
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setShowLanguage(true);
                  handleNavClick("enpage");
                }}
                className={activeLink === "enpage" ? "active" : ""}
              >
                EN
              </Nav.Link>
              <div
                className="profile-wrapper"
                onMouseEnter={() => setShowProfile(true)}
                onMouseLeave={() => setShowProfile(false)}
              >
                <IoPersonCircle size={26} className="icon" />

                {showProfile && (
                  <div className="profile-dropdown">
                    <p className="profile-label">YOUR ACCOUNT</p>
                    <Link to="/login" className="profile-item">Sign In</Link>  {/* ✅ */}
                    <Link to="/help" className="profile-item">Help</Link>       {/* ✅ */}
                    <Link to="/movie" className="profile-item">Watch Anywhere</Link> {/* ✅ */}
                    <Link className="profile-item" as={Link} to="/login" onClick={handleLogout}>Logout</Link>
                  </div>
                )}
              </div>
              <Button as={Link} to="/login" className="join-btn">Join Prime</Button>

            </Nav>

          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ✅ Search outside Navbar */}
      {showSearch && <Search onClose={() => setShowSearch(false)} />}
      {showLanguage && <Enpage onClose={() => setShowLanguage(false)} />}
    </>
  );
};

export default Header;