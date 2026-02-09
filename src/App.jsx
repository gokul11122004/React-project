
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Navbar'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Login from './Login'

function App() {
 

  return (
    <>
      <div>
        <Navbar/>
        <Routes>
         <Route path='Home'element={<Home/>} />
         <Route path='About' element={<About/>}/>
         <Route path='Contact'element={<Contact/>} />
         <Route path='Login' element={<Login/>}/>
        </Routes>

       
      </div>
      
    </>
  )
}

export default App
