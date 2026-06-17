import './App.css';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Competitions from './sections/Competitions';
import Journey from './sections/Journey';
import About from './sections/About';
import Categories from './sections/Categories';
import Disciplines from './sections/Disciplines';
import WhyRegister from './sections/WhyRegister';
import { JoinEcosystem, Sponsors } from './sections/JoinEcosystem';
import Footer from './sections/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Competitions />
        <Journey />
        <About />
        <Categories />
        <Disciplines />
        <WhyRegister />
        <JoinEcosystem />
        <Sponsors />
      </main>
      <Footer />
    </>
  );
}

export default App;
