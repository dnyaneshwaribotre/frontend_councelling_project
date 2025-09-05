import React from 'react'
import Homepage from './Pages/Homepage'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Navbar from './Componats/Navbar'

const App = () => {
  return (
    <>
    <Router>
        <Navbar/>
      <Routes>
        <Route path='/' element={<Homepage/>}/>
         <Route path='/about' element={<h1>AboutPage</h1>}/>
          <Route path='/counselor' element={<h1>Councler</h1>}/>
           <Route path='/service' element={<h1>ServicePage</h1>}/>
            <Route path='/pricing' element={<h1>PricingPage</h1>}/>
             <Route path='/blog' element={<h1>blogPage</h1>}/>
              <Route path='/contact' element={<h1>contactPage</h1>}/>

        
      </Routes>
    </Router>
    
    </>
  )
}

export default App