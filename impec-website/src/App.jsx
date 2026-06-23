import './App.css';
import { Routes, Route } from "react-router-dom";
import Home from './Pages/Home';
import About from './Pages/About';
import Gallery from './Pages/Gallery';
import Contact from './Pages/Contact';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Banner from './components/Banner/Banner';

function App() {
  return (
    <div>
      <Header/>
      <Banner/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/About' element={<About/>} />
          <Route path='/Gallery' element={<Gallery/>} />
          <Route path='/Contact' element={<Contact/>} />
        </Routes>
      <Footer/>
    </div>
)}

export default App
