import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Wine, Send, CheckCircle } from 'lucide-react';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contacto" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-sm">Contacto</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-wine-dark mt-3 mb-5">
            Reserva tu experiencia
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-warm-gray text-lg max-w-2xl mx-auto font-serif">
            Estamos encantados de ayudarte a planificar tu estancia perfecta en Jerez. 
            Contáctanos y te asesoraremos.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-wine-dark rounded-2xl p-8 text-white">
              <div className="flex items-center gap-3 mb-6">
                <Wine className="w-6 h-6 text-gold" />
                <h3 className="font-display text-xl font-bold">Rubiales - Bodega La Real</h3>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Dirección</p>
                    <p className="text-cream/70 text-sm">Calle Bodega Real, 12<br />11403 Jerez de la Frontera<br />Cádiz, España</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Teléfono</p>
                    <p className="text-cream/70 text-sm">+34 956 123 456</p>
                    <p className="text-cream/70 text-sm">+34 600 123 456 (WhatsApp)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Email</p>
                    <p className="text-cream/70 text-sm">reservas@rubiales-bodegalareal.es</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Recepción</p>
                    <p className="text-cream/70 text-sm">24 horas, todos los días</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-cream-dark rounded-2xl overflow-hidden h-64 relative border border-cream-dark">
              <iframe
                title="Ubicación del hotel"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25783.12635953!2d-6.1385!3d36.6850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0dc717e4ab1c77%3A0x5fc0f1b1cf2b8d7!2sJerez%20de%20la%20Frontera%2C%20C%C3%A1diz!5e0!3m2!1ses!2ses!4v1699999999999"
                className="w-full h-full border-0 grayscale contrast-125 opacity-80"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-cream-dark">
              <h3 className="font-display text-2xl font-bold text-wine-dark mb-2">Formulario de Reserva</h3>
              <p className="text-warm-gray text-sm mb-8">Completa el formulario y te responderemos en menos de 24 horas.</p>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <CheckCircle className="w-16 h-16 text-olive mb-4" />
                  <h4 className="font-display text-2xl font-bold text-wine-dark mb-2">¡Mensaje Enviado!</h4>
                  <p className="text-warm-gray text-center">Gracias por contactarnos. Te responderemos lo antes posible.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">Nombre</label>
                      <input
                        type="text"
                        required
                        placeholder="Tu nombre"
                        className="w-full px-4 py-3 border border-cream-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-colors bg-cream/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">Apellidos</label>
                      <input
                        type="text"
                        required
                        placeholder="Tus apellidos"
                        className="w-full px-4 py-3 border border-cream-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-colors bg-cream/50"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">Email</label>
                      <input
                        type="email"
                        required
                        placeholder="tu@email.com"
                        className="w-full px-4 py-3 border border-cream-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-colors bg-cream/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">Teléfono</label>
                      <input
                        type="tel"
                        placeholder="+34 600 000 000"
                        className="w-full px-4 py-3 border border-cream-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-colors bg-cream/50"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">Fecha de llegada</label>
                      <input
                        type="date"
                        required
                        className="w-full px-4 py-3 border border-cream-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-colors bg-cream/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">Fecha de salida</label>
                      <input
                        type="date"
                        required
                        className="w-full px-4 py-3 border border-cream-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-colors bg-cream/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1.5">Interés</label>
                    <select
                      className="w-full px-4 py-3 border border-cream-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-colors bg-cream/50"
                    >
                      <option value="">Selecciona una opción</option>
                      <option value="hotel">Reserva de hotel</option>
                      <option value="restaurante">Reserva de restaurante</option>
                      <option value="cata">Cata de vinos</option>
                      <option value="flamenco">Noche de flamenco</option>
                      <option value="excursion">Excursión/Actividad</option>
                      <option value="evento">Evento privado</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1.5">Mensaje</label>
                    <textarea
                      rows={4}
                      placeholder="Cuéntanos qué necesitas..."
                      className="w-full px-4 py-3 border border-cream-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-wine/20 focus:border-wine transition-colors bg-cream/50 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-wine hover:bg-wine-dark text-white font-semibold py-4 rounded-xl transition-all hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Enviar Solicitud
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
