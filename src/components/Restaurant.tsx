import { UtensilsCrossed, Clock, Flame } from 'lucide-react';

const tapas = [
  { name: 'Tortillita de camarones', desc: 'Crujiente y dorada, con camarones de la Bahía de Cádiz.', price: '8€' },
  { name: 'Chicharrones de Cádiz', desc: 'Láminas finas de cerdo fritas hasta la perfección.', price: '7€' },
  { name: 'Atún rojo de almadraba', desc: 'Tataki de atún con reducción de PX y sésamo.', price: '16€' },
  { name: 'Solomillo al whisky', desc: 'Medallones flambeados con salsa de Pedro Ximénez.', price: '14€' },
  { name: 'Gambas al ajillo', desc: 'Con ajo confitado, guindilla y fino de la casa.', price: '13€' },
  { name: 'Alcachofas confitadas', desc: 'Con jamón ibérico de bellota y vinagreta de Jerez.', price: '12€' },
  { name: 'Salmorejo cordobés', desc: 'Con virutas de jamón, huevo duro y AOVE.', price: '7€' },
  { name: 'Carrillada ibérica', desc: 'Estofada al oloroso con puré de boniato.', price: '15€' },
];

export function Restaurant() {
  return (
    <section id="restaurante" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm">Gastronomía</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-wine-dark mt-3 mb-5">
            Taberna & Restaurante
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-warm-gray text-lg max-w-3xl mx-auto font-serif leading-relaxed">
            Nuestra taberna rinde homenaje a la tradición gastronómica jerezana. Tapas de 
            siempre reinterpretadas con producto de temporada y el maridaje perfecto con 
            nuestros vinos.
          </p>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Image side */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80"
              alt="Tapas españolas"
              className="w-full h-[500px] object-cover rounded-3xl shadow-xl"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-charcoal/50 to-transparent"></div>
            
            {/* Info overlay */}
            <div className="absolute bottom-6 left-6 right-6 flex gap-4">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex-1 text-center">
                <Clock className="w-5 h-5 text-wine mx-auto mb-1" />
                <p className="text-xs text-warm-gray">Almuerzo</p>
                <p className="font-semibold text-charcoal text-sm">13:00 - 16:00</p>
              </div>
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex-1 text-center">
                <Flame className="w-5 h-5 text-wine mx-auto mb-1" />
                <p className="text-xs text-warm-gray">Cena</p>
                <p className="font-semibold text-charcoal text-sm">20:00 - 23:30</p>
              </div>
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex-1 text-center">
                <UtensilsCrossed className="w-5 h-5 text-wine mx-auto mb-1" />
                <p className="text-xs text-warm-gray">Tapeo</p>
                <p className="font-semibold text-charcoal text-sm">12:00 - 00:00</p>
              </div>
            </div>
          </div>

          {/* Tapas menu */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <UtensilsCrossed className="w-6 h-6 text-wine" />
              <h3 className="font-display text-2xl font-bold text-wine-dark">Carta de Tapas Selectas</h3>
            </div>

            <div className="space-y-1">
              {tapas.map((tapa, i) => (
                <div key={i} className="group flex items-start gap-4 p-4 rounded-xl hover:bg-white transition-colors">
                  <div className="w-8 h-8 bg-wine/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-wine/20 transition-colors">
                    <span className="text-wine font-display text-sm font-bold">{i + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-charcoal">{tapa.name}</h4>
                      <div className="border-b border-dotted border-warm-gray/30 flex-1 mx-2 translate-y-[-4px]"></div>
                      <span className="text-wine font-bold text-lg font-display whitespace-nowrap">{tapa.price}</span>
                    </div>
                    <p className="text-warm-gray text-sm mt-1">{tapa.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-wine/5 rounded-2xl p-6 border border-wine/10">
              <p className="text-wine font-serif italic text-center">
                "Todos nuestros platos se pueden maridar con vinos de la bodega. 
                Pregunta al sommelier por el maridaje perfecto."
              </p>
            </div>

            <a
              href="#contacto"
              className="mt-6 w-full block text-center bg-wine hover:bg-wine-dark text-white font-semibold py-4 rounded-xl transition-colors"
            >
              Reservar Mesa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
