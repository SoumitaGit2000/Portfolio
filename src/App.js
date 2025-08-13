import Navbar from './components/Navbar/navbar';
import Intro  from './components/Intro/intro';
import Skills from './components/Skills/skills';
import Works from './components/portfolio_works/works'
import Contact from './components/contact/contact'
import Footer from './components/Footer/footer';
function App() {
  return (
   <>
      <Navbar/>
      <Intro/>
      <Skills/>
      <Works/>
      <Contact/>
      <Footer/>
   </>
  );
}

export default App;
