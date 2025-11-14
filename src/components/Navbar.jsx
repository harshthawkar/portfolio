
import React from 'react';

export default function Navbar() {
  return (
    <header className="header">
      <a href="#" className="logo">Harsh</a>
      <i className='bx bx-menu' id="menu" style={{color:'#ffffff'}}></i>
      <nav className="navbar">
          <a href="#home" style={{"--vlr":1}} className="active">Home</a>
          <a href="#about" style={{"--vlr":2}}>About Me</a>
          <a href="#education" style={{"--vlr":3}}>Education</a>
          <a href="#skills" style={{"--vlr":4}}>Skills</a>
          <a href="#contact" style={{"--vlr":5}}>Contact Me</a>
      </nav>
    </header>
  );
}
