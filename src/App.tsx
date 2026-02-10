import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Rooms } from './components/Rooms';
import { Bodega } from './components/Bodega';
import { Restaurant } from './components/Restaurant';
import { Activities } from './components/Activities';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <About />
      <Rooms />
      <Bodega />
      <Restaurant />
      <Activities />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
