
import React from 'react';

export default function Home(){ 
  return (
    <section className="home" id="home">
      <div className="text-content">
          <h1>I'm Harsh Thawkar</h1>
          <div className="text-animation">
              <h2>Frontend Developer</h2>
          </div>
          <p> Hi, I’m <b><i><u>Harsh</u></i></b>, a passionate developer dedicated to building seamless and efficient digital experiences. As a frontend developer, I specialize in crafting visually appealing, interactive, and user-friendly interfaces using HTML, CSS, and JavaScript, ensuring an engaging experience for users.

On the backend, I work with Node.js, Python, and PHP, managing databases, APIs, and server logic to ensure smooth performance and functionality. With a strong focus on clean code, scalability, and performance optimization, I aim to bridge the gap between design and technology, delivering innovative solutions that enhance user experiences. </p>
          <div className="btn-section">
              <button className="btn">Hire me</button>
              <button className="btn">Let's Talk</button>
          </div>
          <div className="social-media">
            <i className='bx bxl-github' style={{"--vlr":7}}></i>
            <i className='bx bxl-whatsapp' style={{"--vlr":8}}></i>
            <i className='bx bxl-instagram' style={{"--vlr":9}}></i>
          </div>
      </div>
      <img src="/img/Harsh.jpg" alt="Harsh" />
      <img src="/MdSay.png" alt="" />
    </section>
  )
}
