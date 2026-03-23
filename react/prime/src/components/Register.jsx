import { Button, Col, Container, Form, Row } from "react-bootstrap";
import * as formik from "formik";
import * as yup from "yup";
import { useDispatch } from "react-redux";
import { userRegister, userRoleChange } from "../redux/userSlicer";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Register.css"


const Register = () => {
    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const schema = yup.object().shape({
        firstName: yup.string().required("please enter your firstName").min(3, "atleast 3 chareters needed"),
        email: yup.string().required("pls enter your email").email("pls type proper one"),
        password: yup.string().required("pls enter your password"),
    });
    const handleRegister = (values) => {
        values.id = Date.now();
        values.status = true;
        values.role = "user";
        console.log("values---->", values);

        dispatch(userRoleChange(values));
        dispatch(userRegister(values));
        toast.success("registration succesfully");
        navigate('/login')





    }
    return (
        <>

            <Container className="container1">
                <h2 className="text-center text-danger">Register</h2>
                <Container className="mt-3 justify-content-center sisi">
                    <Row>
                        <Col>
                            <Formik validationSchema={schema} onSubmit={handleRegister} initialValues={
                                {
                                    firstName: '',
                                    email: '',
                                    password: '',
                                }

                            }
                                validateOnMount={false}
                                validateOnBlur={true}
                            >

                                {({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
                                    <Form noValidate onSubmit={handleSubmit}>
                                        <Form.Group className="mb-3" controlId="formBasicEmail">
                                            <Form.Label>FirstName</Form.Label>
                                            <Form.Control onChange={handleChange} name="firstName" type="text" placeholder="firstName" required value={values.firstName} isValid={touched.firstName && !errors.firstName} onBlur={handleBlur} isInvalid={touched.firstName && !!errors.firstName} />
                                            <Form.Control.Feedback type="invalid">{errors.firstName}</Form.Control.Feedback>
                                            <Form.Text className="text-muted">
                                                We'll never share your email with anyone else.
                                            </Form.Text>
                                        </Form.Group>
                                        <Form.Group className="mb-3" controlId="formBasicEmail">
                                            <Form.Label>Email address</Form.Label>
                                            <Form.Control onChange={handleChange} name="email" type="email" placeholder="example@gmail.com" required value={values.email} isValid={touched.email && !errors.email} isInvalid={touched.email && !!errors.email} onBlur={handleBlur} />
                                            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                                            <Form.Text className="text-muted">
                                                We'll never share your email with anyone else.
                                            </Form.Text>
                                        </Form.Group>

                                        <Form.Group className="mb-3" controlId="formBasicPassword">
                                            <Form.Label>Password</Form.Label>
                                            <Form.Control onChange={handleChange} name="password" type="password" placeholder="xxxxxxx" required value={values.password} isValid={touched.password && !errors.password} isInvalid={touched.password && !!errors.password} onBlur={handleBlur} />
                                            <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                                        </Form.Group>
                                        {/* <Form.Group className="mb-3" controlId="formBasicCheckbox">
                        <Form.Check type="checkbox" label="Check me out" />
                    </Form.Group> */}
                                        <Button variant="primary" type="submit">
                                            Submit
                                        </Button>
                                    </Form>
                                )}</Formik>
                        </Col>
                    </Row>

                </Container>
            </Container>
        </>
    )
}
export default Register;