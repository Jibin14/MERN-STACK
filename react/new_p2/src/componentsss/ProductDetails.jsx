import { Link, useParams } from 'react-router-dom';
import './ProductDetails.css'
import { Col, Container, Image, ListGroup, Row } from 'react-bootstrap';
import { useSelector } from 'react-redux';
const ProductDetails = () => {
    const {products}=useSelector((state)=>state.productstate)
    const { id } = useParams();
    const Products = products.find((pro) => (pro.id) === Number(id))
    


    return (
        <>
            <h2 className='text-danger text-center fw-bold'>ProductDetails</h2>

           <Container>
        <Row>
            <Col>
            <Image  src= {Products.image}/>

            </Col>
              <Col>
            <ListGroup>
                <ListGroup.Item> <h1>{Products.title}</h1></ListGroup.Item>
                <ListGroup.Item> <h3>{Products.price}</h3></ListGroup.Item>
            </ListGroup>
            </Col>
        </Row>

    </Container>

        </>
    )
}
export default ProductDetails;