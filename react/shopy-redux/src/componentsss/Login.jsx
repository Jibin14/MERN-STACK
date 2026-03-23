import { Button, Col, Container, Form, Row } from "react-bootstrap"
import "./Login.css"
import { useEffect, useRef, useState } from "react"
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import {userLoginData} from '../redux/userSlice'

const Login = () => {
    const emailRef = useRef(null);
    const {isAuthenticated} = useSelector((state) => state.userState);
    const navigate = useNavigate();
    const {users} = useSelector((state)=>state.userState)
    const [validated, setValidated] = useState(false);
    const [loginData, setLoginData] = useState({
        email: "",
        password: ""


    })    
    const dispatch = useDispatch();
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

        const user = users.find((u)=>u.email === loginData.email);
        if(!user){
            toast.error("invalid email");
            return;
        }
        if(user.password !== loginData.password){
            toast.error("invalid password");
            return;
        }
        if(!user.status){
            toast.error("user inactive");
            return;
        }
        
        dispatch(userLoginData(user));
        toast.success("Login successful");
        navigate("/")
        
        


        

    }
    useEffect(()=>{
        if(emailRef.current){
            emailRef.current.focus();
        }
    },[])
            
    // useEffect(()=>{
    //     if(isAuthenticated){
    //         navigate('/')

    //     }

    // },[]) // method 1
    return (
        <>
        {isAuthenticated ? (
            <Navigate to={'/'} />
        ):( 
        <Container className="mt-3 justify-content-center sisi">
            <Row>
                <Col>
                    <h2>Login</h2>
                </Col>
            </Row>
            <Row>
                <Col>
                    <Form noValidate validated={validated} onSubmit={(event) => handleSubmit(event)}>
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Email address</Form.Label>
                            <Form.Control onKeyUp={(event) => handleKeyUp(event)} name="email" type="email" placeholder="example@gmail.com" required ref={emailRef}/>
                            <Form.Control.Feedback type="invalid">you have to fill the email !</Form.Control.Feedback>
                            <Form.Text className="text-muted">
                                We'll never share your email with anyone else.
                            </Form.Text>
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
            <Row>
                <Col><Link to="/register">Register</Link></Col>
            </Row>
        </Container>)}
        </>
    )
}

export default Login;