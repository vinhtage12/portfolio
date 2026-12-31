import { Contact } from '@modules/contact/Contact';
import { Education } from '@modules/education/Education';
import { Experience } from '@modules/experience/Experience';
import { Hero } from '@modules/hero/Hero';
import { KeyFigures } from '@modules/hero/KeyFigures';
import { Fin4p } from '@modules/projects/Fin4p';
import { PersonJsonLd } from '@modules/seo/PersonJsonLd';
import { Skills } from '@modules/skills/Skills';

const HomePage = () => {
  return (
    <>
      <Hero />
      <KeyFigures />
      <Experience />
      <Fin4p />
      <Skills>
        <Education />
      </Skills>
      <Contact />
      <PersonJsonLd />
    </>
  );
};

export default HomePage;
