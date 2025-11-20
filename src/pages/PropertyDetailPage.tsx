import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getPropertyBySlug, Property } from '../utils/supabase';
import { ContactForm } from '../components/ContactForm';
import { Users, MapPin, Home, Bath, Eye, Wifi, Wind, Droplets, Shirt, Utensils } from 'lucide-react';
import { PLACEHOLDER_IMAGE } from '../config/constants';

export function PropertyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    const loadProperty = async () => {
      if (!slug) return;
      try {
        const data = await getPropertyBySlug(slug);
        setProperty(data);
      } catch (err) {
        console.error('Error loading property:', err);
      } finally {
        setLoading(false);
      }
    };
    loadProperty();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600 mt-4">Caricamento proprietà...</p>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Appartamento non trovato</h1>
          <p className="text-gray-600">Scusa, non abbiamo trovato l'appartamento che stai cercando.</p>
        </div>
      </div>
    );
  }

  const images = property.image_urls?.length > 0 ? property.image_urls : [PLACEHOLDER_IMAGE];
  const currentImage = images[selectedImageIndex];

  const typeLabels: Record<string, string> = {
    stanza: 'Stanza',
    casa_vacanza: 'Casa Vacanza',
    affitto_lungo_termine: 'Affitto Lungo Termine',
  };

  const amenityIcons: Record<string, React.ReactNode> = {
    'Wi-Fi': <Wifi size={20} />,
    'Aria condizionata': <Wind size={20} />,
    'Riscaldamento': <Droplets size={20} />,
    'Lavatrice': <Shirt size={20} />,
    'Cucina attrezzata': <Utensils size={20} />,
    'Lavastoviglie': <Utensils size={20} />,
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{property.name}</h1>
              <p className="text-lg opacity-90">{property.zone}</p>
            </div>
            <span className="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold">
              {typeLabels[property.type]}
            </span>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <img
              src={currentImage}
              alt={property.name}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>

          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    idx === selectedImageIndex ? 'border-blue-600' : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section>
              <h2 className="text-2xl font-bold mb-4">Descrizione</h2>
              <p className="text-gray-700 leading-relaxed">{property.description}</p>
            </section>

            {/* Property Details Table */}
            <section>
              <h2 className="text-2xl font-bold mb-4">Dettagli della proprietà</h2>
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6">
                  {property.surface_area && (
                    <div>
                      <p className="text-gray-600 font-medium">Superficie</p>
                      <p className="text-lg font-semibold">{property.surface_area} m²</p>
                    </div>
                  )}

                  <div>
                    <p className="text-gray-600 font-medium">Camere</p>
                    <p className="text-lg font-semibold">{property.bedrooms}</p>
                  </div>

                  <div>
                    <p className="text-gray-600 font-medium">Letti</p>
                    <p className="text-lg font-semibold">{property.beds_detail}</p>
                  </div>

                  <div>
                    <p className="text-gray-600 font-medium">Bagni</p>
                    <p className="text-lg font-semibold">{property.bathrooms}</p>
                  </div>

                  {property.floor !== null && (
                    <div>
                      <p className="text-gray-600 font-medium">Piano</p>
                      <p className="text-lg font-semibold">{property.floor}</p>
                    </div>
                  )}

                  <div>
                    <p className="text-gray-600 font-medium">Ascensore</p>
                    <p className="text-lg font-semibold">{property.elevator ? 'Sì' : 'No'}</p>
                  </div>

                  <div className="sm:col-span-2">
                    <p className="text-gray-600 font-medium">Max ospiti</p>
                    <div className="flex items-center gap-1 text-lg font-semibold">
                      <Users size={20} />
                      {property.max_guests} persone
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Stay Type */}
            <section>
              <h2 className="text-2xl font-bold mb-4">Tipologia di soggiorno</h2>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <p className="text-gray-700 mb-3">
                  <strong className="text-blue-900">Tipo:</strong> {typeLabels[property.type]}
                </p>
                <p className="text-gray-700">
                  <strong className="text-blue-900">Minimo soggiorno:</strong> {property.minimum_stay}
                </p>
              </div>
            </section>

            {/* Amenities */}
            <section>
              <h2 className="text-2xl font-bold mb-4">Servizi e dotazioni</h2>

              {property.included_services.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-3 text-blue-600">Servizi inclusi</h3>
                  <ul className="space-y-2">
                    {property.included_services.map((service, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <span className="text-blue-600">✓</span>
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {property.amenities.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3 text-blue-600">Dotazioni disponibili</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {property.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                        <div className="text-blue-600">
                          {amenityIcons[amenity] || <Home size={20} />}
                        </div>
                        <span className="text-gray-700">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Availability Info */}
            <section className="bg-amber-50 border border-amber-200 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-2 text-amber-900">Disponibilità</h2>
              <p className="text-amber-800">
                La disponibilità varia in base al periodo. Compila il modulo qui sotto per richiedere le date che ti interessano. Ti risponderemo il prima possibile con tutte le informazioni.
              </p>
            </section>
          </div>

          {/* Sidebar - Contact Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <ContactForm propertyId={property.id} propertyName={property.name} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
