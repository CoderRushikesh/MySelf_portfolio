import React from 'react';
import Navbar from './components/Navbar';
import HeroCard from './components/HeroCard';
import Resons from './components/Resons';
import SkillsTools from './components/SkillsTools';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/foot';

function App() {
  return (
    <div>
      <Navbar />
      <HeroCard />
      <Resons/>
      <SkillsTools/>
      <Experience/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;
