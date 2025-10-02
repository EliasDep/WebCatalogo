import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import './navbar.css'


const Navbar = () => {

    const [open, setOpen] = useState(false)

    return (

        <header className="navbar">

            <div className="navbar-logo">🥜 Naturalmente</div>

            <nav>

                <ul className={ `nav-links ${open ? "active" : ""}` }>

                    <li><a href='#' onClick={ () => setOpen(false) }>Inicio</a></li>
                    <li><a href='#productos' onClick={ () => setOpen(false) }>Productos</a></li>
                    <li><a href='#contacto' onClick={ () => setOpen(false) }>Contacto</a></li>

                </ul>

            </nav>

            <button className="menu-btn" onClick={ () => setOpen(!open) }>
                {open ? <FaTimes /> : <FaBars />}
            </button>

        </header>
    )
}

export default Navbar
