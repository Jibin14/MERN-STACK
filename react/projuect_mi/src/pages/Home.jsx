import { Button, Card, Col, Container, Row } from "react-bootstrap"
import './Home.css'
import HomeCaursol from "../componentsss/HomeCaursol"

import ProductCol from "../componentsss/ProductCol";
import About from "./About";
import Contact from "./Contact";

const Home = ({product, setCartItems, cartItems}) => {

    
    return (
       <>
       <HomeCaursol product={product}/>
       <Container className="my-4">

        <Row>
             {product.map((element, index) => (
        <ProductCol element={element} key={index} />
       ))}
        </Row>
       </Container>
       <About />
       <Contact />
      
       

        
        
        </>
    )
}
export default Home;