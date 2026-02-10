import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  { src: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80', alt: 'Viñedos al atardecer', category: 'Viñedo' },
  { src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', alt: 'Piscina del hotel', category: 'Hotel' },
  { src: 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?w=800&q=80', alt: 'Barricas de la bodega', category: 'Bodega' },
  { src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', alt: 'Suite con vistas', category: 'Hotel' },
  { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80', alt: 'Tapas andaluzas', category: 'Restaurante' },
  { src: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=800&q=80', alt: 'Vinos de Jerez', category: 'Bodega' },
  { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', alt: 'Exterior del hotel', category: 'Hotel' },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', alt: 'Plato gourmet', category: 'Restaurante' },
  { src: 'https://images.unsplash.com/photo-1543007631-283050bb3e8c?w=800&q=80', alt: 'Nave de crianza', category: 'Bodega' },
  { src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', alt: 'Habitación de lujo', category: 'Hotel' },
  { src: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80', alt: 'Copa de fino', category: 'Bodega' },
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', alt: 'Patio andaluz', category: 'Hotel' },
];

const categories = ['Todas', 'Hotel', 'Bodega', 'Restaurante', 'Viñedo'];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeCategory === 'Todas' ? images : images.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const prevImage = () => {
    if (lightbox !== null) {
      setLightbox(lightbox === 0 ? filtered.length - 1 : lightbox - 1);
    }
  };
  const nextImage = () => {
    if (lightbox !== null) {
      setLightbox(lightbox === filtered.length - 1 ? 0 : lightbox + 1);
    }
  };

  return (
    <section id="galeria" className="py-24 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm">Galería</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-wine-dark mt-3 mb-5">
            Un vistazo a nuestro mundo
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-wine text-white shadow-lg'
                  : 'bg-white text-warm-gray hover:bg-wine/10 hover:text-wine'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((img, i) => (
            <div
              key={`${img.src}-${activeCategory}`}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                i === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              onClick={() => openLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  i === 0 ? 'h-64 md:h-full min-h-[200px]' : 'h-48 sm:h-56'
                }`}
              />
              <div className="absolute inset-0 bg-wine-dark/0 group-hover:bg-wine-dark/50 transition-colors duration-300 flex items-end">
                <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-gold text-xs font-medium uppercase tracking-wider">{img.category}</span>
                  <p className="text-white font-semibold text-sm">{img.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button
            onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
            className="absolute top-6 right-6 text-white hover:text-gold transition-colors z-10"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gold transition-colors z-10"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gold transition-colors z-10"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
          <img
            src={filtered[lightbox].src}
            alt={filtered[lightbox].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 text-center">
            <p className="text-white font-semibold">{filtered[lightbox].alt}</p>
            <p className="text-gold text-sm">{lightbox + 1} / {filtered.length}</p>
          </div>
        </div>
      )}
    </section>
  );
}
