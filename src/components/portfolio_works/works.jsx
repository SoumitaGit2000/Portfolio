import React from 'react'
import './works.css'
import port1 from 'D:/React_JS_2025/portfolio/portfolio/src/Photos/portfolio-1.jpg'
import url from 'D:/React_JS_2025/portfolio/portfolio/src/Photos/urlshortner.png'

const Works = () => {
  return (
    <section className="works">
        <h2 className="worktitle">My Portfolio</h2>
        <span className="workdesc">"I take pride to paying attention on smallest detailsand making sure that my work is pixel perfect. I am excited to bring my skills and experience to help businesses achieve their goals and create a strong online presence.Here are some projects that I buit."</span>
        <div className="workimgs">
            <a href="https://blogging-sypt.onrender.com" target="_blank" rel="noreferrer"><img src={port1} alt="" className="workimg1" /></a>
            <a href="https://urlshortner-0307.onrender.com/"  target="_blank" rel="noreferrer"><img src={url} alt="" className="workimg" /></a>
        </div>
        <button className="workbtn">See more</button>
    </section>
  );
}

export default Works
