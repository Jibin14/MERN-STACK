import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './componentsss/Header';
import {BrowserRouter,Route,Routes} from 'react-router-dom';
import Home from './pages/Home';
import Footer from './componentsss/Footer';
import About from './pages/About';

function App() {

  return (
    <>
    <BrowserRouter>
    <Header />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      {/* <Route path='/' element={<Home />} /> */}
    </Routes>
    <Footer />
    </BrowserRouter>
      

      
    </>
  )
}

export default App
