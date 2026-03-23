import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const Error = () => {
    return (
        <>
            <Container className="min-vh-100 mt-4 ">
                <Row className="justify-content-center align-items-center">
                    <Col>
                        <Card>
                            <Card.Header className="text-danger fw-bold text-center ">403</Card.Header>
                            <Card.Body>
                                <Card.Title>This page is Forbiden to user's</Card.Title>
                                <Card.Text>
                                    If you want to access it pls contact to the authorities
                                </Card.Text>
                                <Link className="btn btn-primary" to={"/"}>Go Back to Home</Link>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
export default Error;