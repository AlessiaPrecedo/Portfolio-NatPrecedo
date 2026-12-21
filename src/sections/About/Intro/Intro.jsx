import { motion } from "framer-motion";
import "./Intro.scss";

const Intro = () => {
  return (
    <section className="about-intro">
      <div className="about-intro__content">
        <span className="about-intro__eyebrow">BIENVENIDOS A MI MUNDO</span>

        <h2>
          No sé cómo llegaste,
          <span> pero ya que estás...</span>
        </h2>

        <p className="about-intro__description">
          Este es mi pequeño rincón de internet. Acá vas a encontrar un poco de
          mí, mis ocurrencias y otras cosas que probablemente no necesitabas
          saber.
        </p>

        <span className="about-intro__signature">Con amor, Nat ♡</span>
      </div>

      <motion.div
        className="about-intro__decoration"
        whileHover={{ rotate: -6, scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        transition={{ duration: 0.25 }}
      >
        <span>100% personalidad</span>
        <span>♡</span>
      </motion.div>
    </section>
  );
};

export default Intro;
