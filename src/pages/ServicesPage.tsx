import { useState, useEffect } from 'react';
import { getServicesByCategory, Service } from '../utils/supabase';
import { Car, Train, Sparkles, Shirt, Wifi, ParkingSquare, KeyRound, Users } from 'lucide-react';

export function ServicesPage() {
  const [services, setServices] = useState<Record<string, Service[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const categories = ['trasporti', 'pulizie', 'servizi', 'parcheggio', 'accoglienza'];
        const result: Record<string, Service[]> = {};

        for (const category of categories) {
          const categoryServices = await getServicesByCategory(category);
          result[category] = categoryServices;
        }

        setServices(result);
      } catch (err) {
        console.error('Error loading services:', err);
      } finally {
        setLoading(false);
      }
    };
    loadServices();
  }, []);

  const iconMap: Record<string, React.ReactNode> = {
    Car: <Car size={32} />,
    Train: <Train size={32} />,
    Sparkles: <Sparkles size={32} />,
    Shirt: <Shirt size={32} />,
    Wifi: <Wifi size={32} />,
    ParkingSquare: <ParkingSquare size={32} />,
    KeyRound: <KeyRound size={32} />,
    Users: <Users size={32} />,
  };

  const categoryTitles: Record<string, string> = {
    trasporti: 'Trasporti',
    pulizie: 'Pulizie e Biancheria',
    servizi: 'Servizi Speciali',
    parcheggio: 'Parcheggio',
    accoglienza: 'Check-in e Accoglienza',
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Servizi per il tuo soggiorno</h1>
          <p className="text-lg opacity-90">
            Mettiamo a disposizione una vasta gamma di servizi per rendere il tuo soggiorno comodo e senza pensieri.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      {loading ? (
        <div className="py-16 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600 mt-4">Caricamento servizi...</p>
        </div>
      ) : (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {Object.entries(services).map(([category, categoryServices]) => (
              categoryServices.length > 0 && (
                <div key={category} className="mb-16">
                  <h2 className="text-3xl font-bold mb-8">{categoryTitles[category]}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoryServices.map((service) => (
                      <div key={service.id} className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-lg p-6 hover:shadow-lg transition-shadow">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600">
                          {iconMap[service.icon_name] || <Car size={32} />}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                        <p className="text-gray-700 text-sm leading-relaxed">{service.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            ))}
          </div>
        </section>
      )}

      {/* Detail Sections */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Transfer Section */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-2xl font-bold mb-4">Transfer e Taxi</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Organizziamo il vostro trasporto da e per l'aeroporto, la stazione ferroviaria o qualsiasi altra destinazione. Il nostro servizio è disponibile 24/7 con prenotazione anticipata. I costi vengono concordati direttamente con il proprietario in base alla destinazione e alla disponibilità del momento.
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4">
              <p className="text-sm text-blue-900">
                Contattateci con le vostre esigenze di trasporto e vi forniremo un preventivo personalizzato.
              </p>
            </div>
          </div>

          {/* Cleaning Section */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-2xl font-bold mb-4">Pulizie e Biancheria</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Tutte le nostre proprietà vengono pulite accuratamente prima del vostro arrivo. La biancheria da letto e gli asciugamani di alta qualità sono sempre inclusi nel soggiorno. Per soggiorni lunghi, offriamo servizi di pulizia settimanale o quindicinale e cambio biancheria su richiesta.
            </p>
            <ul className="space-y-2 text-gray-700 mb-4">
              <li className="flex items-center gap-2">
                <span className="text-blue-600">✓</span> Pulizia iniziale inclusa
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">✓</span> Biancheria di qualità premium
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">✓</span> Servizi extra disponibili su richiesta
              </li>
            </ul>
          </div>

          {/* Check-in Section */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-2xl font-bold mb-4">Check-in e Check-out</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Offriamo due opzioni di accoglienza: self check-in con accesso autonomo attraverso keypad o app (disponibile 24/7) e accoglienza personale su appuntamento. Il check-in standard è dalle 15:00 in poi, mentre il check-out è entro le 10:00 del mattino. Per esigenze particolari (arrivo anticipato o partenza tardiva), contattateci: faremo il possibile per adattarci ai vostri orari.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 border border-green-200 rounded p-4">
                <p className="font-semibold text-green-900 mb-2">Self Check-in</p>
                <p className="text-sm text-green-800">Accesso autonomo 24/7 con keypad digitale o app mobile</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded p-4">
                <p className="font-semibold text-blue-900 mb-2">Accoglienza Personale</p>
                <p className="text-sm text-blue-800">Benvenuto di persona con consegna chiavi e spiegazioni</p>
              </div>
            </div>
          </div>

          {/* Additional Services Section */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-2xl font-bold mb-4">Servizi Aggiuntivi su Richiesta</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Abbiamo convenzioni con diversi partner locali per offrire servizi aggiuntivi. Contattateci per informazioni su:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">→</span> <span>Parcheggi convenzionati in zona</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">→</span> <span>Consigli su ristoranti e locali tipici</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">→</span> <span>Prenotazione di attività e visite guidate</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">→</span> <span>Servizi di assistenza per aziende e gruppi</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
