import AdminPanel from './AdminPanel';
import Backdrop from './Backdrop';
import Footer from './Footer';
import Header from './Header';
import Hero from './Hero';
import Overlays from './Overlays';
import AboutMe from './AboutMe';
import Contact from './Contact';
import Dsa from './Dsa';
import Foundation from './Foundation';
import HowIWork from './HowIWork';
import Moments from './Moments';
import MyPath from './MyPath';
import Projects from './Projects';
import Proposals from './Proposals';
import Publications from './Publications';
import Research from './Research';
import Results from './Results';
import Skills from './Skills';
import Startup from './Startup';
import Studies from './Studies';
import Teaching from './Teaching';

// The whole page. Change the order here, or in the admin under "Sections and effects"
export default function Site({ admin = false }: { admin?: boolean }) {
  return (
    <>
      <Header />
      <Backdrop />
      <main id="site">
        <Hero />
        <Research />
        <HowIWork />
        <Publications />
        <Proposals />
        <Startup />
        <Studies />
        <Foundation />
        <Dsa />
        <Projects />
        <Teaching />
        <Skills />
        <Moments />
        <AboutMe />
        <MyPath />
        <Results />
        <div id="own" />
        <Contact />
      </main>
      <Overlays />
      <Footer />
      {admin && <AdminPanel />}
    </>
  );
}
