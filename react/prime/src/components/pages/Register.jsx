import { Button, Col, Container, Form, Row } from "react-bootstrap";
import './Register.css'
import * as formik from "formik";
import * as yup from "yup"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userRegister } from "../../redux/userSlicer";
import { toast } from "react-toastify";

const Register = () => {
    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const schema = yup.object().shape({
        name: yup.string().required("pls enter your name").min(4, "atleast fill four chareters"),
        email: yup.string().required("pls enter your email").email("pls enter the proper one"),
        password: yup.string().required("pls enter your password"),

    });
    const handleRegister = (values) => {
        values.id = Date.now();
        dispatch(userRegister(values))
        toast.success("registerd succesfuly")
        navigate('/login')

    }

    return (
        <>
            <Container>
                <Row>
                    <Col>
                        <h2 className="text-danger text-center fw-bold">Register</h2>
                    </Col>
                </Row>
            </Container>
            <Container className="r1">
                <Row className="my-4">
                    <Col>
                        <Formik
                            validationSchema={schema}
                            onSubmit={handleRegister}
                            initialValues={
                                {
                                    name: '',
                                    email: '',
                                    password: '',
                                }
                            }
                            validateOnBlur={true}
                            validateOnMount={false}

                        >
                            {({ handleBlur, handleChange, handleSubmit, values, errors, touched }) => (
                                <Form noValidate onSubmit={handleSubmit} className="text-danger fw-bold r2">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Name</Form.Label>
                                        <Form.Control onChange={handleChange} onBlur={handleBlur} name="name" required value={values.name} isValid={touched?.name && !errors?.name} isInvalid={touched?.name && !!errors.name} type="text" placeholder="Enter your name" />
                                        <Form.Control.Feedback type="invalid">{errors?.name}</Form.Control.Feedback>
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="formBasicEmail">
                                        <Form.Label>Email address</Form.Label>
                                        <Form.Control onChange={handleChange} onBlur={handleBlur} name="email" required value={values.email} isValid={touched?.email && !errors?.email} isInvalid={touched?.email && !!errors.email} type="email" placeholder="Enter your email" />
                                        <Form.Control.Feedback type="invalid">{errors?.email}</Form.Control.Feedback>
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="formBasicPassword">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control onChange={handleChange} onBlur={handleBlur} name="password" required value={values.password} isValid={touched?.password && !errors?.password} isInvalid={touched?.password && !!errors.password} type="password" placeholder="Enter your password" />
                                        <Form.Control.Feedback type="invalid">{errors?.password}</Form.Control.Feedback>
                                    </Form.Group>
                                    <Button variant="primary" type="submit">
                                        Submit
                                    </Button>
                                </Form>
                            )}
                        </Formik>

                    </Col>
                </Row>
            </Container>
        </>

    )
}
export default Register;