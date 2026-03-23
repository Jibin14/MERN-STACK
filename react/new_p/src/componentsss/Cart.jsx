import { Button, Col, Container, Form, Modal, Row, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import "./Cart.css"
import { FaTrashRestore } from "react-icons/fa";
import { cartItemDecrement, cartItemIncrement, removeCartItems } from "../redux/productSlice";
import { useState } from "react";
import { toast } from "react-toastify";
const Cart = () => {
    const [show, setShow] = useState(false);
    const [removeItemId, setRemoveItem] = useState(null);
    const dispatch = useDispatch()
    const handleIncrement = (productId) => {
        dispatch(cartItemIncrement(productId));
    }
    const handleDecrement = (productId) => {
        dispatch(cartItemDecrement(productId));
    }
    const removeCart = () => {
        dispatch(removeCartItems(removeItemId));
        setShow(false);
        toast.success("items removed")
    }
    const { cartItems } = useSelector((state) => state.productState)

    const handleClose = () => setShow(false);
    const handleShow = (productId) => {
        setRemoveItem(productId);
        setShow(true);

    }
    const totalPrice = cartItems.reduce((total, item) => {
        return total += item.quantity * item.price;
    }, 0)


    return (
        <>
            <Container className="mt-4 gh1">
                {cartItems.length > 0 ? (<Row>
                    <Col>
                        <h2 className="fw-bold text-center text-danger">CART ITEMS</h2>
                        <Table variant="dark" striped bordered hover>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Product Name</th>
                                    <th>Photo</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Remove</th>

                                </tr>
                            </thead>
                            <tbody>

                                {cartItems.map((item, i) => (
                                    <tr key={i}>
                                        <td>{i + 1}</td>
                                        <td>{item?.title ?? ""}</td>
                                        <td>
                                            <img className="uuu" src={item?.image ?? null} alt={item.title} />
                                        </td>
                                        <td>${item?.price ?? 0} x {item?.quantity} = ${item?.price * item?.quantity}</td>
                                        <td>
                                            <div className="d-flex justify-content-center">
                                                <Button onClick={() => handleIncrement(item.id)} variant="success">+</Button>
                                                <Form.Control className="www mx-1" type="text" readOnly value={item?.quantity} />
                                                <Button disabled={item.quantity < 2 ? true : false} onClick={() => handleDecrement(item.id)} variant="danger" >-</Button>

                                            </div>
                                        </td>
                                        <td className="text-center "><Button variant="dark" className="bg-black" onClick={() => handleShow(item.id)}><FaTrashRestore className="bbb" /></Button></td>
                                    </tr>

                                ))}
                                <tr>
                                    <td colSpan={6} className="text-end">
                                        <h3 className="fw-bold text-success">TotalPrice = ${totalPrice}</h3>
                                    </td>

                                </tr>
                            </tbody>
                        </Table>
                    </Col>
                </Row>) : (
                    <Row>
                        <Col><h4 className="fw-bold text-center text-danger">Cart is Empty</h4></Col>
                    </Row>
                )}

                <Modal show={show} onHide={handleClose}>
                    <Modal.Header closeButton>
                        <Modal.Title>REMOVE CART ITEM'S</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>Are you sure want to remove this item from the cart!</Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleClose}>
                            Close
                        </Button>
                        <Button variant="danger" onClick={removeCart}>
                            Remove
                        </Button>
                    </Modal.Footer>
                </Modal>

            </Container>
        </>
    )
}
export default Cart;