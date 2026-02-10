import { Wine, Music, Sun, Camera, Bus, Bike, Waves, TreePine, Clock, Users, MapPin } from 'lucide-react';

const activities = [
  {
    icon: Wine,
    title: 'Cata de Vinos de Jerez',
    desc: 'Degustación guiada de 6 vinos con maridaje de tapas. Aprende sobre el sistema de soleras de la mano de nuestro maestro bodeguero.',
    duration: '2 horas',
    price: '45€',
    people: '2-15',
    location: 'En la bodega',
    highlight: true,
  },
  {
    icon: Sun,
    title: 'Paseo entre Viñedos',
    desc: 'Recorrido por nuestros viñedos al atardecer con copa de fino en mano. Conoce las variedades de uva y el suelo de albariza.',
    duration: '1.5 horas',
    price: '25€',
    people: '2-20',
    location: 'Viñedo propio',
    highlight: false,
  },
  {
    icon: Music,
    title: 'Noche de Flamenco',
    desc: 'Espectáculo íntimo de flamenco en nuestra nave de crianza. Cante, baile y guitarra con copa de oloroso.',
    duration: '1.5 horas',
    price: '55€',
    people: '10-40',
    location: 'Nave bodeguera',
    highlight: true,
  },
  {
    icon: Camera,
    title: 'Visita a la Real Escuela Andaluza',
    desc: 'Excursión a la Real Escuela Andaluza del Arte Ecuestre. Espectáculo de caballos bailadores.',
    duration: '3 horas',
    price: '60€',
    people: '4-25',
    location: 'Jerez (bus incluido)',
    highlight: false,
  },
  {
    icon: Waves,
    title: 'Excursión a la Playa',
    desc: 'Viaje en autobús a las playas vírgenes de la costa gaditana: Bolonia, El Palmar o Zahara de los Atunes.',
    duration: 'Día completo',
    price: '35€',
    people: '4-20',
    location: 'Costa de Cádiz (bus incluido)',
    highlight: false,
  },
  {
    icon: Bike,
    title: 'Ruta en Bici por el Marco',
    desc: 'Cicloturismo por los caminos del Marco de Jerez, entre bodegas, cortijos y viñedos centenarios.',
    duration: '3 horas',
    price: '30€',
    people: '2-12',
    location: 'Marco de Jerez',
    highlight: false,
  },
  {
    icon: TreePine,
    title: 'Senderismo Sierra de Grazalema',
    desc: 'Ruta guiada por el Parque Natural Sierra de Grazalema. Pueblos blancos y naturaleza impresionante.',
    duration: 'Día completo',
    price: '50€',
    people: '4-15',
    location: 'Sierra (bus incluido)',
    highlight: false,
  },
  {
    icon: Wine,
    title: 'Taller de Coctelería con Sherry',
    desc: 'Aprende a crear cócteles con vinos de Jerez: Sherry Cobbler, Rebujito gourmet y más.',
    duration: '1.5 horas',
    price: '40€',
    people: '2-10',
    location: 'Bar del hotel',
    highlight: false,
  },
];

export function Activities() {
  return (
    <section id="actividades" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm">Experiencias</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-wine-dark mt-3 mb-5">
            Actividades y Excursiones
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-warm-gray text-lg max-w-3xl mx-auto font-serif leading-relaxed">
            Desde catas en la bodega hasta excursiones a la playa o la sierra. 
            Disponemos de autobuses propios para llevarte a cualquier actividad con total comodidad.
          </p>
        </div>

        {/* Bus banner */}
        <div className="mb-12 bg-olive/10 border border-olive/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-14 h-14 bg-olive/20 rounded-full flex items-center justify-center flex-shrink-0">
            <Bus className="w-7 h-7 text-olive" />
          </div>
          <div className="text-center sm:text-left">
            <h3 className="font-semibold text-olive text-lg">Servicio de Autobús Incluido</h3>
            <p className="text-warm-gray text-sm">
              Todas las actividades fuera del hotel incluyen transporte en autobús climatizado 
              desde nuestras instalaciones. ¡Solo preocúpate de disfrutar!
            </p>
          </div>
        </div>

        {/* Activities grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl p-6 transition-all duration-300 hover:shadow-xl border ${
                activity.highlight
                  ? 'bg-wine-dark text-white border-wine shadow-lg'
                  : 'bg-cream border-cream-dark hover:border-wine/20'
              }`}
            >
              {activity.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-wine-dark text-xs font-bold px-3 py-1 rounded-full">
                  Popular
                </span>
              )}
              
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                activity.highlight ? 'bg-gold/20' : 'bg-wine/10'
              }`}>
                <activity.icon className={`w-6 h-6 ${activity.highlight ? 'text-gold' : 'text-wine'}`} />
              </div>

              <h3 className={`font-display text-lg font-bold mb-2 ${activity.highlight ? 'text-white' : 'text-wine-dark'}`}>
                {activity.title}
              </h3>
              <p className={`text-sm mb-4 leading-relaxed ${activity.highlight ? 'text-cream/70' : 'text-warm-gray'}`}>
                {activity.desc}
              </p>

              <div className="space-y-2 mb-5">
                <div className={`flex items-center gap-2 text-xs ${activity.highlight ? 'text-cream/60' : 'text-warm-gray'}`}>
                  <Clock className="w-3.5 h-3.5" /> {activity.duration}
                </div>
                <div className={`flex items-center gap-2 text-xs ${activity.highlight ? 'text-cream/60' : 'text-warm-gray'}`}>
                  <Users className="w-3.5 h-3.5" /> {activity.people} personas
                </div>
                <div className={`flex items-center gap-2 text-xs ${activity.highlight ? 'text-cream/60' : 'text-warm-gray'}`}>
                  <MapPin className="w-3.5 h-3.5" /> {activity.location}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className={`font-display text-2xl font-bold ${activity.highlight ? 'text-gold' : 'text-wine'}`}>
                  {activity.price}
                </span>
                <a
                  href="#contacto"
                  className={`text-sm font-semibold px-4 py-2 rounded-full transition-colors ${
                    activity.highlight
                      ? 'bg-gold text-wine-dark hover:bg-gold-dark'
                      : 'bg-wine text-white hover:bg-wine-dark'
                  }`}
                >
                  Reservar
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
