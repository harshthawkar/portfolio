
import React from 'react';

export default function Contact(){ 
  return (
    <section className="contact" id="contact">
      <h2 className="title">Contact<span>Me</span></h2>
      <form action="#" id="">
          <div className="input-box">
      <input type="text" required placeholder="Full Name"/>
      <input type="email" required placeholder="Email"/>
          </div>
          <div className="input-box">
      <input type="tel" required placeholder="Mobile Number"/>
      <input type="email" required placeholder="Subject For"/>
          </div>
      <textarea name="" id="" cols="30" rows="10" placeholder="Message" required></textarea>
      <input type="submit" value="Send Message" className="btn"/>
      </form>
    </section>
  )
}
