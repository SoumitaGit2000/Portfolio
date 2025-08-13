import React, { useState } from 'react'
import portfolio_logo from 'D:/React_JS_2025/portfolio/portfolio/src/components/Navbar/portfolio-logo.png'
import navbuger from 'D:/React_JS_2025/portfolio/portfolio/src/Photos/nav-burger.png'
import {Link} from 'react-scroll'
import './navbar.css'

const Navbar = () => {
  const [showmenu, setshowmenu] = useState(false);
  return (
   <nav className='navbar'>
      <img src={portfolio_logo} alt="Logo" className='logo'/>

      <img src={navbuger} alt="navbuger" className="mobmenu" onClick={()=>setshowmenu(!showmenu)}/>

      <div className="nav-link" 
          style={window.innerWidth <= 768 ? {display: showmenu ? 'flex' : 'none'} : {}}>
        <Link className="desktopMenu" activeClass='active' to="intro" smooth={true} spy={true} offset={-50} duration={500} onClick={()=>setshowmenu(false)}>Home</Link>
        <Link className="desktopMenu" activeClass='active' to="skills" spy={true} smooth={true} offset={-50} duration={500} onClick={()=>setshowmenu(false)}>About</Link>
        <Link className="desktopMenu" activeClass='active' to="works" spy={true} smooth={true} offset={-90} duration={500} onClick={()=>setshowmenu(false)}>Portfolio</Link>
      </div>

      <button className="contact" onClick={() => { const target = document.getElementsByClassName('contact1')[0];
        if (target) {target.scrollIntoView({ behavior: 'smooth' });}}}>Contact me</button>
   </nav>
  )
}

export default Navbar
