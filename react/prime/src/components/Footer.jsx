import { Container } from "react-bootstrap";
import "./Footer.css"
import { SiAmazonprime, SiPrime } from "react-icons/si";
import { Link, Links } from "react-router-dom";

const Footer = ()=>{
    return (
        <footer className="footer">
      <div className="footer-container">
        <h3 className="footer-logo"><SiPrime size={80} /></h3>

        <ul className="footer-links">
          <li><Link to="/terms" className="text-primary">Terms and Privacy Notice</Link></li>
          <li><Link to="/feed-back" className="text-primary">Send us feedback</Link></li>
          <li><Link to="/help" className="text-primary">Help</Link></li>
        </ul>

        <p className="footer-copy">
          © {new Date().getFullYear()} Prime. All rights reserved.
        </p>
      </div>
    </footer>
    )
}
export default Footer;