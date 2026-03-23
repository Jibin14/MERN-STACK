
import {Container, Row } from "react-bootstrap";
import ProductCol from "../componentsss/ProductCol";

const Products = ({product}) => {

    
    
    return (
        <>
        
        <Container className="mt-4">
            <h2 className="fw-bold text-center">Products</h2>
        <Row>
            {product.map((element,index)=>(
        
                <ProductCol key={index} element={element} />
            ))}
        </Row>
       </Container>
        

        </>
    )
}
export default Products;