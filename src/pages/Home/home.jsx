import Hero from "../../sections/Hero/Hero";
import About from "../../sections/About/About";
import Games from "../../sections/Games/Games";
import Socials from "../../sections/Socials/socials";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Games />
        <Socials />
      </main>
      <Footer />
    </>
  );
};

export default Home;
