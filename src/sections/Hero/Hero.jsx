import { useEffect, useRef } from "react";
import Button from "../../components/Button/Button";
import "./Hero.scss";

const hotspots = [
  {
    id: "instagram",
    className: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/reel/DZJPbh3to-J/?dmpr=MTlsZ2V2bTAybGoycg==",
  },
  {
    id: "tiktok",
    className: "tiktok",
    label: "TikTok",
    href: "https://www.instagram.com/reel/DfqIqa4xB2O/?lqvp=NjdnYXlldDRiZjk5 ",
  },
  {
    id: "dog",
    className: "dog",
    label: "Perro",
    href: "https://www.instagram.com/reel/DcSFOVku3-8/?knvt=eDNuaGs1MDJhcHU1 ",
  },
  {
    id: "store",
    className: "store",
    label: "Tienda",
    href: "https://www.instagram.com/reel/DgVr1ZbO489/?jplx=MXg4ZDd4enBkbWRxYw==",
  },
  {
    id: "street",
    className: "street",
    label: "Calle",
    href: "https://www.instagram.com/reel/DbMjr8PvABV/?fqnt=MW5wc3R2MWVhOWltdQ%3D%3D",
  },
  {
    id: "garbage-truck",
    className: "garbage-truck",
    label: "Camión de basura",
    href: "https://www.facebook.com/ElyPrecedo/videos/amigas-reels-humor-fyp-parati/2743255146128702/",
  },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;

    if (!section || !viewport || !canvas) return;

    let frame;

    const updatePanorama = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();

        const maxScroll = section.offsetHeight - viewport.offsetHeight;

        if (maxScroll <= 0) return;

        const progress = Math.min(Math.max(-rect.top / maxScroll, 0), 1);

        const maxMovement = Math.max(
          canvas.offsetWidth - viewport.offsetWidth,
          0,
        );

        const movement = -progress * maxMovement;

        canvas.style.setProperty("--pan-x", `${movement}px`);
      });
    };

    updatePanorama();

    window.addEventListener("scroll", updatePanorama, {
      passive: true,
    });

    window.addEventListener("resize", updatePanorama);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updatePanorama);
      window.removeEventListener("resize", updatePanorama);
    };
  }, []);

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero__viewport" ref={viewportRef}>
        <div className="hero__canvas" ref={canvasRef}>
          <img
            className="hero__image"
            src="/hero-street.jpeg"
            alt="Escena panorámica nocturna"
            draggable="false"
          />

          {hotspots.map((spot) => (
            <a
              key={spot.id}
              className={`hero__hotspot ${spot.className}`}
              href={spot.href}
              aria-label={spot.label}
            />
          ))}
        </div>
        <nav className="hero__actions" aria-label="Explorar el sitio">
          <Button className="hero__button" href="#mi-mundo">
            Mi mundo
          </Button>
          <Button className="hero__button" href="#juegos">
            Explorar
          </Button>
        </nav>
      </div>
    </section>
  );
}
