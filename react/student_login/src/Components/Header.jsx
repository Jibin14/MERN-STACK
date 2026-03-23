import { Container, Form, Nav, Navbar, NavDropdown } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import './Header.css'
import { CgProfile } from "react-icons/cg";
import { FaBell } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";

const Header = () => {
    return (
        <>
             <Navbar collapseOnSelect expand="lg" className="na1">
            <Container fluid>
                
                {/* Toggle button stays outside collapse */}
                <Navbar.Toggle aria-controls="responsive-navbar-nav" />

                <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="d-flex align-items-center w-100 justify-content-between">
                        
                        {/* LEFT - Search */}
                        <Form.Control
                            type="search"
                            placeholder="Search"
                            className="se1"
                            aria-label="Search"
                        />

                        {/* RIGHT - Links + Dropdown */}
                        <div className="d-flex align-items-center gap-3">
                            <Nav.Link href="#home"><FaBell size={20} /></Nav.Link>
                            <Nav.Link href="#link"><FaMessage size={20} /></Nav.Link>
                            <div className="dr1">
                                <CgProfile size={20} />
                                <NavDropdown title="Dropdown" id="collapsible-nav-dropdown">
                                    <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.2">Another action</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                                    <NavDropdown.Divider />
                                    <NavDropdown.Item href="#action/3.4">Separated link</NavDropdown.Item>
                                </NavDropdown>
                            </div>
                        </div>

                    </Nav>
                </Navbar.Collapse>

            </Container>
        </Navbar>
        </>
    )
}
export default Header;




