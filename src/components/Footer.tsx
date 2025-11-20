import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">{SITE_CONFIG.name}</h3>
            <p className="text-sm">Scopri i nostri appartamenti perfetti per il tuo soggiorno.</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Pagine</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/appartamenti" className="hover:text-white transition-colors">Appartamenti</Link></li>
              <li><Link to="/servizi" className="hover:text-white transition-colors">Servizi</Link></li>
              <li><Link to="/come-prenotare" className="hover:text-white transition-colors">Come Prenotare</Link></li>
              <li><Link to="/chi-siamo" className="hover:text-white transition-colors">Chi Siamo</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contatti</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <Phone size={16} />
                <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <MessageCircle size={16} />
                <a href={SITE_CONFIG.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Indirizzo</h4>
            <div className="flex items-start space-x-2 text-sm">
              <MapPin size={16} className="mt-1 flex-shrink-0" />
              <p>{SITE_CONFIG.address}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-center md:text-left">
              © {currentYear} {SITE_CONFIG.name}. Tutti i diritti riservati.
            </p>
            <div className="flex space-x-6 text-sm mt-4 md:mt-0">
              <Link to="/chi-siamo" className="hover:text-white transition-colors">Chi Siamo</Link>
              <Link to="/faq" className="hover:text-white transition-colors">FAQ</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
