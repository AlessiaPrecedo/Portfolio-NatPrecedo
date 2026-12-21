import { motion } from "framer-motion";
import "./IntrusiveThoughts.scss";

const thoughts = [
  {
    id: 1,
    text: "Tengo dos neuronas y las dos están de vacaciones.",
    type: "large",
  },
  {
    id: 2,
    text: "No soy dramática, soy una experiencia cinematográfica.",
    type: "small",
  },
  {
    id: 3,
    text: "Mi paciencia tiene horario reducido.",
    type: "medium",
  },
  {
    id: 4,
    text: "A veces mi sentido común necesita reiniciarse.",
    type: "medium",
  },
];

const IntrusiveThoughts = () => {
  return (
    <section className="intrusive-thoughts">
      <div className="intrusive-thoughts__header">
        <span>ARCHIVO MENTAL Nº 001</span>
        <h2>
          Mis pensamientos
          <span> intrusivos.</span>
        </h2>
        <p>
          Cosas que pasan por mi cabeza y que, por algún motivo, decidí
          compartir.
        </p>
      </div>

      <div className="intrusive-thoughts__wall">
        {thoughts.map((thought) => (
          <motion.article
            key={thought.id}
            className={`thought thought--${thought.type}`}
            whileHover={{
              scale: 1.04,
              rotate: 0,
              y: -8,
            }}
            whileTap={{
              scale: 0.96,
            }}
            transition={{ duration: 0.25 }}
          >
            <span className="thought__number">
              #{String(thought.id).padStart(2, "0")}
            </span>

            <p>{thought.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default IntrusiveThoughts;
