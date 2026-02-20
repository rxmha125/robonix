import React from 'react';

export default function Navbar() {
    return (
        <header className="navbar glass-panel">
            <div className="navbar-container">
                <div className="navbar-logo">
                    RoboNix
                </div>
                <nav className="navbar-links">
                    <a href="#about" className="nav-link">About</a>
                    <a href="#solutions" className="nav-link">Solutions</a>
                    <a href="#technology" className="nav-link">Technology</a>
                </nav>
                <div className="navbar-cta">
                    <button className="btn-primary-small">Get Started</button>
                </div>
            </div>
        </header>
    );
}
