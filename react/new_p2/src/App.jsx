import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './componentsss/Header';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Footer from './componentsss/Footer';
import About from './pages/About';
import Products from './pages/Products';
import Cart from './componentsss/Cart';
import { useContext, useEffect} from 'react';
import ProductDetails from './componentsss/ProductDetails';
import { ToastContainer } from 'react-toastify';
import Login from './componentsss/Login';
import Register from './componentsss/Register';
import AddProduct from './componentsss/admin/AddProduct';
import ListProduct from './componentsss/admin/ListProduct';
import EditProduct from './componentsss/admin/EditProduct'
import { useDispatch} from 'react-redux';
import ProtectedRoutes from './utils/protectedRoutes';
import ListUser from './componentsss/admin/ListUser';
import "./App.css"
import Contact from './pages/Contact';
import axios from 'axios';
import { setpoduct } from './redux/productSlice';
import {ProductContext} from './context/ProductContext'
import Error from './componentsss/Error';

function App() {
  const {setAllProducts} = useContext(ProductContext)
  const dispatch = useDispatch()
  useEffect(() => {
    const fetchProduct = async () => {
      try {

        const { data } = await axios.get("https://fakestoreapi.com/products");
        // console.log("---->",data);

        // setproduct(data)
        // dispatch(setpoduct(data))
        // console.log("vhchbxcvc");
        setAllProducts(data)



      } catch (error) {
        console.log(error.message);

      }
    }
    fetchProduct();
  }, [])
  // fetchData();
  // const [cartItems, setCartItems] = useState(0);
  // const {products} = useSelector((state)=>state.productState);
  // const product = [
  //   { id: 1, name: 'Ladies red coat', price: 100.0, productPhoto: '/1.avif',discription:"Amazing ladies red coat made up of full cotton" },
  //   { id: 2, name: 'Sky blue shirt', price: 205.0, productPhoto: '/2.avif',discription:"Amazing men blue shirt made up of full cotton" },
  //   { id: 3, name: 'ladies white top with blue jeans', price: 150.0, productPhoto: '/3.avif' ,discription:"Amazing ladies cotton white top and blue jeans"},
  //   { id: 4, name: 'Lite rose mens T-shirt', price: 120.0, productPhoto: '/4.avif',discription:"Cotton Lite rose mens T-shirt" },
  //   { id: 5, name: 'Black and yellow check shirt', price: 260.0, productPhoto: '/5.avif',discription:"Black and yellow check shirt with good stiching and good quality" },
  //   { id: 6, name: 'Ladies Gray top ', price: 780.0, productPhoto: '6.avif',discription:"Ladies Gray top tite fit" },
  //   { id: 7, name: 'Brown over cote', price: 570.0, productPhoto: '7.avif',discription:"Brown over cote for ladies with good quaility" },
  //   { id: 8, name: 'Blue shirt with white line', price: 670.0, productPhoto: '8.avif',discription:"Blue shirt with white line for mens full cotton and stright fit" },
  //   { id: 9, name: 'Dark blue shirt', price: 740.0, productPhoto: '9.avif',discription:"Dark blue shirt for mens full jeans" },
  //   { id: 10, name: 'Cotton shirt', price: 708.0, productPhoto: '10.avif',discription:"Cotton shirt for mens avilable in all colors" },
  //   { id: 11, name: 'Cotton green T-shirt', price: 800.0, productPhoto: '11.jpg',discription:"Cotton green T-shirt for mens avilable in all colors" },
  //   { id: 12, name: 'Red skirt for women', price: 650.0, productPhoto: '12.avif',discription:"Red skirt for women avilable in all metirals" },
  // ]


  return (
    <>
      <BrowserRouter>
        <Header />
        <ToastContainer position="top-center" autoClose={2000} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/details/:id' element={<ProductDetails />} />
          <Route path='/admin/add-product' element={<ProtectedRoutes requiredRoles={['admin']}>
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
          <Route path='/un-authorized' element={<Error />} />
          

        </Routes>
        <Footer />
      </BrowserRouter>



    </>
  )
}

export default App
