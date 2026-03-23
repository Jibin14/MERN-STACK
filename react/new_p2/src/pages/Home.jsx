import { Container, Row } from "react-bootstrap"
import './Home.css'
import HomeCaursol from "../componentsss/HomeCaursol"
import About from "./About";
import Contact from "./Contact";
import { useSelector } from "react-redux";
import Product from "../componentsss/Product";
import { useContext } from "react";
import {ProductContext} from "../context/ProductContext";

const Home = () => {
    // const { products } = useSelector(state => state.productState) || [];

    // console.log("llll",products);
    

    const {products} = useContext(ProductContext);
    return (
       <>
       <HomeCaursol />
       <Container className="my-4">

       <Row>
                    {products?.map((item, index) => (
                        <Product key={index} product={item} />
                    ))}

                </Row>

       </Container>
       <About />
       <Contact />
      
       

        
        
        </>
    )
}
export default Home;