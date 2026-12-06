import { Approach } from './components/Approach';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Learning } from './components/Learning';
import { Nav } from './components/Nav';
import { Profile } from './components/Profile';
import { Projects } from './components/Projects';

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
        <Approach />
        <Journey />
        <Learning />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
