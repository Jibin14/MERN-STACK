import Carousel from 'react-bootstrap/Carousel';
import "./HomeCaursol.css"
import slides from "../assets/slides/bmw3.jpg"


function HomeCaursol() {
  return (
    <Carousel className='c1'>
      <Carousel.Item>
        <img className='im1' src="/bmw1.jpg" alt="error" />
        <Carousel.Caption>
          {/* <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p> */}
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className='im1' src="/bmw2.jpg" alt="error" />
        <Carousel.Caption>
          {/* <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p> */}
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className='im1' src={slides} alt="error" />
        <Carousel.Caption>
          {/* <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur. */}
          {/* </p> */}
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className='im1' src="/bmw4.jpg" alt="error" />
        <Carousel.Caption>
          {/* <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p> */}
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className='im1' src="https://4kwallpapers.com/images/walls/thumbs_2t/17098.jpg" alt="error" />
        <Carousel.Caption>
          {/* <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p> */}
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default HomeCaursol;