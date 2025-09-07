import React from 'react';
import '../styles/NavBar.css';

const Navbar: React.FC = () => {
  return (
    <nav className='navbar'>
      <ul className='navbar-links'>
        <li>
          <a href='/generator'>Summary Generator</a>
        </li>
        <li>
          <a href='/Toolbox'>Toolbox Verifier</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
