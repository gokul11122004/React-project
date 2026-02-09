import React from 'react'
import { Link } from 'react-router-dom'
export default function Navbar() {
  return (
    <div>
        <nav>
           
                <ul className='navbar'>
                    <li ><Link className='menu' to="Home"><h3>Home</h3></Link></li>
                    <li ><Link  className='menu'  to="About" ><h3>About</h3></Link></li>
                    <li ><Link  className='menu'  to="Contact" ><h3>Contact</h3></Link></li>
                    <li ><Link  className='menu'  to="Login" ><h3>Login</h3></Link></li>
                    
                </ul>
            
        </nav>
      
    </div>
  )
}
