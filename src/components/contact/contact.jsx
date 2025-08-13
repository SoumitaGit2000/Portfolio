import React, { useRef } from 'react'
import './contact.css'
import fb from 'D:/React_JS_2025/portfolio/portfolio/src/Photos/fb_logo.jpg'
import insta from 'D:/React_JS_2025/portfolio/portfolio/src/Photos/insta_logo.jpg'
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const sendEmail = (e) => {
      e.preventDefault();
      emailjs.sendForm('service_z394qlp', 'template_qylw47x', form.current, {
          publicKey: 'tAvajWG-l5NmHrVAC',})
          .then((result) => {console.log('SUCCESS!',result.text);
          e.target.reset();
          alert('Email Send!')
          }, // Optional: Add a success message or clear the form
          (error) => { console.log('FAILED...', error.text);// Optional: Display an error message
},);};
  return (
      <section className="contact1">
        <div className="clients">
            <h1 className="heading">Contact Me</h1>
            <center><p className="contdesc">Please fill out the form below to discuss any work opportunities.</p></center>
            <form action="submit" className="form" ref={form} onSubmit={sendEmail}>
                <input name='your_name' type="text" className="name" placeholder='Your name'/>
                <input name='your_email' type="email" className="email" placeholder='Your email'/>
                <textarea name="message" className='msg' rows='5' placeholder='Your address'></textarea>
                <button className="btn" type='submit' value='Send'>Submit</button>
                <div className="links">
                    <a href="https://www.facebook.com/profile.php?id=100004820134084" target="_blank" rel="noreferrer">
                        <img src={fb} alt="Facebook" className="link" />
                    </a>

                    <a href= "https://www.instagram.com/__sou.mita__/" target="_blank" rel="noreferrer">
                      <img src={insta} alt="Instagram" className="link" /></a>
                </div>
            </form>
        </div>
      </section>
  )
}

export default Contact
