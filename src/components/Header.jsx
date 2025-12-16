import React from 'react'
import { Package } from 'lucide-react'

const Header = () => {

const siteName = 'TRACKING-SITE'

return (
<header className="header">
<div className="container">
<div className="header-content">
<div className="logo">
<Package size={3} />
          <span>TRACKING-SITE</span>
        </div>
          <nav className="nav">
      <a href="#home" className="active">Home</a>
      <a href="#about">About</a>
      <a href="#services">Services</a>
      <a href="#contact">Contact</a>
    </nav>
  </div>
</div>
  </header>

);
};

export default Header;