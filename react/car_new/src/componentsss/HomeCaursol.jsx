import Carousel from 'react-bootstrap/Carousel';
import "./HomeCaursol.css"


function HomeCaursol({product = []}) {
  return (
   <Carousel className='c1'>
        {product.map((element,index)=>(
          <Carousel.Item key={index}>
        <img className='im1' src={element?.image ?? null} alt={element.name} />
        <Carousel.Caption>
          {/* <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p> */}
        </Carousel.Caption>
      </Carousel.Item>
          
        ))}
    </Carousel>
  );
}

export default HomeCaursol;