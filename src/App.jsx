import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Section from './components/Section';
import Section_one from './components/Section_one';
import Section_two from './components/Section_two';
import Section_three from './components/Section_three';
import Section_four from './components/Section_four';
import Section_five from './components/Section_five';
import Section_six from './components/Section_six';
import Section_seven from './components/Section_seven';
import Section_eight from './components/Section_eight';
import Footer from './components/Footer';
const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Section/>
      <Section_one/>
      <Section_two/>
      <Section_three/>
      <Section_four/>
      <Section_five/>
      <Section_six/>
      <Section_seven />
      <Section_eight/>
      <Footer/>
    </div>
  );
}

export default App;
