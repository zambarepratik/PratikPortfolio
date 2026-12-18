import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import Skills from "../components/sections/Skills";
import About from "../components/sections/About"
import Experience from "../components/sections/Experience";
import { PortfolioLayout } from "../components/layout/PortfolioLayout";
import Projects from "../components/sections/Projects";
import Certificates from "../components/sections/Certificates";
import Footer from "../components/layout/Footer";
import Activities from "../components/sections/Activities";

const Home = () => {
  return (
    <div className="bg-slate-950 text-white">

    <PortfolioLayout>
      <Navbar />

      <Hero />

      <Skills />

      <About />

      <Experience />

      <Projects />

      <Certificates />

      <Activities />

      <Footer />
    </PortfolioLayout> 

    </div>
  );
};

export default Home;