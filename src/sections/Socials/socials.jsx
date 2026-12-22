import "./Socials.scss";

const socials = [
  {
    id: 1,
    name: "Instagram",
    username: "@usuario",
    description: "Un poquito de mi mundo, sin filtro.",
    label: "FOTOS & STORIES",
    url: "https://www.instagram.com/",
  },
  {
    id: 2,
    name: "TikTok",
    username: "@usuario",
    description: "Acá es donde el algoritmo pierde la paciencia.",
    label: "VIDEOS & CAOS",
    url: "https://www.tiktok.com/",
  },
];

const Socials = () => {
  return (
    <section className="socials" id="redes">
      <header className="socials__header">
        <span>ENCONTRAME POR AHÍ</span>
        <h2>
          El caos también
          <span> tiene redes.</span>
        </h2>
        <p>
          Si querés seguir viendo mis ocurrencias, nos encontramos en el mundo
          digital.
        </p>
      </header>

      <div className="socials__grid">
        {socials.map((social) => (
          <article className="social-card" key={social.id}>
            <span className="social-card__label">{social.label}</span>

            <h3>{social.name}</h3>
            <span className="social-card__username">{social.username}</span>

            <p>{social.description}</p>

            <a href={social.url} target="_blank" rel="noopener noreferrer">
              Seguime ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Socials;
