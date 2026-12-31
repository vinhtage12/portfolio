import { Reveal } from '@components/Reveal';
import { About } from '@modules/about/About';
import { Contact } from '@modules/contact/Contact';
import { Education } from '@modules/education/Education';
import { Experience } from '@modules/experience/Experience';
import { Hero } from '@modules/hero/Hero';
import { PersonJsonLd } from '@modules/seo/PersonJsonLd';
import { Skills } from '@modules/skills/Skills';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Reveal>
        <About />
      </Reveal>
      <Experience />
      <Skills />
      <Reveal>
        <Education />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
      <PersonJsonLd />
    </>
  );
};

export default HomePage;
