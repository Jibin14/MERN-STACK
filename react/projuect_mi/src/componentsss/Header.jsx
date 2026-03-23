import { Button, Container, Nav, Navbar, NavDropdown } from "react-bootstrap"
import './Header.css'
import { Link } from "react-router-dom";
import { CiLogin } from "react-icons/ci";
import { FaCartShopping } from "react-icons/fa6";
import { GiRamProfile } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { userLogoutData } from "../redux/userSlice";
import { toast } from "react-toastify";
import { IoHome } from "react-icons/io5";
import { TbHomeOff } from "react-icons/tb";
const Header = () => {
  const { cartItems } = useSelector((state) => (state.productState));
  const {isAuthenticated} = useSelector((state) => (state.userState));
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(userLogoutData());
    toast.success("loged out succesfuly")

  }

  return (
    <Navbar expand="lg" className="hi0" >
      <Button className="hi1" as={Link} to="/">
        <span className="hi2 h2 si">mi</span>
        <span className="hi3"><IoHome size={25} /></span>
      </Button>
      <Container className="hi5">
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="hi4">
            <Nav.Link className="text_coloor" as={Link} to="/"><span>Store</span></Nav.Link>
            <Nav.Link className="text_coloor" as={Link} to="/about"><span>Phones</span></Nav.Link>
            <Nav.Link className="text_coloor" as={Link} to="/products">Tablets</Nav.Link>
            <Nav.Link className="text_coloor" as={Link} to="/products">TV & Smart Home</Nav.Link>
            <Nav.Link className="text_coloor" as={Link} to="/products">Smart Watch & Audio</Nav.Link>
          </Nav>
          {
            isAuthenticated ? (<Nav className="ms-auto">
            
            <Nav.Link className="position-relative" as={Link} to="/cart" ><FaCartShopping />
              <span className="span1">{cartItems.length}</span>
            </Nav.Link>
            {/* <Nav.Link className="text_coloor" href="#link">Address</Nav.Link>
            <Nav.Link className="text_coloor" href="#link">Link</Nav.Link> */}
            <NavDropdown className="d1 text_coloor ggg text-info" title={<GiRamProfile size={23}  />} id="basic-nav-dropdown">
              <NavDropdown.Item className="d1" as={Link} to="/admin/add-product">Add Product</NavDropdown.Item>
              <NavDropdown.Item className="d1" as={Link} to="/admin/list-product">
               List Products
              </NavDropdown.Item>
              <NavDropdown.Item className="d1" as={Link} to="/admin/list-user">List User</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item className="d1" as={Link} to="/login" onClick={handleLogout}>
                Logout
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>):(<Nav.Link className="text_coloor" as={Link} to="/login"><CiLogin size={23} /></Nav.Link>)
          }
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
export default Header;