import { motion } from "framer-motion";
import "./Moments.scss";

const moments = [
  {
    id: 1,
    date: "ARCHIVO 001",
    title: "Yo no fui",
    description: "Una historia que probablemente debería quedar en privado.",
    image: null,
    rotation: "-2deg",
  },
  {
    id: 2,
    date: "ARCHIVO 002",
    title: "Decisiones cuestionables",
    description: "En mi defensa, en ese momento parecía una buena idea.",
    image: null,
    rotation: "2deg",
  },
  {
    id: 3,
    date: "ARCHIVO 003",
    title: "Un día normal",
    description: "Normal para mí. Para el resto, quizás no tanto.",
    image: null,
    rotation: "-1deg",
  },
];

const Moments = () => {
  return (
    <section className="moments">
      <header className="moments__header">
        <span>EL ARCHIVO CONFIDENCIAL</span>
        <h2>
          Momentos
          <span> cuestionables.</span>
        </h2>
        <p>
          Algunas cosas merecen ser recordadas. Otras deberían haber quedado en
          el pasado.
        </p>
      </header>

      <div className="moments__gallery">
        {moments.map((moment) => (
          <motion.article
            key={moment.id}
            className="moment-card"
            style={{ rotate: parseFloat(moment.rotation) }}
            whileHover={{ y: -10, rotate: 0, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25 }}
          >
            <div className="moment-card__image">
              {moment.image ? (
                <img src={moment.image} alt={moment.title} />
              ) : (
                <span>FOTO PENDIENTE ♡</span>
              )}
            </div>

            <div className="moment-card__content">
              <span>{moment.date}</span>
              <h3>{moment.title}</h3>
              <p>{moment.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Moments;
