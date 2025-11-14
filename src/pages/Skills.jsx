
import React from 'react';

export default function Skills(){ 
  return (
    <section className="skills" id="skills">
      <h2 className="title">My <span>Skills</span></h2>
      <div className="wrapper">
          <div className="skill-content">
              <h3 className="skill-title">Language</h3>
              <div className="skill-box skill-box1">
                  <div className="single-skill">
                      <span className="topic">HTML</span>
                      <span className="topic">90%</span>
                  </div>
                  <div className="bar-side">
                      <div className="bar bar-1"></div>
                  </div>
                  <div className="single-skill">
                      <span className="topic">CSS</span>
                      <span className="topic">80%</span>
                  </div>
                  <div className="bar-side">
                      <div className="bar bar-2"></div>
                  </div>
                  <div className="single-skill">
                      <span className="topic">JavaScript</span>
                      <span className="topic">70%</span>
                  </div>
                  <div className="bar-side">
                      <div className="bar bar-3"></div>
                  </div>
              </div>
          </div>
          <div className="skill-content">
              <h3 className="skill-title">Language</h3>
              <div className="skill-box skill-box2">
                  <div className="single-skill">
                      <span className="topic">HTML</span>
                      <span className="topic">90%</span>
                  </div>
                  <div className="bar-side">
                      <div className="bar bar-1"></div>
                  </div>
                  <div className="single-skill">
                      <span className="topic">CSS</span>
                      <span className="topic">80%</span>
                  </div>
                  <div className="bar-side">
                      <div className="bar bar-2"></div>
                  </div>
              <div className="single-skill">
                  <span className="topic">JavaScript</span>
                  <span className="topic">70%</span>
              </div>
                  <div className="bar-side">
                      <div className="bar bar-3"></div>
                  </div>
              </div>
          </div>
      </div>
    </section>
  )
}
