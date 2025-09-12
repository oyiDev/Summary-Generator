import React from 'react';
import '../styles/SideBar.css';

const Sidebar: React.FC = () => {
  return (
    <div className='sidebar'>
      <img src='FtapLogo-trans.png' />
      <ul className='sidebar-links'>
        <li>
          <a href='/'>Summary generator</a>
        </li>
        <li>
          <a href='/toolboxverifier'>Toolbox verifier</a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
