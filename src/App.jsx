import React from 'react'
import Homepage from './Pages/Homepage'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Navbar from './Componants/Navbar'
import AboutPage from './Pages/AboutPage'
import Footer from './Pages/Footer'
import Footersection from './Pages/Footersection'
import Counselor from './Pages/Counselor'
import Service from './Componants/Service'
import Pricing from './Componants/Pricing'
import Blog from './Componants/Blog';
import Contact from './Componants/Contact'

const App = () => {
  return (
    <>
    <Router>
        <Navbar/>
      <Routes>
        <Route path='/' element={<Homepage/>}/>
         <Route path='/about' element={<AboutPage/>}/>
          <Route path='/counselor' element={<Counselor/>}/>
           <Route path='/service' element={<Service/>}/>
            <Route path='/pricing' element={<Pricing/>}/>
             <Route path='/blog' element={<Blog/>}/>
              <Route path='/contact' element={<Contact/>}/>

        
      </Routes>
      <Footer/> 
    </Router>
    
    </>
  )
}

export default App