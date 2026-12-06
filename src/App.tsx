import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Events } from './components/Events';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Profile } from './components/Profile';
import { Projects } from './components/Projects';
import { Studies } from './components/Studies';

export default function App() {
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <Nav />
      <main id="contenido">
        <Hero />
        <Profile />
        <Experience />
        <Studies />
        <Certifications />
        <Events />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
