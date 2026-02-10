import { ChevronDown, Star, MapPin } from 'lucide-react';

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1920&q=80"
          alt="Viñedos al atardecer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-wine-dark/50 to-charcoal/80"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-gold/10 rounded-full animate-pulse hidden lg:block"></div>
      <div className="absolute bottom-32 right-16 w-24 h-24 border border-gold/10 rounded-full animate-pulse hidden lg:block" style={{ animationDelay: '1s' }}></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="animate-fade-in inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-5 py-2 mb-8">
          <MapPin className="w-4 h-4 text-gold" />
          <span className="text-gold text-sm font-medium tracking-wider uppercase">Jerez de la Frontera</span>
        </div>

        {/* Title */}
        <h1 className="animate-fade-in-up font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 text-shadow leading-tight">
          Rubiales
        </h1>
        <div className="animate-fade-in-delay flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-12 sm:w-20 bg-gold/60"></div>
          <span className="font-display text-gold text-xl sm:text-2xl md:text-3xl italic">Bodega La Real</span>
          <div className="h-px w-12 sm:w-20 bg-gold/60"></div>
        </div>

        <p className="animate-fade-in-delay text-cream/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 font-serif leading-relaxed">
          Una bodega centenaria transformada en un hotel con encanto, donde el vino, la gastronomía y la tradición jerezana se fusionan en una experiencia única.
        </p>

        {/* Stars */}
        <div className="animate-fade-in-delay-2 flex items-center justify-center gap-1 mb-10">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-gold fill-gold" />
          ))}
          <span className="text-cream/60 text-sm ml-2">Hotel Boutique</span>
        </div>

        {/* CTAs */}
        <div className="animate-fade-in-delay-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#hotel"
            className="group bg-gold hover:bg-gold-dark text-wine-dark font-semibold px-8 py-4 rounded-full text-base transition-all hover:shadow-xl hover:shadow-gold/20 flex items-center gap-2"
          >
            Descubre el Hotel
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href="#bodega"
            className="border-2 border-cream/30 hover:border-gold text-cream hover:text-gold font-semibold px-8 py-4 rounded-full text-base transition-all"
          >
            Visita la Bodega
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-gold/60" />
      </div>
    </section>
  );
}
