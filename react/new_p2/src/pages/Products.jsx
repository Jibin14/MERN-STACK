
import {Container, Row } from "react-bootstrap";

import { useSelector } from "react-redux";
import Product from "../componentsss/Product";

const Products = () => {
    const {products} = useSelector(state => state.productState)
    
     const truncateText = (str,maxLength)=>{
        if(str.length>maxLength){
           return (str.substring(0, maxLength)+"...")
        }
        else{
            return str;
        }
            
    }
      const handleAddToKart = () => {
        setCartItems(cartitems + 1)
    }


    
    
    return (
        <>
        
        <Container className="mt-4">
            <h2 className="fw-bold text-center">Products</h2>
        <Row>
            {products.map((product,index)=>(
        
                <Product key={index} product={product} />
            ))}
        </Row>
       </Container>
        

        </>
    )
}
export default Products;