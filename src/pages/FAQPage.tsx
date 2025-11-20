import { useState, useEffect } from 'react';
import { getFAQs, FAQ } from '../utils/supabase';
import { ChevronDown } from 'lucide-react';

export function FAQPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFAQs = async () => {
      try {
        const data = await getFAQs();
        setFaqs(data);
      } catch (err) {
        console.error('Error loading FAQs:', err);
      } finally {
        setLoading(false);
      }
    };
    loadFAQs();
  }, []);

  const toggleExpanded = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Domande Frequenti (FAQ)</h1>
          <p className="text-lg opacity-90">
            Qui troverai le risposte alle domande più comuni sui nostri servizi e proprietà.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-4">Caricamento domande frequenti...</p>
            </div>
          ) : faqs.length > 0 ? (
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                >
                  <button
                    onClick={() => toggleExpanded(faq.id)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-800 text-left">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      size={20}
                      className={`text-blue-600 flex-shrink-0 ml-4 transition-transform ${
                        expandedId === faq.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {expandedId === faq.id && (
                    <div className="px-6 pb-4 border-t border-gray-200 bg-gray-50">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Nessuna domanda trovata.</p>
            </div>
          )}
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">Non hai trovato una risposta?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-xl">☎️</span>
              </div>
              <h3 className="font-semibold mb-2">Chiama</h3>
              <p className="text-sm text-gray-600 mb-3">
                Contattaci direttamente per ricevere aiuto immediato
              </p>
              <a href="/contatti" className="text-blue-600 hover:text-blue-700 font-medium">
                Visualizza numero
              </a>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 font-bold text-xl">💬</span>
              </div>
              <h3 className="font-semibold mb-2">WhatsApp</h3>
              <p className="text-sm text-gray-600 mb-3">
                Scrivici su WhatsApp per una risposta veloce
              </p>
              <a href="/contatti" className="text-green-600 hover:text-green-700 font-medium">
                Inizia chat
              </a>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold text-xl">📧</span>
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-gray-600 mb-3">
                Inviaci un'email con la tua domanda
              </p>
              <a href="/contatti" className="text-purple-600 hover:text-purple-700 font-medium">
                Invia messaggio
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Info */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Argomenti principali</h2>

          <div className="space-y-4">
            <div className="border-l-4 border-blue-600 bg-blue-50 p-4 rounded">
              <h3 className="font-semibold text-blue-900 mb-2">Check-in e Check-out</h3>
              <p className="text-sm text-blue-800">
                Informazioni su orari, accesso, self check-in e accoglienza personale.
              </p>
            </div>

            <div className="border-l-4 border-green-600 bg-green-50 p-4 rounded">
              <h3 className="font-semibold text-green-900 mb-2">Servizi Inclusi e Extra</h3>
              <p className="text-sm text-green-800">
                Dettagli su quali servizi sono inclusi e quali possono essere aggiunti.
              </p>
            </div>

            <div className="border-l-4 border-yellow-600 bg-yellow-50 p-4 rounded">
              <h3 className="font-semibold text-yellow-900 mb-2">Pagamenti e Cancellazioni</h3>
              <p className="text-sm text-yellow-800">
                Informazioni su modalità di pagamento, caparrone e condizioni di cancellazione.
              </p>
            </div>

            <div className="border-l-4 border-red-600 bg-red-50 p-4 rounded">
              <h3 className="font-semibold text-red-900 mb-2">Animali e Restrizioni</h3>
              <p className="text-sm text-red-800">
                Regole sulla presenza di animali domestici e altre restrizioni.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
