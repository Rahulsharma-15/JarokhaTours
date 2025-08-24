
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Header from './components/common/Header/Header';
import Footer from './components/common/Footer/Footer';
import About from './pages/About';
import Fairs from './pages/Fairs';
import Park from './pages/Park';
import Contact from './pages/Contact';
import Practical from './pages/Practical';
import Booking from './pages/Booking';
import Testimonials from './pages/Testimonials';
import Transportation from './pages/Transportation';

function App() {
  return (
   <>
   <Header/>
   <Routes>
<Route path='/' element={<Home/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/fairs' element={<Fairs/>}/>
<Route path='/park' element={<Park/>}/>
<Route path='/practical' element={<Practical/>}/>
<Route path='/contact' element={<Contact/>}/>
<Route path='/booking' element={<Booking/>}/>
<Route path="/transportation" element={<Transportation/>}/>
<Route path="/testimonials" element={<Testimonials/>}/>

   </Routes>
   <Footer/>
   </>
  );
}

export default App;
