import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <h2>
            Nat<span>.</span>
          </h2>
          <p>Demasiada personalidad para tan poco internet.</p>
        </div>

        <nav className="footer__nav">
          <a href="#mi-mundo">Mi mundo</a>
          <a href="#juegos">Juegos</a>
          <a href="#redes">Redes</a>
        </nav>

        <div className="footer__socials">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram ↗
          </a>

          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            TikTok ↗
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <span>
          © {new Date().getFullYear()} Nat. Todos los derechos reservados.
        </span>
        <span>Hecho con un poquito de caos ♡</span>
      </div>
    </footer>
  );
};

export default Footer;
