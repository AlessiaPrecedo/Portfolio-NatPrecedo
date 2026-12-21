import Intro from "./Intro/Intro";
import IntrusiveThoughts from "./IntrusiveThoughts/IntrusiveThoughts";
import Moments from "./Moments/Moments";
import Obsessions from "./Obsessions/Obsessions";

import "./About.scss";

const About = () => {
  return (
    <section id="mi-mundo">
      <Intro />
      <IntrusiveThoughts />
      <Moments />
      <Obsessions />
    </section>
  );
};

export default About;
