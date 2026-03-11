import './index.css';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import Services from './components/Services.tsx';
import Location from './components/Location.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';

function App() {
  return (
    <div className="app-container">
      <Header />
      <Hero />
      <Services />
      <Location />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
