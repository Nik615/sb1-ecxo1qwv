interface Review {
  rating: number;
  text: string;
  author: string;
  city: string;
}

const reviews: Review[] = [
  {
    rating: 4.9,
    text: 'Appartamento pulito e a due passi da Città Alta, Raffaele sempre disponibile. Abbiamo apprezzato la posizione strategica e la gentilezza del proprietario.',
    author: 'Anna',
    city: 'Milano',
  },
  {
    rating: 5.0,
    text: 'Check-in semplice, casa moderna e silenziosa. Perfetta per un weekend a Bergamo. Tutto funzionante e ben organizzato.',
    author: 'Luca',
    city: 'Roma',
  },
  {
    rating: 4.8,
    text: 'Ottima posizione, Wi-Fi veloce e letto comodissimo. Tornerò sicuramente. La casa ha superato le aspettative.',
    author: 'Giulia',
    city: 'Firenze',
  },
  {
    rating: 4.9,
    text: 'Arrivati tardi la sera, ma Raffaele ci ha aiutati con il transfer dall\'aeroporto. Servizio impeccabile e grande disponibilità.',
    author: 'Marco',
    city: 'Napoli',
  },
  {
    rating: 4.7,
    text: 'Appartamento luminoso, vista stupenda su Bergamo e parcheggio comodo nelle vicinanze. Ideale per chi viene in macchina.',
    author: 'Elisa',
    city: 'Torino',
  },
  {
    rating: 5.0,
    text: 'Perfetto per lavoro: vicino alla stazione, tranquillo e con tutti i comfort. Ho lavorato da remoto senza problemi.',
    author: 'Davide',
    city: 'Bologna',
  },
  {
    rating: 4.8,
    text: 'Casa molto curata, foto reali e comunicazione chiara fin dal primo messaggio. Nessuna sorpresa negativa, anzi!',
    author: 'Sara',
    city: 'Verona',
  },
  {
    rating: 4.9,
    text: 'Posizione strategica per visitare Città Alta, consigli utilissimi su cosa vedere e dove mangiare. Un soggiorno perfetto.',
    author: 'Federico',
    city: 'Genova',
  },
];

export function ReviewsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Recensioni degli ospiti
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Chi ha soggiornato nei nostri appartamenti a Bergamo racconta la sua esperienza.
            Da chi viene per un weekend a chi si ferma per lavoro, le nostre case ricevono valutazioni molto positive per posizione, pulizia e disponibilità del proprietario.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, index) => {
            const stars = '⭐'.repeat(Math.floor(review.rating));
            return (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-base">{stars}</span>
                  <span className="text-base font-semibold text-gray-800">
                    {review.rating}/5
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  "{review.text}"
                </p>
                <p className="text-sm text-gray-500 font-medium">
                  {review.author}, {review.city}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
