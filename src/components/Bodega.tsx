import { Wine, Grape, Droplets, Award } from 'lucide-react';

const wines = [
  { name: 'Fino La Real', type: 'Fino', desc: 'Pálido, seco y almendrado. Crianza biológica bajo velo de flor.', years: '5 años' },
  { name: 'Amontillado Rubiales', type: 'Amontillado', desc: 'Complejo y elegante. Doble crianza biológica y oxidativa.', years: '12 años' },
  { name: 'Oloroso Gran Reserva', type: 'Oloroso', desc: 'Intenso y profundo. Aromas de nuez, tabaco y caramelo.', years: '20 años' },
  { name: 'Pedro Ximénez Solera', type: 'Pedro Ximénez', desc: 'Dulce como la miel. Pasas, higos y chocolate negro.', years: '15 años' },
  { name: 'Palo Cortado Ancestral', type: 'Palo Cortado', desc: 'El misterio de Jerez. Nariz de amontillado, boca de oloroso.', years: '25 años' },
  { name: 'Cream La Real', type: 'Cream', desc: 'Suave y generoso. Perfecto para postre y meditación.', years: '8 años' },
];

export function Bodega() {
  return (
    <section id="bodega" className="py-24 bg-wine-dark relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(197,165,90,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(197,165,90,0.2) 0%, transparent 50%)'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm">Nuestra Bodega</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
            El arte del vino de Jerez
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-cream/70 text-lg max-w-3xl mx-auto font-serif leading-relaxed">
            Nuestros vinos nacen del albariza jerezana, criados con paciencia en botas de roble 
            americano bajo el sistema tradicional de soleras y criaderas que nos ha dado fama internacional.
          </p>
        </div>

        {/* Main bodega visual */}
        <div className="grid lg:grid-cols-5 gap-8 mb-20">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-gold/20 rounded-2xl p-6">
              <Grape className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-display text-xl font-bold text-white mb-2">Viñedo Propio</h3>
              <p className="text-cream/60 text-sm leading-relaxed">
                25 hectáreas de viñedo en pago de albariza, cultivadas con las variedades 
                Palomino Fino, Pedro Ximénez y Moscatel. Vendimia manual y respetuosa.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-gold/20 rounded-2xl p-6">
              <Droplets className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-display text-xl font-bold text-white mb-2">Sistema de Soleras</h3>
              <p className="text-cream/60 text-sm leading-relaxed">
                Más de 3.000 botas de roble americano albergan nuestras soleras, 
                algunas con más de un siglo de antigüedad. El velo de flor hace su magia.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-gold/20 rounded-2xl p-6">
              <Award className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-display text-xl font-bold text-white mb-2">Premios y Reconocimientos</h3>
              <p className="text-cream/60 text-sm leading-relaxed">
                Medallas de oro en los International Wine Challenge, Decanter y la 
                Cata Oficial de la D.O. Jerez-Xérès-Sherry.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 relative">
            <img
              src="https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=900&q=80"
              alt="Interior de la bodega con barricas"
              className="w-full h-full min-h-[400px] object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-wine-dark/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-display text-2xl text-white italic">
                "El vino de Jerez es poesía embotellada"
              </p>
              <p className="text-gold text-sm mt-2">— Tradición de la casa Rubiales</p>
            </div>
          </div>
        </div>

        {/* Wines */}
        <div className="mb-8">
          <h3 className="font-display text-2xl font-bold text-white text-center mb-10">Nuestros Vinos</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wines.map((wine, i) => (
              <div key={i} className="group bg-white/5 backdrop-blur-sm border border-gold/10 hover:border-gold/40 rounded-2xl p-6 transition-all hover:bg-white/10">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-gold text-xs font-medium tracking-wider uppercase">{wine.type}</span>
                    <h4 className="font-display text-lg font-bold text-white mt-1">{wine.name}</h4>
                  </div>
                  <Wine className="w-5 h-5 text-gold/60 group-hover:text-gold transition-colors" />
                </div>
                <p className="text-cream/60 text-sm mb-3 leading-relaxed">{wine.desc}</p>
                <div className="flex items-center gap-2">
                  <span className="bg-gold/20 text-gold text-xs px-3 py-1 rounded-full">{wine.years}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#actividades"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-wine-dark font-semibold px-8 py-4 rounded-full transition-all hover:shadow-xl hover:shadow-gold/20"
          >
            <Wine className="w-5 h-5" />
            Reservar Cata de Vinos
          </a>
        </div>
      </div>
    </section>
  );
}
