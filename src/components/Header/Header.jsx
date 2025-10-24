import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo/logo.png';
import './Header.css';

const Header = () => {
    return (
        <header className="main-header">
            <img src={logo} alt="Logo" className="logo" />
            <nav className="main-nav">
                <Link to="/Productos">PRODUCTOS</Link>
                <Link to="/Login" className="login">LOGIN</Link>
                <Link to="/Register" className="register">REGISTRAR USUARIO</Link>
                <Link to="#">NOSOTROS</Link>
                <Link to="#">BLOGS</Link>
                <Link to="#">CONTACTO</Link>
            </nav>
        </header>
    );
};

export default Header;