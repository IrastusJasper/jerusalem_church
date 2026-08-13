import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.jpeg';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <>
           <nav className="navbar">
                <div className="navbar-logo">
                    <img src={logo} alt="Logo"/>
                </div>

                <div className="navbar-menu">
                    <ul className="navbar-menu-list">
                        <li className="navbar-menu-item">
                            <Link to="/" className={isActive('/') ? 'nav-button active' : 'nav-button'}>Home</Link>
                        </li>
                        <li className="navbar-menu-item">
                            <Link to="/about" className={isActive('/about') ? 'nav-button active' : 'nav-button'}>About</Link>
                        </li>
                        <li className="navbar-menu-item">
                            <Link to="/contact" className={isActive('/contact') ? 'nav-button active' : 'nav-button'}>Contact</Link>
                        </li>
                        <li className="navbar-menu-item">
                            <Link to="/media" className={isActive('/media') ? 'nav-button active' : 'nav-button'}>Media</Link>
                        </li>
                    </ul>
                </div>
           </nav>
        </>
    );
}

export default Navbar;
