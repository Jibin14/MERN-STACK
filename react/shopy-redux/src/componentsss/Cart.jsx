import { Button, Col, Container, Form, Modal, Row, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import "./Cart.css"
import { FaTrashRestore } from "react-icons/fa";
import { cartItemDecrement, cartItemIncrement, removeCartItems } from "../redux/productSlice";
import { useMemo, useState } from "react";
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
    // const totalPrice = cartItems.reduce((total, item) => {
    //     return total += item.quantity * item.price;
    // }, 0)
    const totalPrice = useMemo(()=>{
        console.log("inside memo");
        
        return cartItems.reduce((total, item) => {
        return total += item.quantity * item.price;
    }, 0)

    },[cartItems])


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

                                {cartItems.map((items, i) => (
                                    <tr key={i}>
                                        <td>{i + 1}</td>
                                        <td>{items?.name ?? ""}</td>
                                        <td>
                                            <img className="uuu" src={items?.productPhoto ?? null} alt={items.name} />
                                        </td>
                                        <td>${items?.price ?? 0} x {items?.quantity} = ${items?.price * items?.quantity}</td>
                                        <td>
                                            <div className="d-flex justify-content-center">
                                                <Button onClick={() => handleIncrement(items.id)} variant="success">+</Button>
                                                <Form.Control className="www mx-1" type="text" readOnly value={items?.quantity} />
                                                <Button disabled={items.quantity < 2 ? true : false} onClick={() => handleDecrement(items.id)} variant="danger" >-</Button>

                                            </div>
                                        </td>
                                        <td className="text-center "><Button variant="dark" className="bg-black" onClick={() => handleShow(items.id)}><FaTrashRestore className="bbb" /></Button></td>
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