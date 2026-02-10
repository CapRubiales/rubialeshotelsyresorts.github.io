import { Wine, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream/70">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center">
                <Wine className="w-5 h-5 text-gold" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-white block leading-tight">Rubiales</span>
                <span className="text-gold text-[10px] tracking-[0.2em] uppercase">Bodega La Real</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Bodega centenaria convertida en hotel boutique en el corazón de Jerez de la Frontera. 
              Vino, gastronomía y tradición andaluza.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-gold/20 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4 text-cream/70 hover:text-gold" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-gold/20 rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4 text-cream/70 hover:text-gold" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-gold/20 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4 text-cream/70 hover:text-gold" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-white font-semibold mb-4">Explora</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#hotel" className="hover:text-gold transition-colors">El Hotel</a></li>
              <li><a href="#bodega" className="hover:text-gold transition-colors">La Bodega</a></li>
              <li><a href="#restaurante" className="hover:text-gold transition-colors">Restaurante</a></li>
              <li><a href="#actividades" className="hover:text-gold transition-colors">Actividades</a></li>
              <li><a href="#galeria" className="hover:text-gold transition-colors">Galería</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-white font-semibold mb-4">Experiencias</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#actividades" className="hover:text-gold transition-colors">Cata de vinos</a></li>
              <li><a href="#actividades" className="hover:text-gold transition-colors">Noche de flamenco</a></li>
              <li><a href="#actividades" className="hover:text-gold transition-colors">Paseo por viñedos</a></li>
              <li><a href="#actividades" className="hover:text-gold transition-colors">Excursiones en bus</a></li>
              <li><a href="#actividades" className="hover:text-gold transition-colors">Rutas en bicicleta</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-white font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-gold flex-shrink-0" />
                <span>C/ Bodega Real, 12<br />11403 Jerez de la Frontera</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>+34 956 123 456</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <span>reservas@rubiales-bodegalareal.es</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2024 Rubiales - Bodega La Real. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Aviso legal</a>
            <a href="#" className="hover:text-gold transition-colors">Privacidad</a>
            <a href="#" className="hover:text-gold transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
