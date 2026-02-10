import { Wine, Grape, Building, Clock } from 'lucide-react';

const stats = [
  { icon: Clock, value: '1847', label: 'Año de fundación' },
  { icon: Wine, value: '12', label: 'Variedades de vino' },
  { icon: Grape, value: '25 ha', label: 'De viñedo propio' },
  { icon: Building, value: '18', label: 'Habitaciones únicas' },
];

export function About() {
  return (
    <section id="hotel" className="relative py-24 bg-cream">
      {/* Decorative top */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-charcoal/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm">Bienvenidos</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-wine-dark mt-3 mb-5">
            Donde la tradición abraza el lujo
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-warm-gray text-lg max-w-3xl mx-auto font-serif leading-relaxed">
            Rubiales - Bodega La Real nació como una de las bodegas más prestigiosas de Jerez. 
            Hoy, sus naves centenarias y sus patios andaluces acogen un hotel boutique donde cada 
            rincón cuenta una historia de vino, tradición y hospitalidad.
          </p>
        </div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80"
                  alt="Habitación del hotel"
                  className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                  alt="Patio andaluz"
                  className="w-full h-36 sm:h-44 object-cover rounded-2xl shadow-lg"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1543007631-283050bb3e8c?w=600&q=80"
                  alt="Bodega interior"
                  className="w-full h-36 sm:h-44 object-cover rounded-2xl shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80"
                  alt="Vinos de Jerez"
                  className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-wine text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2">
              <Wine className="w-5 h-5 text-gold" />
              <span className="font-display text-sm font-semibold">Desde 1847</span>
            </div>
          </div>

          {/* Text content */}
          <div className="lg:pl-8">
            <h3 className="font-display text-3xl font-bold text-wine-dark mb-6">
              Una bodega con alma, un hotel con carácter
            </h3>
            <div className="space-y-4 text-warm-gray leading-relaxed">
              <p>
                En el corazón del marco de Jerez, entre calles empedradas y el aroma del mosto, 
                se alza Bodega La Real. Fundada en 1847 por la familia Rubiales, esta bodega ha 
                sido testigo de generaciones de maestros bodegueros que han perfeccionado el arte 
                del vino fino, amontillado y oloroso.
              </p>
              <p>
                Hoy, tras una cuidadosa restauración que respeta la arquitectura original de las 
                naves bodegueras, ofrecemos 18 habitaciones únicas donde las botas de roble, los 
                arcos de piedra y los techos de viga conviven con el confort más exclusivo.
              </p>
              <p>
                Cada estancia lleva el nombre de una de nuestras soleras más emblemáticas, y 
                desde cualquier ventana podrá contemplar nuestros viñedos o los patios llenos 
                de azulejos y buganvillas.
              </p>
            </div>
            <a
              href="#contacto"
              className="inline-block mt-8 bg-wine hover:bg-wine-dark text-white font-semibold px-8 py-3 rounded-full transition-all hover:shadow-lg"
            >
              Reservar Estancia
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-shadow border border-cream-dark">
              <div className="w-12 h-12 mx-auto mb-4 bg-wine/10 rounded-full flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-wine" />
              </div>
              <div className="font-display text-3xl font-bold text-wine-dark mb-1">{stat.value}</div>
              <div className="text-warm-gray text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
