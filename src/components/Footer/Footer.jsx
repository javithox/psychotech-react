import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-container">
            <p className="site-name">Psychotech</p>
            <p className="additional-information">© 2023 Psychotech. All rights reserved.</p>
            <nav className="footer-index">
                <ul className="footer-nav">
                    <li className="nav-footer-container"><a href="#">Privacy Policy</a></li>
                    <li className="nav-footer-container"><a href="#">Terms of Service</a></li>
                    <li className="nav-footer-container"><a href="#">Contact Us</a></li>
                </ul>
            </nav>
            <input className="newsletter" type="email" placeholder="Subscribe to our newsletter" />
            <button className="subscribe-button">Subscribe</button>
        </footer>
    );
};

export default Footer;