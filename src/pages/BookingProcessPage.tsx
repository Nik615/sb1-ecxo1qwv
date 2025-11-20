import { Check, MessageSquare, Calendar, Handshake, HomeIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactForm } from '../components/ContactForm';
import { useState, useEffect } from 'react';

export function BookingProcessPage() {
  const [activeSection, setActiveSection] = useState('processo');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['processo', 'tipologie', 'info', 'form'];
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

  const steps = [
    {
      number: 1,
      icon: MessageSquare,
      title: 'Contattaci',
      description: 'Invia una richiesta indicando le date che ti interessano, il numero di ospiti e il tipo di soggiorno desiderato. Puoi farlo tramite il modulo di contatto, email, WhatsApp o chiamando direttamente.',
    },
    {
      number: 2,
      icon: HomeIcon,
      title: 'Ti offriamo le soluzioni',
      description: 'Ti invieremo le proprietà disponibili nelle tue date, complete di foto, descrizioni dettagliate e prezzi. Se necessario, faremo una videochiamata per mostrarvi la proprietà.',
    },
    {
      number: 3,
      icon: Handshake,
      title: 'Concordiamo i dettagli',
      description: 'Una volta scelto l\'appartamento, concordiamo insieme i termini: prenotazione, caparra, modalità di pagamento, condizioni di cancellazione e ogni altro dettaglio importante.',
    },
    {
      number: 4,
      icon: Calendar,
      title: 'Conferma e check-in',
      description: 'Riceverai la conferma definitiva con tutte le istruzioni per il check-in, gli orari, le indicazioni di accesso e tutte le informazioni utili per il tuo soggiorno.',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Come Prenotare</h1>
          <p className="text-lg opacity-90">
            Processo semplice in 4 step per prenotare il tuo soggiorno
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
                  onClick={() => scrollToSection('processo')}
                  className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                    activeSection === 'processo'
                      ? 'bg-blue-100 text-blue-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Il processo
                </button>
                <button
                  onClick={() => scrollToSection('tipologie')}
                  className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                    activeSection === 'tipologie'
                      ? 'bg-blue-100 text-blue-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Tipologie soggiorno
                </button>
                <button
                  onClick={() => scrollToSection('info')}
                  className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                    activeSection === 'info'
                      ? 'bg-blue-100 text-blue-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Info importanti
                </button>
                <button
                  onClick={() => scrollToSection('form')}
                  className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                    activeSection === 'form'
                      ? 'bg-blue-100 text-blue-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Richiedi disponibilità
                </button>
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-16">
            <section id="processo" className="scroll-mt-24">
              <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded mb-12">
                <h2 className="text-xl font-bold text-amber-900 mb-3">Importante</h2>
                <p className="text-amber-800 leading-relaxed">
                  Il nostro sito NON permette di prenotare e pagare direttamente online. Dopo aver compilato una richiesta, il proprietario ti contatterà per confermare le date, concordare i dettagli e indicarti le modalità di pagamento.
                </p>
              </div>

              <div className="space-y-12">
                {steps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.number} className="flex gap-6 md:gap-8">
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 font-bold text-2xl shadow-md">
                          {step.number}
                        </div>
                        {step.number < steps.length && (
                          <div className="w-1 h-20 bg-blue-200 mt-2"></div>
                        )}
                      </div>

                      <div className="pb-8 flex-grow">
                        <div className="flex items-center gap-3 mb-3">
                          <Icon className="text-blue-600" size={28} />
                          <h3 className="text-2xl font-bold">{step.title}</h3>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-16 bg-green-50 border-2 border-green-600 rounded-lg p-8 text-center">
                <div className="flex justify-center mb-4">
                  <Check className="text-green-600" size={48} />
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-2">Pronto per il soggiorno!</h3>
                <p className="text-green-800">
                  A questo punto sei tutto pronto per il check-in e per goderti il tuo soggiorno.
                </p>
              </div>
            </section>

            <section id="tipologie" className="scroll-mt-24">
              <h2 className="text-3xl font-bold mb-12">Tipologie di soggiorno disponibili</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-3 text-blue-600">Soggiorni Brevi</h3>
                  <p className="text-gray-700 text-sm leading-relaxed mb-3">
                    Ideali per vacanze, visite e brevi permanenze in città.
                  </p>
                  <p className="text-sm text-blue-900 font-semibold">Minimo: 1-2 notti</p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-3 text-blue-600">Affitti Medi</h3>
                  <p className="text-gray-700 text-sm leading-relaxed mb-3">
                    Perfetti per lavoratori e studenti che cercano sistemazioni temporanee.
                  </p>
                  <p className="text-sm text-blue-900 font-semibold">Minimo: 1 mese</p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-3 text-blue-600">Affitti Lunghi</h3>
                  <p className="text-gray-700 text-sm leading-relaxed mb-3">
                    Soluzioni stabili per trasferimenti, professionisti e famiglie.
                  </p>
                  <p className="text-sm text-blue-900 font-semibold">Minimo: 3+ mesi</p>
                </div>
              </div>
            </section>

            <section id="info" className="scroll-mt-24">
              <h2 className="text-3xl font-bold mb-8">Informazioni importanti</h2>

              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-3 text-blue-600">Pagamenti</h3>
                  <p className="text-gray-700 leading-relaxed">
                    I pagamenti NON avvengono sul sito. Il proprietario ti comunicherà le modalità preferite (bonifico, contanti, PayPal, ecc.). Generalmente richiediamo una caparra per confermare la prenotazione.
                  </p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-3 text-blue-600">Cancellazione</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">→</span>
                      <span>Cancellazione gratuita fino a 14 giorni prima</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">→</span>
                      <span>50% di rimborso tra 14 e 7 giorni prima</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">→</span>
                      <span>Nessun rimborso a meno di 7 giorni</span>
                    </li>
                  </ul>
                  <p className="text-sm text-gray-600 italic mt-3">
                    Le condizioni esatte verranno concordate al momento della prenotazione.
                  </p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-3 text-blue-600">Cosa è incluso</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Pulizia iniziale, biancheria da letto e asciugamani sono sempre inclusi. Servizi extra (transfer, pulizie aggiuntive, cambio biancheria) hanno costi separati.
                  </p>
                </div>
              </div>
            </section>

            <section id="form" className="scroll-mt-24">
              <h2 className="text-3xl font-bold mb-8">Richiedi disponibilità</h2>
              <div className="bg-gray-50 rounded-lg p-8">
                <ContactForm />
              </div>
            </section>
          </div>
        </div>
      </div>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Hai domande?</h2>
          <p className="text-lg mb-8 opacity-90">
            Consulta le nostre FAQ o contattaci direttamente per qualsiasi informazione.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/faq"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Vai alle FAQ
            </Link>
            <Link
              to="/chi-siamo"
              className="bg-blue-500 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Contattaci
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
