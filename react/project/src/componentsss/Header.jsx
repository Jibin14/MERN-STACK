import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap"
import './Header.css'
import { Link } from "react-router-dom";
const Header = ()=>{
    return (
         <Navbar expand="lg" className="bg_color">
          <img style={{width:"40px"}} src="/images.png" alt="bmw" />
      <Container>
        <Navbar.Brand className="text_color" as={Link} to="/">BMW</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link className="text_coloor" as={Link} to="/">Home</Nav.Link>
            <Nav.Link className="text_coloor" as={Link} to="/about">Contacts</Nav.Link>
            <Nav.Link className="text_coloor" as={Link} to="#link">Address</Nav.Link>
            <Nav.Link className="text_coloor" as={Link} to="#link">Link</Nav.Link>
            <NavDropdown className="d1" title="Welcome" id="basic-nav-dropdown">
              <NavDropdown.Item className="d1" href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item className="d1" href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item className="d1" href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item className="d1" href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Nav className="ms-auto">
            <Nav.Link className="text_coloor" as={Link} to="/login">Login</Nav.Link>
            <Nav.Link className="text_coloor" as={Link} to="/signup">SingUp</Nav.Link>
            {/* <Nav.Link className="text_coloor" href="#link">Address</Nav.Link>
            <Nav.Link className="text_coloor" href="#link">Link</Nav.Link> */}
            <NavDropdown className="d1 text_coloor" title="profile" id="basic-nav-dropdown">
              <NavDropdown.Item className="d1" as={Link} to="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item className="d1" as={Link} to="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item className="d1" as={Link} to="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item className="d1" as={Link} to="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    )
}
export default Header;