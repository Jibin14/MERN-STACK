import "./Home.css"
import { Col, Container, Row } from "react-bootstrap";
import Tick from "./pages/Tic";

const Home = () => {

    return (
        <>            
        <Container className="bbb">
            
            <Row>
                <Col>
                <Tick />
                </Col>
            </Row>
            
        </Container>


        </>
    )
}
export default Home;