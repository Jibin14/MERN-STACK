import { Link, useParams } from 'react-router-dom';
import './ProductDetails.css'
import { Col, Container, Image, ListGroup, Row } from 'react-bootstrap';
const ProductDetails = ({ product }) => {

    const { id } = useParams();
    const Pro = product.find((pro) => (pro.id) === Number(id))
    


    return (
        <>
            <h2 className='text-danger text-center fw-bold'>ProductDetails</h2>

            <Container>
                <Row className='mt-4'>
                    <Col md={4}>
                        <Image className='width' src={Pro?.productPhoto ?? 'https://media.istockphoto.com/id/1398189751/vector/unavailable-grunge-rubber-stamp.jpg?s=612x612&w=0&k=20&c=rktpTaFVqS1AdEpcshO7S1Fc1AXYmg4i6opm_R2AohI='} ></Image>
                    </Col>
                    <Col md={8}>
                        <ListGroup variant="flush">
                            <ListGroup.Item>
                                <h2>{Pro?.name?? "error"}</h2>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <h2>{Pro?.price?? ''}</h2>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <h5>{Pro?.description?? 'not available'}</h5>
                            </ListGroup.Item>
                        </ListGroup>
                    </Col>
                </Row>
            </Container>

        </>
    )
}
export default ProductDetails;