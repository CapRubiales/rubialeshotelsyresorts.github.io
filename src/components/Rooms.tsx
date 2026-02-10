import { Users, Maximize, Wifi, Wind, Bath, Eye } from 'lucide-react';

const rooms = [
  {
    name: 'Suite Amontillado',
    description: 'Suite premium con vistas al viñedo, bañera exenta y terraza privada con solera propia.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    price: '280',
    size: '55 m²',
    guests: '2-3',
    features: ['Vista al viñedo', 'Terraza privada', 'Bañera exenta'],
  },
  {
    name: 'Habitación Oloroso',
    description: 'Habitación superior con techos de viga originales y balcón al patio interior andaluz.',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
    price: '195',
    size: '40 m²',
    guests: '2',
    features: ['Patio andaluz', 'Techos originales', 'Minibar vinos'],
  },
  {
    name: 'Habitación Pedro Ximénez',
    description: 'Acogedora habitación con detalles en madera de roble de bota y ducha de lluvia tropical.',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
    price: '155',
    size: '32 m²',
    guests: '2',
    features: ['Ducha tropical', 'Madera de bota', 'Aromas bodegueros'],
  },
  {
    name: 'Suite Palo Cortado',
    description: 'La joya de la bodega. Dos plantas con sala, chimenea y acceso directo a la nave de crianza.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    price: '380',
    size: '75 m²',
    guests: '2-4',
    features: ['Dos plantas', 'Chimenea', 'Acceso a bodega'],
  },
];

export function Rooms() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm">Alojamiento</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-wine-dark mt-3 mb-5">
            Habitaciones con historia
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-warm-gray text-lg max-w-2xl mx-auto font-serif">
            Cada habitación ha sido diseñada en las antiguas naves de la bodega, 
            conservando su esencia centenaria con todo el lujo contemporáneo.
          </p>
        </div>

        {/* Rooms grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {rooms.map((room, i) => (
            <div key={i} className="group bg-cream rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-cream-dark">
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <h3 className="font-display text-2xl font-bold text-white">{room.name}</h3>
                  <div className="bg-gold text-wine-dark font-bold px-4 py-2 rounded-full text-sm whitespace-nowrap">
                    {room.price}€ <span className="font-normal text-xs">/ noche</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-warm-gray mb-4 font-serif leading-relaxed">{room.description}</p>

                <div className="flex items-center gap-4 text-sm text-wine mb-4">
                  <span className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" /> {room.size}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" /> {room.guests}
                  </span>
                  <span className="flex items-center gap-1">
                    <Wifi className="w-4 h-4" /> WiFi
                  </span>
                  <span className="flex items-center gap-1">
                    <Wind className="w-4 h-4" /> A/C
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {room.features.map((f, j) => (
                    <span key={j} className="bg-wine/10 text-wine text-xs px-3 py-1 rounded-full font-medium">
                      {f}
                    </span>
                  ))}
                </div>

                <a
                  href="#contacto"
                  className="w-full block text-center bg-wine hover:bg-wine-dark text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  Reservar
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* All rooms include */}
        <div className="mt-16 bg-wine-dark rounded-3xl p-8 sm:p-12 text-center">
          <h3 className="font-display text-2xl font-bold text-white mb-6">Todas las habitaciones incluyen</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
            {[
              { icon: Wifi, label: 'WiFi de alta velocidad' },
              { icon: Wind, label: 'Aire acondicionado' },
              { icon: Bath, label: 'Amenities premium' },
              { icon: Eye, label: 'Vistas al viñedo o patio' },
              { icon: Users, label: 'Servicio de conserjería' },
              { icon: Maximize, label: 'Desayuno incluido' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-gold" />
                </div>
                <span className="text-cream/80 text-xs text-center">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
