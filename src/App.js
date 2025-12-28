import React from 'react'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home/Home';
import Properties from './pages/Properties/Properties';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';



function App () {
  return (
    <BrowserRouter>
    <Navbar/>
    <main className='min-h-screen'>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/properties' element={<Properties/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>

      </Routes>

    </main>
    <Footer />
    </BrowserRouter>
  )
}

export default App