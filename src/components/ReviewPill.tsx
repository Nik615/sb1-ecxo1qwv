import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface Review {
  rating: number;
  text: string;
  author: string;
  city: string;
}

const reviews: Review[] = [
  {
    rating: 4.9,
    text: 'Appartamento pulito e a due passi da Città Alta, Raffaele sempre disponibile.',
    author: 'Anna',
    city: 'Milano',
  },
  {
    rating: 5.0,
    text: 'Check-in semplice, casa moderna e silenziosa. Perfetta per un weekend a Bergamo.',
    author: 'Luca',
    city: 'Roma',
  },
  {
    rating: 4.8,
    text: 'Ottima posizione, Wi-Fi veloce e letto comodissimo. Tornerò sicuramente.',
    author: 'Giulia',
    city: 'Firenze',
  },
  {
    rating: 4.9,
    text: 'Arrivati tardi la sera, ma Raffaele ci ha aiutati con il transfer dall\'aeroporto.',
    author: 'Marco',
    city: 'Napoli',
  },
  {
    rating: 4.7,
    text: 'Appartamento luminoso, vista stupenda su Bergamo e parcheggio comodo nelle vicinanze.',
    author: 'Elisa',
    city: 'Torino',
  },
  {
    rating: 5.0,
    text: 'Perfetto per lavoro: vicino alla stazione, tranquillo e con tutti i comfort.',
    author: 'Davide',
    city: 'Bologna',
  },
  {
    rating: 4.8,
    text: 'Casa molto curata, foto reali e comunicazione chiara fin dal primo messaggio.',
    author: 'Sara',
    city: 'Verona',
  },
  {
    rating: 4.9,
    text: 'Posizione strategica per visitare Città Alta, consigli utilissimi su cosa vedere e dove mangiare.',
    author: 'Federico',
    city: 'Genova',
  },
];

export function ReviewPill() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [isVisible]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
    }, 300);
  };

  if (!isVisible) return null;

  const currentReview = reviews[currentIndex];
  const stars = '⭐'.repeat(Math.floor(currentReview.rating));

  return (
    <div
      className={`fixed bottom-6 left-6 z-50 transition-all duration-300 ${
        isClosing ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
      }`}
    >
      <div className="bg-white rounded-lg shadow-lg p-4 max-w-xs sm:max-w-sm border border-gray-100">
        <div className="flex justify-between items-start gap-3">
          <div className="flex-grow min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm">{stars}</span>
              <span className="text-sm font-semibold text-gray-800">
                {currentReview.rating}/5
              </span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed mb-2 line-clamp-2">
              "{currentReview.text}"
            </p>
            <p className="text-xs text-gray-500">
              {currentReview.author}, {currentReview.city}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Chiudi recensioni"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
