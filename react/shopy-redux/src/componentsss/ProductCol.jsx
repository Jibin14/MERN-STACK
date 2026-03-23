import { Button, Card, Col, Container, Row } from "react-bootstrap"
import { useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import { addCartItems } from "../redux/productSlice";
import "./ProductCol.css"

const ProductCol = ({ element}) => {
    const dispatch = useDispatch();
    const trunateString = (str, maxLength) => {
        if (str.length > maxLength) {
            return (str.substring(0, 20) + '...')
        }
        else {
            return str;
        }


    }


    const countProducts = () => {

        // setCartItems(cartItems + 1);
        dispatch(addCartItems(element));


    }
    return (
        <>
            <Col sm={12} md={6} lg={4} xxl={3} className="my-4 mmm" >
                <Card className="p-3 img1" style={{ width: '18rem' }}>
                    <Link to={`/details/${element.id}`}>
                        <Card.Img className="img2" variant="top" src={element?.productPhoto ?? 'https://media.istockphoto.com/id/1398189751/vector/unavailable-grunge-rubber-stamp.jpg?s=612x612&w=0&k=20&c=rktpTaFVqS1AdEpcshO7S1Fc1AXYmg4i6opm_R2AohI='} />
                    </Link>
                    <Card.Body>
                        <Card.Title>{trunateString(element?.name ?? 'Name not available',15)}</Card.Title>
                        <Card.Text className="fw-bold">
                            ₹{trunateString(element?.price ?? 'Not Available', 15)}
                        </Card.Text>
                        <Card.Text>
                            ₹{trunateString(element?.discription ?? 'Description not available', 15)}
                        </Card.Text>
                        <Button className="ccc" onClick={countProducts}>Add to cart</Button>
                    </Card.Body>

                </Card>
            </Col>
        </>

    )
}
export default ProductCol;