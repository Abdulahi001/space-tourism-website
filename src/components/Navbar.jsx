
import { useState } from 'react'
import Logo from '../img/shared/logo.svg'
import closeButton from '../img/shared/icon-close.svg' 
import hamburgerButton from '../img/shared/icon-hamburger.svg' 
export default function Navbar(props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
     

                  <nav className='flex navbar'>
                     <picture>
                      <img  src={Logo} alt="Logo" />
                    </picture>

                    <img onClick={() => setIsMenuOpen(true)}  className='open-icon' src={hamburgerButton} alt="open menu icon" />
                    <ul className={`primary-navgation flex underline-indicators ${isMenuOpen ? 'menu-open' : ''}`} >
                      <img className='close-icon' src={closeButton} onClick={() => setIsMenuOpen(false)} alt="colse button" />
                      <li onClick={() =>{
                        setIsMenuOpen(false)
                         props.setActivePage("home")
                         }} className={props.activePage === "home" ? "active" : ""}><a className="uppercase text-accent letter-spacing-2 fs-200" href="#"><span>01</span>Home</a></li>

                      <li onClick={() =>{
                        setIsMenuOpen(false)
                         props.setActivePage("destination")}} className={props.activePage === "destination" ? "active" : ""}><a className="uppercase text-accent letter-spacing-2 fs-200" href="#"><span>02</span>Destination</a></li>

                      <li onClick={() =>{
                        setIsMenuOpen(false)
                         props.setActivePage("crew")}} className={props.activePage === "crew" ? "active" : ""}><a className="uppercase text-accent letter-spacing-2 fs-200" href="#"><span>03</span>Crew</a></li>
                      <li onClick={() =>{
                        setIsMenuOpen(false)
                         props.setActivePage("technology")}} className={props.activePage === "technology" ? "active" : ""}><a className="uppercase text-accent letter-spacing-2 fs-200" href="#"><span>04</span>Technology</a></li>
                    </ul>

                   
                  </nav>
                   
 
  )
}