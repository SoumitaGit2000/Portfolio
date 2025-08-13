import React from 'react'
import './intro.css'
// import intropic from './Intro/intro-pic.jpg' // Adjust the path as necessary
import intropic from 'D:/React_JS_2025/portfolio/portfolio/src/components/Intro/intro-pic.jpg'
import {Button, Link} from 'react-scroll'
import hm from 'D:/React_JS_2025/portfolio/portfolio/src/components/Intro/logo.png'
import pdfUrl1 from 'D:/React_JS_2025/portfolio/portfolio/src/components/Intro/Soumita_Banerjee_CV.pdf'

const Intro = () => {
    const onButtonClick = () => {
        const pdfUrl = pdfUrl1; 
        const link = document.createElement("a");
        link.href = pdfUrl;
        link.download = "Soumita_Banerjee_CV.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
  return (
    <section className="intro">
        <div className="container-1">
            <span className="hello">Hello, </span>
            <span className="introtext">I'm <span className="name1">Soumita</span> <br/>Website Developer</span>
            <p className="ptext">Aspiring software engineer with strong skills in web development, cloud technologies, and data analytics.<br/> Seeking opportunities to contribute to 
        innovative projects while expanding my technical expertise.</p>
            <Link><Button className="button" onClick={onButtonClick}>
                <img src={hm} alt="" className="hm" /><p className="hm1">Download Resume</p></Button>
            </Link>
        </div>
        <div className="container-2">
            <img src={intropic} alt="intro-pic" className="bg"/>
        </div>
    </section>
  )
}

export default Intro
