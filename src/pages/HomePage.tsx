import { useState, useEffect } from 'react';
import { getProperties, getServices, Property, Service } from '../utils/supabase';
import { SITE_CONFIG, PROPERTY_TYPES, IMAGES } from '../config/constants';
import { PropertyCard } from '../components/PropertyCard';
import { CTAButton } from '../components/CTAButton';
import { ReviewsSection } from '../components/ReviewsSection';
import { Home, Users, Calendar, MapPin, Zap, Heart, Shield, Clock } from 'lucide-react';

export function HomePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [propertiesData, servicesData] = await Promise.all([
          getProperties(),
          getServices(),
        ]);
        setProperties(propertiesData.slice(0, 3));
        setServices(servicesData.slice(0, 5));
      } catch (err) {
        console.error('Error loading data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url(${IMAGES.hero})`,
          backgroundPosition: 'center center',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/50" />

        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
              Appartamenti e case vacanza a <span className="text-yellow-300">{SITE_CONFIG.city}</span>
            </h1>

<p
  className="text-lg md:text-xl mb-8 leading-relaxed text-white
             font-medium inline-block px-3 py-1.5
             bg-black/10 rounded-lg"
  style={{
    textShadow: '0 1px 6px rgba(0,0,0,0.4)',
    backdropFilter: 'blur(2px)',
  }}
>
  9 soluzioni abitative perfette per il tuo soggiorno a Bergamo
</p>



            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <CTAButton variant="primary" href="/appartamenti">
                Scopri gli appartamenti
              </CTAButton>
              <CTAButton variant="secondary" href="/come-prenotare">
                Richiedi disponibilità
              </CTAButton>
            </div>

            <div className="mt-12 flex justify-center gap-8 text-sm opacity-90">
              <div className="flex items-center gap-2">
                <Home size={20} />
                <span>9 Appartamenti</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={20} />
                <span>Centro Bergamo</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={20} />
                <span>Qualità Garantita</span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Le nostre soluzioni</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(PROPERTY_TYPES).map(([key, type]) => (
              <div key={key} className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {key === 'stanza' && <Users className="text-blue-600" size={32} />}
                  {key === 'casa_vacanza' && <Home className="text-blue-600" size={32} />}
                  {key === 'affitto_lungo_termine' && <Calendar className="text-blue-600" size={32} />}
                </div>
                <h3 className="text-2xl font-bold mb-2">{type.label}</h3>
                <p className="text-gray-600 mb-6">{type.description}</p>
                <CTAButton variant="primary" href="/appartamenti">
                  Vedi gli alloggi
                </CTAButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      {!loading && properties.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-2">Appartamenti in evidenza</h2>
            <p className="text-gray-600 mb-12">Scopri una selezione delle nostre migliori proprietà</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="text-center">
              <CTAButton variant="secondary" href="/appartamenti">
                Vedi tutti gli appartamenti
              </CTAButton>
            </div>
          </div>
        </section>
      )}

      {/* Services Section */}
      {!loading && services.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-2 text-center">Servizi principali</h2>
            <p className="text-gray-600 mb-12 text-center">Tutti i servizi pensati per il tuo comfort</p>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {services.map((service) => (
                <div key={service.id} className="bg-white rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="text-blue-600" size={24} />
                  </div>
                  <h4 className="font-semibold mb-2">{service.name}</h4>
                  <p className="text-sm text-gray-600">{service.description.substring(0, 60)}...</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <CTAButton variant="primary" href="/servizi">
                Scopri tutti i servizi
              </CTAButton>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">Perché scegliere {SITE_CONFIG.name}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <MapPin className="text-blue-600 flex-shrink-0" size={32} />
              <div>
                <h3 className="font-bold text-lg mb-2">Posizione strategica</h3>
                <p className="text-gray-600">Tutte le nostre proprietà sono situate in zone centrali e ben servite dai trasporti pubblici.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Zap className="text-blue-600 flex-shrink-0" size={32} />
              <div>
                <h3 className="font-bold text-lg mb-2">Flessibilità massima</h3>
                <p className="text-gray-600">Soluzioni abitative per tutti i tipi di soggiorno: brevi, medi o lunghi periodi.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Heart className="text-blue-600 flex-shrink-0" size={32} />
              <div>
                <h3 className="font-bold text-lg mb-2">Cura dell'ospite</h3>
                <p className="text-gray-600">Assistenza diretta e personale, disponibili sempre per risolvere qualsiasi esigenza.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Shield className="text-blue-600 flex-shrink-0" size={32} />
              <div>
                <h3 className="font-bold text-lg mb-2">Qualità garantita</h3>
                <p className="text-gray-600">Pulizia accurata, manutenzione costante e ambienti sempre accoglienti e moderni.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Final CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Vuoi sapere se le date che ti interessano sono disponibili?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Contattaci subito e riceverai tutte le informazioni di cui hai bisogno.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <CTAButton variant="secondary" href="/come-prenotare">
              Richiedi disponibilità
            </CTAButton>
            <CTAButton variant="whatsapp">
              Scrivici su WhatsApp
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
