import { useState, useEffect } from 'react';
import { Menu, X, Wine, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Hotel', href: '#hotel' },
  { label: 'Bodega', href: '#bodega' },
  { label: 'Restaurante', href: '#restaurante' },
  { label: 'Actividades', href: '#actividades' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-wine-dark/95 backdrop-blur-md shadow-2xl py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center group-hover:bg-gold/30 transition-colors">
              <Wine className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-bold text-white leading-tight tracking-wide">Rubiales</span>
              <span className="text-gold text-[10px] sm:text-xs tracking-[0.2em] uppercase">Bodega La Real</span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm text-cream/80 hover:text-gold transition-colors font-medium tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden sm:inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-wine-dark font-semibold px-5 py-2.5 rounded-full text-sm transition-all hover:shadow-lg hover:shadow-gold/20"
            >
              <Phone className="w-4 h-4" />
              Reservar
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-white hover:text-gold transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
          <div className="bg-wine-dark/95 backdrop-blur-md rounded-2xl p-4 space-y-1 border border-gold/10">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-cream/80 hover:text-gold hover:bg-white/5 rounded-lg transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-gold text-wine-dark font-semibold px-5 py-3 rounded-lg mt-3"
            >
              Reservar Ahora
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
