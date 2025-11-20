import { useState, useEffect } from 'react';
import { getProperties, Property } from '../utils/supabase';
import { PROPERTY_TYPES } from '../config/constants';
import { PropertyCard } from '../components/PropertyCard';

export function ApartmentsPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProperties = async () => {
      try {
        const data = await getProperties();
        setProperties(data);
        setFilteredProperties(data);
      } catch (err) {
        console.error('Error loading properties:', err);
      } finally {
        setLoading(false);
      }
    };
    loadProperties();
  }, []);

  const handleFilterChange = (type: string) => {
    setSelectedType(type);
    if (type === 'all') {
      setFilteredProperties(properties);
    } else {
      setFilteredProperties(properties.filter((p) => p.type === type));
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Le nostre soluzioni abitative</h1>
          <p className="text-lg opacity-90">
            Scopri i 9 alloggi disponibili, ognuno scelto per offrirti il massimo comfort e la massima flessibilità.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="bg-gray-50 py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold mb-4">Filtra per tipo:</h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleFilterChange('all')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                selectedType === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-800 border border-gray-300 hover:border-blue-600'
              }`}
            >
              Tutti
            </button>

            {Object.entries(PROPERTY_TYPES).map(([key, type]) => (
              <button
                key={key}
                onClick={() => handleFilterChange(key)}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  selectedType === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-800 border border-gray-300 hover:border-blue-600'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-4">Caricamento appartamenti...</p>
            </div>
          ) : filteredProperties.length > 0 ? (
            <>
              <p className="text-gray-600 mb-8">
                Visualizzando {filteredProperties.length} {filteredProperties.length === 1 ? 'alloggio' : 'alloggi'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Nessun alloggio trovato per questa categoria.</p>
              <p className="text-gray-500">Prova a selezionare un altro filtro.</p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-4">Tre categorie per tutte le esigenze</h2>

          <div className="space-y-4 text-gray-700">
            <p>
              <strong>Stanze:</strong> Perfette per studenti e lavoratori che cercano una soluzione economica in appartamenti condivisi con spazi comuni.
            </p>
            <p>
              <strong>Case Vacanza:</strong> Ideali per soggiorni brevi, perfette per coppie, famiglie e piccoli gruppi che desiderano esplorare la città.
            </p>
            <p>
              <strong>Affitti a Lungo Termine:</strong> Soluzioni complete e arredate per chi cerca una sistemazione stabile, adatte a professionisti, aziende e famiglie.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
