import {Image } from "react-bootstrap";
import logo from "../assets/lg.png";
import 'bootstrap/dist/css/bootstrap.min.css';
import './Sidebar.css';
import { useNavigate } from "react-router-dom";
import { GiHouse } from "react-icons/gi";
import { FiFileText } from "react-icons/fi";
import { BsBoxArrowInRight, BsBoxArrowRight, BsGraphUp, BsClipboard } from "react-icons/bs";
import { BiBook, BiCheckCircle } from "react-icons/bi";

const Sidebar = () => {
    const navigate = useNavigate();
    
        
    return (
        <>
            <div className="sidebar">
                <div className="logo-detail d-flex align-items-center">
                    <Image src={logo} className="logo" />
                    <h3 className="text-logo">AJ COLLEGE</h3>
                </div>

                <div className="menu">
                    <div className="menu-item active">
                        <GiHouse className="icon" />
                        <span className="menu-label">Dashboard</span>
                    </div>

                    <div className="menu-item">
                        <FiFileText className="icon" />
                        <span className="menu-label">Student Documents</span>
                    </div>

                    <div className="menu-item">
                        <BsGraphUp className="icon" />
                        <span className="menu-label">Academic Progress</span>
                    </div>

                    <div className="menu-item">
                        <BiCheckCircle className="icon" />
                        <span className="menu-label">Attendance</span>
                    </div>

                    <div className="menu-item">
                        <BsClipboard className="icon" />
                        <span className="menu-label">Exams</span>
                    </div>

                    <div className="menu-item">
                        <BiBook className="icon" />
                        <span className="menu-label">Library</span>
                    </div>

                    <div className="menu-item logout">
                        <BsBoxArrowInRight className="icon" />
                        <span className="menu-label" onClick={()=>navigate('/')}>Logout</span>
                    </div>
                </div>

            </div>
            
        </>
    );
};

export default Sidebar;