import { useRef } from 'react';
import Home from './Home';
import Content1 from './content1';
import Content2 from './content2';
import Content3 from './Content3';
import Content4 from './Content4';
import Content5 from './content5';
import Content6 from './Content6';
import Content7 from './Content7';
import Content8 from './Content8';
import Content9 from './Content9';
import Content10 from './Content10';
import Content11 from './Content11';
import Content12 from './Content12';
import Content13 from './Content13';
import Content14 from './Content14';
import Footer from './Footer';
function App() {
  const servicesRef = useRef(null);   
  const pricingRef = useRef(null);    
  const teamRef = useRef(null);
  const aboutRef = useRef(null);
  const homeRef = useRef(null);
  const contactRef = useRef(null);
  return (
    <>
    <div className="">
      <div ref={homeRef} className="homebg"><Home servicesRef={servicesRef}
        pricingRef={pricingRef} teamRef={teamRef} aboutRef={aboutRef} homeRef={homeRef} contactRef={contactRef}/></div>
      <div ref={aboutRef} className="Content1"><Content1/></div>
      <div className="Content2"><Content2/></div>
      <div className="Content3"><Content3/></div>
      <div className="Content4"><Content4/></div>
      <div ref={teamRef} className="Content5"><Content5/></div>
      <div ref={servicesRef} className="Content6"><Content6/></div>
      <div className="Content7"><Content7/></div>
      <div className="Content8"><Content8/></div>
      <div ref={contactRef} className="Content9"><Content9/></div>
      <div className="Content10"><Content10/></div>
      <div className="Content11"><Content11/></div>
      <div ref={pricingRef} className="Content12"><Content12/></div>
      <div className="Content12"><Content13/></div>
      <div className="Content12"><Content14/></div>
      <div className="Content12"><Footer/></div>
    </div>
    </>
  )
}

export default App