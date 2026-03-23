import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home';
import Footer from './components/Footer';
import { ToastContainer } from 'react-toastify';
import "./App.css";
import MoviePage from './components/MoviePage';
import Tvshow from './components/Tvshow';
import Anime from './components/Anime';
import Search from './components/Search';
import Enpage from './components/Enpage';
import Login from './components/Login';
import Register from './components/Register';
import Help from './components/Help';

function App() {


  return (
    <>

      <BrowserRouter>
        <div className="app-wrapper">
          <Header />
          <ToastContainer position='top-center' autoClose={2000} />
          <main className="main-content">
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/movie' element={<MoviePage />} />
              <Route path='/tv' element={<Tvshow />} />
              <Route path='/anime' element={<Anime />} />
              <Route path='/search' element={<Search />} />
              <Route path='/enpage' element={<Enpage />} />
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route path='/help' element={<Help />} />

              
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>

    </>
  )
}

export default App
