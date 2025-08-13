import React from 'react'
import './skills.css'
import port1 from 'D:/React_JS_2025/portfolio/portfolio/src/Photos/ract.png'
import port4 from 'D:/React_JS_2025/portfolio/portfolio/src/Photos/nodejs.webp'
import port5 from 'D:/React_JS_2025/portfolio/portfolio/src/Photos/aiml.png'
import port6 from 'D:/React_JS_2025/portfolio/portfolio/src/Photos/db-icon.jpg'

const Skills = () => {
  return (
    <section className="skills">
      <span className="title">What I do</span><br />
      <span className="decs">"I design and develop responsive, user-friendly web applications using Node.js, Express, and MongoDB.Skilled in cloud deployment, automation, and intelligent systems.I create scalable, efficient solutions with clean, maintainable code.Passionate about transforming ideas into impactful digital experiences."</span>
      <div className="skillbars">
        <div className="skillbar">
            <img src={port1} alt="" className="skillbarimg" />
            <div className="text">
                <h2>React JS</h2>
                <p style={{fontSize:'1.1rem'}}>"Building fast, interactive, and scalable front-end applications."</p>
            </div>
        </div>
        <div className="skillbar">
            <img src={port4} alt="" className="skillbarimg" />
            <div className="text">
                <h2>Node JS</h2>
                <p style={{fontSize:'1.1rem'}}>"Creating secure, high-performance back-end APIs and services."</p>
            </div>
        </div>
        <div className="skillbar">
            <img src={port5} alt="" className="skillbarimg" />
            <div className="text">
                <h2>AI ML</h2>
                <p style={{fontSize:'1.1rem'}}>"Developing intelligent systems that learn and adapt from data."</p>
            </div>
        </div>
        <div className="skillbar">
          <img src={port6} alt="Database Management" className="skillbarimg"/>
          <div className="text">
            <h3>Database Management</h3>
            <p style={{fontSize:'1.1rem'}}>"Designing and optimizing SQL & NoSQL databases."</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
