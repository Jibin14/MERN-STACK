import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';
import studentImg from '../assets/st1.png';
import logo from '../assets/lg.png';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useRef, useState } from 'react';
import { userLoginData } from '../redus/userSlicer';
import { toast, ToastContainer } from 'react-toastify';

const Home = () => {

    const emailRef = useRef(null);
    const { users } = useSelector((state) => state.userState);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [validated, setValidated] = useState(false);
    const [loginData, setLoginData] = useState({
        email: "",
        password: ""


    })
    const handleKeyUp = (e) => {
        setLoginData((pre) => {
            const updatedData = { ...pre }
            updatedData[e.target.name] = e.target.value
            return updatedData;
        })


    }
    // console.log(loginData);
    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (form.checkValidity() === false) {
            e.stopPropagation();
            setValidated(true);
            return;
        }
        if (!Array.isArray(users)) {
            toast.error("User data corrupted. Please clear storage.");
            return;
        }

        const user = users.find((u) => u.email === loginData.email);
        if (!user) {
            toast.error("invalid email");
            return;
        }
        if (user.password !== loginData.password) {
            toast.error("invalid password");
            return;
        }

        dispatch(userLoginData(user));
        toast.success("Login successful");
        navigate("/mainpage");
    }
    useEffect(() => {
        if (emailRef.current) {
            emailRef.current.focus();
        }
    }, [])



    return (
        <>
            <div
                className="login-container" >
                <div className="login-card">
                    <div className="left-section">
                        <h2 className="title">Student Login</h2>

                        <img src={studentImg} alt="student" className="left-image" />
                    </div>


                    <div className="right-section">
                        <div className="login-box">
                            <img src={logo} alt="logo" className="login-logo" />

                            <h3>Login to your Account</h3>

                            <Row>
                                <Col>
                                    <Form noValidate validated={validated} onSubmit={(event) => handleSubmit(event)}>
                                        <Form.Group className="mb-3" controlId="formBasicEmail">
                                            <Form.Label>Email address</Form.Label>
                                            <Form.Control onKeyUp={(event) => handleKeyUp(event)} name="email" type="email" placeholder="example@gmail.com" required ref={emailRef} />
                                            <Form.Control.Feedback type="invalid">you have to fill the email !</Form.Control.Feedback>
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="formBasicPassword">
                                            <Form.Label>Password</Form.Label>
                                            <Form.Control onKeyUp={(event) => handleKeyUp(event)} name="password" type="password" placeholder="xxxxxxx" required />
                                            <Form.Control.Feedback type="invalid">you have to fill the password too !</Form.Control.Feedback>
                                        </Form.Group>
                                        {/* <Form.Group className="mb-3" controlId="formBasicCheckbox">
                        <Form.Check type="checkbox" label="Check me out" />
                    </Form.Group> */}
                                        <Button variant="primary" type="submit">
                                            Submit
                                        </Button>
                                    </Form>
                                </Col>
                            </Row>
                        </div>
                    </div>


                </div>
            </div>


        </>
    )
}
export default Home;