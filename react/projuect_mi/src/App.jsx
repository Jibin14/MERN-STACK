import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './componentsss/Header';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Footer from './componentsss/Footer';
import About from './pages/About';
import Products from './pages/Products';
import Cart from './componentsss/Cart';
import { useState } from 'react';
import ProductDetails from './componentsss/ProductDetails';
import { ToastContainer } from 'react-toastify';
import Login from './componentsss/Login';
import Register from './componentsss/Register';
import AddProduct from './componentsss/admin/AddProduct';
import ListProduct from './componentsss/admin/ListProduct';
import EditProduct from './componentsss/admin/EditProduct'
import { useSelector } from 'react-redux';
import ProtectedRoutes from './utils/protectedRoutes';
import ListUser from './componentsss/admin/ListUser';
import "./App.css"
import Contact from './pages/Contact';

function App() {
  const [cartItems, setCartItems] = useState(0);
  const {products} = useSelector((state)=>state.productState);
  const product = [
    { id: 1, name: 'Honda NSX', price: 5040, image: '/honda.avif', description: 'The Honda NSX is a high-performance sports supercar developed by Honda to combine supercar speed with everyday reliability.' },
    { id: 2, name: 'Lamborghini Urus', price: 5030, image: '/urus.avif', description: 'The Lamborghini Urus is a high-performance luxury SUV that blends supercar DNA with everyday practicality.' },
    { id: 3, name: 'Ford Mustang', price: 5060, image: '/m.avif', description: 'The Ford Mustang is an iconic American muscle car known for its powerful performance, bold design, and rich heritage.' },
    { id: 4, name: 'BMW 5 Series', price: 5009, image: '/b.webp', description: 'BMW (Bayerische Motoren Werke) is a renowned German luxury automobile brand known for combining performance, comfort, and advanced engineering.' },
    { id: 5, name: 'Maserati Levante', price: 5007, image: '/mas.jpg', description: 'The Maserati Levante S Q4 GranSport Esteso Novitec is a high-performance luxury SUV that combines Italian elegance with enhanced sportiness and power.' },
    { id: 7, name: 'Mercedes-Benz', price: 5005, image: '/be.jpg', description: 'Mercedes-Benz AMG is the high-performance division of Mercedes-Benz, known for creating powerful, luxury-focused performance vehicles.' },
    { id: 8, name: 'Land Rover Defender', price: 5002, image: '/defe.webp', description: 'The Land Rover Defender is a rugged luxury off-road SUV known for its durability, versatility, and iconic design.' },
    { id: 9, name: 'Porsche 911', price: 5005, image: '/9.avif', description: 'The Porsche 911 is an iconic sports car renowned for its timeless design, precision engineering, and exceptional performance.' },
    { id: 10, name: 'Bentley', price: 5004, image: '/bent.jpg', description: 'Bentley Motors is a British luxury automobile manufacturer renowned for its exceptional craftsmanship, refined performance, and timeless elegance.' },
    { id: 11, name: 'Toyota Supra Mk4', price: 5004, image: '/su.png', description: 'The Toyota Supra Mk4 (A80) is an iconic Japanese sports car celebrated for its legendary performance and tuning potential.' },
    { id: 12, name: 'Nissan GT-R Nismo', price: 5003, image: '/gt.jpg', description: 'The Nissan GT-R NISMO is a high-performance super sports car engineered for extreme speed and precision.' },
    { id: 13, name: 'Chevrolet Camaro', price: 5005, image: '/che.png', description: 'The Chevrolet Camaro is an iconic American muscle car known for its bold styling, powerful performance, and racing heritage.' }


  ]


  return (
    <>
      <BrowserRouter>
        <Header cartItems={cartItems} />
        <ToastContainer position="top-center" autoClose={2000} />
        <Routes>
          <Route path='/' element={<Home product={product} setCartItems={setCartItems} cartItems={cartItems} />} />
          <Route path='/products' element={<Products product={product} setCartItems={setCartItems} cartItems={cartItems} />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/details/:id' element={<ProductDetails product={product} />} />
          <Route path='/admin/add-product' element={<ProtectedRoutes>
            <AddProduct  />
          </ProtectedRoutes>} />
          <Route path='/admin/list-product' element={<ProtectedRoutes>
            <ListProduct  />
          </ProtectedRoutes>} />
          <Route path='/admin/edit-product/:id' element={<ProtectedRoutes>
            <EditProduct  />
          </ProtectedRoutes>} />
          <Route path='/admin/list-user' element={<ProtectedRoutes>
            <ListUser  />
          </ProtectedRoutes>} />
          

        </Routes>
        <Footer />
      </BrowserRouter>



    </>
  )
}

export default App
