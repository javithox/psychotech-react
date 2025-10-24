import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-text">
                <h2>TIENDA ONLINE</h2>
                <p>Producto</p>
                <p><strong>hasta 90% de descuento en Black Friday</strong></p>
            </div>
            <div className="hero-img">
                <img src="path/to/your/image.png" alt="Promotional" height="250" width="1050" />
            </div>
            <div className="hero-button">
                <button className="button-highlights">
                    <img src="https://png.pngtree.com/png-clipart/20250515/original/pngtree-modern-desktop-computer-png-image_20978094.png" height="25" width="25" alt="Highlight" />
                </button>
            </div>
        </section>
    );
};

export default Hero;