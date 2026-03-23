import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Mainpage from './Components/Mainpage'
import Home from './Components/Home'
import Header from './Components/Header'
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";



function App() {

  return (
    <>
      <BrowserRouter>
      <ToastContainer position='top-right' autoClose={2000} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mainpage" element={<Mainpage />} />
          <Route path="/header" element={<Header />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
