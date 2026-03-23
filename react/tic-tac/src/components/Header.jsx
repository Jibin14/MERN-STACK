import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import { IoPersonCircle } from "react-icons/io5";
import "./Header.css";
import { PiDotsNineBold } from "react-icons/pi";
import { SiPrimevideo } from "react-icons/si";

const Header = () => {
  return (
    <Navbar expand="lg" className="prime-navbar" fixed="top">
      <Container fluid>
        <Navbar.Toggle aria-controls="prime-navbar-nav" />

        <Navbar.Collapse id="prime-navbar-nav">

          {/* Left Links */}
          <Nav className="me-auto nav-links">
            <Nav.Link>Prime video</Nav.Link>
            <Nav.Link>Home</Nav.Link>
            <Nav.Link>Movies</Nav.Link>
            <Nav.Link>TV Shows</Nav.Link>
            <Nav.Link>Live TV</Nav.Link>
            <Nav.Link className="subscription-link">
              Subscriptions
            </Nav.Link>
          </Nav>

          {/* Right Section */}
          <Nav className="align-items-center right-section">
            <FaSearch className="icon" />
            <Nav.Link>EN</Nav.Link>
            <PiDotsNineBold size={25}  className="icon" />
            <IoPersonCircle size={26} className="icon" />
            <Button className="join-btn">
              Join Prime
            </Button>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
