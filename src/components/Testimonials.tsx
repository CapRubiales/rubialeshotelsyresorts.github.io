import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'María García',
    location: 'Madrid',
    text: 'Una experiencia inolvidable. Dormir entre barricas centenarias y despertar con el aroma del viñedo es algo que todo amante del vino debería vivir.',
    rating: 5,
  },
  {
    name: 'James Thompson',
    location: 'Londres',
    text: 'The perfect blend of history, wine and luxury. The sherry tasting was extraordinary, and the tapas restaurant is world-class.',
    rating: 5,
  },
  {
    name: 'Carmen Delgado',
    location: 'Sevilla',
    text: 'La cata de vinos con el maestro bodeguero fue espectacular. Las habitaciones son preciosas y el personal encantador. Volveremos seguro.',
    rating: 5,
  },
  {
    name: 'Pierre Dubois',
    location: 'París',
    text: 'Un lieu magique. La nuit de flamenco dans la cave est un moment que je n\'oublierai jamais. Le service de bus est très pratique.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm">Opiniones</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-wine-dark mt-3 mb-5">
            Lo que dicen nuestros huéspedes
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
        </div>

        {/* Testimonial grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-cream rounded-2xl p-8 relative border border-cream-dark hover:shadow-lg transition-shadow">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-wine/10" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>
              
              <p className="text-charcoal font-serif leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-wine/10 flex items-center justify-center">
                  <span className="text-wine font-bold text-sm">{t.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">{t.name}</p>
                  <p className="text-warm-gray text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating summary */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-cream rounded-full px-8 py-4 border border-cream-dark">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-gold fill-gold" />
              ))}
            </div>
            <span className="font-display text-2xl font-bold text-wine-dark">4.9</span>
            <span className="text-warm-gray text-sm">/ 5 — Más de 320 reseñas</span>
          </div>
        </div>
      </div>
    </section>
  );
}
