import { motion } from "framer-motion";
import "./Obsessions.scss";

const obsessions = [
  {
    id: 1,
    category: "MÚSICA",
    title: "Mi banda sonora",
    description: "Canciones que suenan en mi cabeza 24/7.",
    symbol: "♫",
    size: "large",
  },
  {
    id: 2,
    category: "ENTRETENIMIENTO",
    title: "Series y películas",
    description: "Ficción, drama y personajes cuestionables.",
    symbol: "✦",
    size: "small",
  },
  {
    id: 3,
    category: "PERSONAJES",
    title: "Mis favoritos",
    description: "No pienso justificar mis elecciones.",
    symbol: "♡",
    size: "small",
  },
  {
    id: 4,
    category: "PEQUEÑAS OBSESIONES",
    title: "No puedo evitarlo",
    description: "Cosas que me encantan sin explicación.",
    symbol: "★",
    size: "large",
  },
];

const Obsessions = () => {
  return (
    <section className="obsessions">
      <header className="obsessions__header">
        <span>UN POCO DE MIS GUSTOS</span>

        <h2>
          Mis pequeñas
          <span> obsesiones.</span>
        </h2>

        <p>No son muchas. Bueno, depende de a quién le preguntes.</p>
      </header>

      <div className="obsessions__grid">
        {obsessions.map((item) => (
          <motion.article
            key={item.id}
            className="obsession-card"
            whileHover={{ y: -8, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25 }}
          >
            <span className="obsession-card__symbol">{item.symbol}</span>

            <div>
              <span className="obsession-card__category">{item.category}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          </motion.article>
        ))}
      </div>

      <p className="obsessions__footer">Mis gustos, mis reglas. ♡</p>
    </section>
  );
};

export default Obsessions;
