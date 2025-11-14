
import React from 'react';

export default function About(){ 
  return (
    <section className="about" id="about">
      <h2 className="title">About <span>Me</span></h2>
      <img src="/img/harshbhai.jpg" alt="" className="aboutImg" />
      <div className="text-content2">
          <h2>Frontend Developer</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste asperiores molestiae nemo ipsam porro nam
    nesciunt repudiandae voluptates blanditiis soluta eum, tempora explicabo optio corrupti ullam quidem
    magnam quaerat qui dolorem architecto in dignissimos! Nostrum fugit, modi sed fugiat possimus maxime
    voluptates ea molestiae animi, nesciunt inventore libero hic. Consectetur praesentium facere aut
    perspiciatis voluptate. Nam sunt perspiciatis quasi rem.</p>
          <button className="btn">Read More</button>
      </div>
    </section>
  )
}
