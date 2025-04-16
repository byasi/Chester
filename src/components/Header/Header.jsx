import React, { useState } from 'react';
import { Link } from "react-router-dom";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header>
      <div className="header-area header-transparent">
        <div className="main-header header-sticky">
          <div className="container-fluid">
            <div className="row align-items-center">
              <div className="col-xl-2 col-lg-2 col-md-1">
                <div className="logo">
                  <Link to="/">
                    <img src="./assets/images/chester.png" alt="" height={100} />
                  </Link>
                </div>
              </div>
              <div className="col-xl-10 col-lg-10 col-md-10">
                <div className="menu-main d-flex align-items-center justify-content-end">
                  <div className="main-menu f-right d-none d-lg-block">
                    <nav>
                      <ul id="navigation">
                        <li className={window.location.pathname === '/' ? 'active' : ''}><Link to="/">Home</Link></li>
                        <li className={window.location.pathname === '/about' ? 'active' : ''}><Link to="/about">About</Link></li>
                        <li className={window.location.pathname === '/services' ? 'active' : ''}><Link to="/services">Services</Link></li>
                        <li className={window.location.pathname === '/contact' ? 'active' : ''}><Link to="/contact">Contact</Link></li>
                      </ul>
                    </nav>
                  </div>
                  <div className="header-right-btn f-right d-none d-lg-block">
                    <a href="#" className="btn header-btn">+256-704-559-113</a>
                  </div>
                </div>
              </div>
              <div className="col-12 d-block d-lg-none mobile_menu">
                <button onClick={toggleMenu} className="menu_toggle" style={{ position: 'absolute', right: '20px', top: '-20px' }}>
                  <i className="fas fa-bars"></i>
                </button>
                {isOpen && (
                  <nav>
                    <ul>
                      <li><Link to="/">Home</Link></li>
                      <li><Link to="/about">About</Link></li>
                      <li><Link to="/services">Services</Link></li>
                      <li><Link to="/contact">Contact</Link></li>
                    </ul>
                  </nav>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};