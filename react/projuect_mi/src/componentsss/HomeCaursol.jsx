import Carousel from 'react-bootstrap/Carousel';
import "./HomeCaursol.css"


function HomeCaursol({product = []}) {
  return (
   <Carousel className='c1'>
      <Carousel.Item>
        <img className='im1' src="https://i03.appmifile.com/664_operator_in/06/02/2026/9c58dd4d6db64a53437f2c87ca5d7115.jpg?thumb=1&w=5120&f=webp&q=85" alt="error" />
        <Carousel.Caption>
          {/* <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p> */}
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className='im1' src="https://i03.appmifile.com/158_operator_in/06/02/2026/f320adb73ac8eb088a88da91d95341d6.jpg?thumb=1&w=5120&f=webp&q=85" alt="error" />
        <Carousel.Caption>
          {/* <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p> */}
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className='im1' src="https://i03.appmifile.com/212_operator_in/04/02/2026/701c5eaab581ed482fb54dfdd6e27ec6.jpg?thumb=1&w=5120&f=webp&q=85" alt="error" />
        <Carousel.Caption>
          {/* <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur. */}
          {/* </p> */}
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className='im1' src="https://i03.appmifile.com/923_operator_in/07/01/2026/1aaa5bfbf45e9d007463adff459a1c64.jpg?thumb=1&w=5120&f=webp&q=85" alt="error" />
        <Carousel.Caption>
          {/* <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p> */}
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className='im1' src="/sho5.jpg" alt="error" />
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