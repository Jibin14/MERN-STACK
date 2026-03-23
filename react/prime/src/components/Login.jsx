import { Container, Form } from "react-bootstrap"
import "./Login.css"
import { useEffect, useRef, useState } from "react"
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast} from "react-toastify";
import { userLoginData } from '../redux/userSlicer';

const Login = () => {
    const emailRef = useRef(null);
    const { isAuthenticated } = useSelector((state) => state.userState);
    const navigate = useNavigate();
    const { users } = useSelector((state) => state.userState)
    const [validated, setValidated] = useState(false);
    const [loginData, setLoginData] = useState({ email: "", password: "" })
    const dispatch = useDispatch();

    const handleKeyUp = (e) => {
        setLoginData((pre) => {
            const updatedData = { ...pre }
            updatedData[e.target.name] = e.target.value
            return updatedData;
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (form.checkValidity() === false) {
            e.stopPropagation();
            setValidated(true);
            return;
        }
        const user = users.find((u) => u.email === loginData.email);
        if (!user) { toast.error("Invalid email"); return; }
        if (user.password !== loginData.password) { toast.error("Invalid password"); return; }
        if (!user.status) { toast.error("User inactive"); return; }
        dispatch(userLoginData(user));
        toast.success("Login successful");
        navigate("/")
    }

    useEffect(() => {
        if (emailRef.current) emailRef.current.focus();
    }, [])

    return (
        <>
            {isAuthenticated ? (
                <Navigate to={'/'} />
            ) : (
                <div className="login-page">

                    {/* Logo */}
                    <div className="login-logo">
                        <span className="logo-text">prime video</span>
                        <span className="logo-arrow">⌣</span>
                    </div>

                    {/* Card */}
                    <div className="login-card">
                        <h2>Sign in</h2>

                        <Form noValidate validated={validated} onSubmit={handleSubmit}>

                            {/* Email */}
                            <Form.Group className="mb-3">
                                <Form.Label>Enter mobile number or email</Form.Label>
                                <Form.Control
                                    onKeyUp={handleKeyUp}
                                    name="email"
                                    type="email"
                                    ref={emailRef}
                                    required
                                    className="login-input"
                                />
                                <Form.Control.Feedback type="invalid">
                                    Please enter your email!
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Password */}
                            <Form.Group className="mb-3">
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    onKeyUp={handleKeyUp}
                                    name="password"
                                    type="password"
                                    required
                                    className="login-input"
                                />
                                <Form.Control.Feedback type="invalid">
                                    Please enter your password!
                                </Form.Control.Feedback>
                            </Form.Group>

                            {/* Continue Button */}
                            <button type="submit" className="btn-continue">
                                Sign In
                            </button>

                            <p className="terms">
                                By continuing, you agree to the Amazon{" "}
                                <a href="#">Conditions of Use and Privacy Notice</a>.
                            </p>

                            <a href="#" className="need-help">Need help? ▾</a>

                        </Form>
                    </div>

                    {/* Divider */}
                    <div className="login-divider">
                        <span>New to Amazon?</span>
                    </div>

                    {/* Create Account */}
                    <Link to="/register" className="btn-create">
                        Create your Amazon account
                    </Link>

                    {/* Footer */}
                    <div className="login-footer">
                        <a href="#">Terms and Privacy Notice</a>
                        <a href="#">Send us feedback</a>
                        <a href="#">Help</a>
                        <p>© 1996-2026, Amazon.com, Inc. or its affiliates</p>
                    </div>

                </div>
            )}
        </>
    )
}

export default Login;