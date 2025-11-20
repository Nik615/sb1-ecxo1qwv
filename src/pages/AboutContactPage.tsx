import { Heart, Zap, Users, Shield, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { SITE_CONFIG, IMAGES } from '../config/constants';
import { useState, useEffect } from 'react';

export function AboutContactPage() {
  const [activeSection, setActiveSection] = useState('storia');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['storia', 'proprietario', 'valori', 'contatti'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
    }
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Chi siamo e Contatti</h1>
          <p className="text-lg opacity-90">
            Scopri la nostra storia e come metterti in contatto con noi
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-lg shadow-md p-6">
              <h3 className="font-bold text-lg mb-4 text-gray-800">In questa pagina</h3>
              <nav className="space-y-2">
                <button
                  onClick={() => scrollToSection('storia')}
                  className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                    activeSection === 'storia'
                      ? 'bg-blue-100 text-blue-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  La nostra storia
                </button>
                <button
                  onClick={() => scrollToSection('proprietario')}
                  className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                    activeSection === 'proprietario'
                      ? 'bg-blue-100 text-blue-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Il proprietario
                </button>
                <button
                  onClick={() => scrollToSection('valori')}
                  className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                    activeSection === 'valori'
                      ? 'bg-blue-100 text-blue-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  I nostri valori
                </button>
                <button
                  onClick={() => scrollToSection('contatti')}
                  className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                    activeSection === 'contatti'
                      ? 'bg-blue-100 text-blue-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Contattaci
                </button>
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-16">
            <section id="storia" className="scroll-mt-24">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-6">La nostra storia</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    {SITE_CONFIG.name} nasce dalla passione di {SITE_CONFIG.owner} per l'ospitalità e dal desiderio di offrire ai nostri ospiti soluzioni abitative di qualità, flessibili e sempre attente ai loro bisogni.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Negli anni abbiamo sviluppato una rete di 9 proprietà strategicamente situate a {SITE_CONFIG.city}, ognuna scelta e curata per garantire il massimo comfort e la massima funzionalità, indipendentemente dal tipo di soggiorno.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Oggi siamo orgogliosi di accogliere ospiti da tutto il mondo, offrendo loro non solo una stanza, ma un'esperienza autentica e personale.
                  </p>
                </div>
                <div>
                  <img
                    src={IMAGES.bergamoCittaAlta}
                    alt="Bergamo Città Alta"
                    className="rounded-lg shadow-lg h-96 object-cover w-full"
                  />
                </div>
              </div>
            </section>

            <section id="proprietario" className="bg-blue-50 rounded-lg p-8 scroll-mt-24">
              <h2 className="text-2xl font-bold mb-4">Conosci il proprietario</h2>
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-shrink-0">
                  <img
                    src={IMAGES.placeholder}
                    alt={SITE_CONFIG.owner}
                    className="w-32 h-32 rounded-full object-cover shadow-md"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{SITE_CONFIG.owner}</h3>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    Mi chiamo {SITE_CONFIG.owner} e da diversi anni mi dedico con passione alla gestione di proprietà immobiliari e all'ospitalità. La mia mission è quella di offrire ai nostri ospiti un soggiorno memorabile, in ambienti puliti, accoglienti e ben mantenuti.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Credo fermamente nel contatto umano e nella comunicazione diretta. Sono sempre disponibile per risolvere qualsiasi esigenza e per assicurare che il vostro soggiorno sia perfetto.
                  </p>
                </div>
              </div>
            </section>

            <section id="valori" className="scroll-mt-24">
              <h2 className="text-3xl font-bold mb-8">I nostri valori</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-lg shadow-md p-8">
                  <div className="flex items-center mb-4">
                    <Heart className="text-red-500 mr-3" size={28} />
                    <h3 className="text-xl font-bold">Cura dell'ospite</h3>
                  </div>
                  <p className="text-gray-700">
                    Il benessere e la soddisfazione dei nostri ospiti è la nostra priorità assoluta. Diamo sempre il massimo per fare in modo che vi sentiate a casa.
                  </p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-8">
                  <div className="flex items-center mb-4">
                    <Shield className="text-blue-500 mr-3" size={28} />
                    <h3 className="text-xl font-bold">Qualità garantita</h3>
                  </div>
                  <p className="text-gray-700">
                    Pulizia accurata, manutenzione costante e ambienti sempre moderni e funzionali. Non scendiamo a compromessi sulla qualità.
                  </p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-8">
                  <div className="flex items-center mb-4">
                    <Zap className="text-yellow-500 mr-3" size={28} />
                    <h3 className="text-xl font-bold">Flessibilità</h3>
                  </div>
                  <p className="text-gray-700">
                    Sappiamo che ogni ospite ha esigenze diverse. Offriamo soluzioni abitative variegate e servizi su misura per adattarsi a qualsiasi necessità.
                  </p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-8">
                  <div className="flex items-center mb-4">
                    <Users className="text-green-500 mr-3" size={28} />
                    <h3 className="text-xl font-bold">Contatto umano</h3>
                  </div>
                  <p className="text-gray-700">
                    Crediamo nel valore del contatto diretto e personale. Sei sempre una persona, non un numero, per noi.
                  </p>
                </div>
              </div>
            </section>

            <section id="contatti" className="scroll-mt-24">
              <h2 className="text-3xl font-bold mb-8">Contattaci</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Telefono</h3>
                      <a
                        href={`tel:${SITE_CONFIG.phone}`}
                        className="text-blue-600 hover:text-blue-700 font-medium"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                      <p className="text-sm text-gray-600 mt-1">Lun-Sab, 9:00-18:00</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-blue-600 hover:text-blue-700 font-medium break-all text-sm"
                      >
                        {SITE_CONFIG.email}
                      </a>
                      <p className="text-sm text-gray-600 mt-1">Risposta entro 24h</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="text-green-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">WhatsApp</h3>
                      <a
                        href={SITE_CONFIG.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700 font-medium"
                      >
                        Scrivici
                      </a>
                      <p className="text-sm text-gray-600 mt-1">Risposta rapida</p>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-3 bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Indirizzo</h3>
                      <p className="text-gray-700">{SITE_CONFIG.address}</p>
                      <p className="text-gray-700">{SITE_CONFIG.city}, {SITE_CONFIG.region}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-6 text-center">Inviaci un messaggio</h3>
                <ContactForm />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
