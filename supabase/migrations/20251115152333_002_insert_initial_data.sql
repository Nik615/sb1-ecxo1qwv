/*
  # Insert Initial Data

  1. Sample Properties - 9 apartments
    - 3 rooms (stanze) in shared apartments
    - 3 vacation homes (case vacanza)
    - 3 long-term rentals (affitto_lungo_termine)

  2. Sample Services - common offerings

  3. Sample FAQs - frequently asked questions in Italian
*/

INSERT INTO properties (name, slug, type, description, max_guests, zone, surface_area, bedrooms, beds_detail, bathrooms, floor, elevator, amenities, included_services, minimum_stay) VALUES
('Casa Centro Storico', 'casa-centro-storico', 'casa_vacanza', 'Accogliente appartamento nel cuore del centro storico. Perfetto per coppie e piccoli gruppi che desiderano esplorare la città a piedi.', 4, 'Centro Storico', 65, 2, '1 letto matrimoniale, 2 letti singoli', 1, 2, true, ARRAY['Wi-Fi', 'Aria condizionata', 'Riscaldamento', 'TV', 'Cucina attrezzata', 'Biancheria inclusa'], ARRAY['Pulizia iniziale', 'Biancheria da letto', 'Asciugamani', 'Assistenza ospiti'], 'Minimo 2 notti'),
('Stanza Doppia Università', 'stanza-doppia-universita', 'stanza', 'Stanza luminosa in appartamento condiviso. Ideale per studenti e lavoratori con spazi comuni per socializzare.', 2, 'Zona Università', 25, 1, '2 letti singoli', 1, 3, true, ARRAY['Wi-Fi', 'Aria condizionata', 'Riscaldamento', 'Spazi comuni', 'Cucina condivisa'], ARRAY['Biancheria da letto', 'Accesso spazi comuni'], 'Minimo 1 mese'),
('Loft Moderno Stazione', 'loft-moderno-stazione', 'casa_vacanza', 'Moderno loft con finiture contemporanee, vicino alla stazione centrale. Perfetto per chi arriva in treno.', 2, 'Vicino Stazione', 50, 1, '1 letto matrimoniale + divano letto', 1, 1, false, ARRAY['Wi-Fi', 'Aria condizionata', 'Riscaldamento', 'TV', 'Cucina completa', 'Lavastoviglie'], ARRAY['Pulizia iniziale', 'Biancheria', 'Servizio pulizie'], 'Minimo 1 notte'),
('Stanza Singola Centrale', 'stanza-singola-centrale', 'stanza', 'Stanza singola in posizione centrale. Perfetta per professionisti che cercano una soluzione comoda e tranquilla.', 1, 'Centro', 20, 1, '1 letto singolo', 1, 2, false, ARRAY['Wi-Fi', 'Riscaldamento', 'Aria condizionata'], ARRAY['Biancheria da letto', 'Accesso spazi comuni'], 'Minimo 2 settimane'),
('Villa Giardino Vacanza', 'villa-giardino-vacanza', 'casa_vacanza', 'Splendida villa con giardino privato. Ideale per famiglie e gruppi che desiderano privacy e spazi verdi.', 6, 'Zona Residenziale', 120, 3, '1 letto matrimoniale, 2 letti matrimoniali, 2 letti singoli', 2, 0, true, ARRAY['Wi-Fi', 'Aria condizionata', 'Riscaldamento', 'Giardino privato', 'Parcheggio', 'TV', 'Cucina grande', 'Lavastoviglie'], ARRAY['Pulizia giornaliera', 'Biancheria', 'Gestione giardino'], 'Minimo 3 notti'),
('Stanza Doppia Parco', 'stanza-doppia-parco', 'stanza', 'Stanza doppia affacciata sul parco. Ambiente tranquillo e verde, ideale per chi ama la natura.', 2, 'Zona Parco', 30, 1, '1 letto matrimoniale', 1, 1, false, ARRAY['Wi-Fi', 'Riscaldamento', 'Vista parco'], ARRAY['Biancheria da letto'], 'Minimo 1 mese'),
('Bilocale Affitto Lungo Termine', 'bilocale-affitto-lungo', 'affitto_lungo_termine', 'Comodo bilocale perfetto per periodi lunghi. Arredato completamente, pronto per trasferirsi subito.', 2, 'Zona Centrale', 55, 1, '1 letto matrimoniale + divano letto', 1, 2, true, ARRAY['Wi-Fi', 'Aria condizionata', 'Riscaldamento', 'Cucina attrezzata', 'Lavatrice', 'TV'], ARRAY['Pulizia settimanale', 'Manutenzione'], 'Minimo 3 mesi'),
('Trilocale Famiglia Affitto', 'trilocale-famiglia-affitto', 'affitto_lungo_termine', 'Trilocale ideale per famiglie. Tre camere separate, cucina spaziosa, posizione tranquilla vicino a scuole.', 5, 'Zona Scuole', 95, 3, '2 letti matrimoniali, 2 letti singoli', 2, 0, false, ARRAY['Wi-Fi', 'Riscaldamento', 'Aria condizionata', 'Cucina grande', 'Lavatrice', 'Lavastoviglie', 'Parcheggio'], ARRAY['Pulizia quindicinale', 'Manutenzione'], 'Minimo 6 mesi'),
('Monolocale Affitto', 'monolocale-affitto', 'affitto_lungo_termine', 'Monolocale accogliente con vista sulla strada principale. Perfetto per professionisti e lavoratori singoli.', 1, 'Zona Commerciale', 35, 1, '1 letto singolo + divano', 1, 3, true, ARRAY['Wi-Fi', 'Riscaldamento', 'Aria condizionata', 'Cucina', 'TV'], ARRAY['Pulizia quindicinale'], 'Minimo 3 mesi');

INSERT INTO services (name, category, description, icon_name) VALUES
('Transfer Aeroporto', 'trasporti', 'Servizio di trasporto da/per aeroporto. Disponibile 24/7. Costo concordato direttamente.', 'Car'),
('Transfer Stazione', 'trasporti', 'Ritiro e rientro dalla stazione ferroviaria. Prenotabile con anticipo.', 'Train'),
('Pulizia Extra', 'pulizie', 'Servizio di pulizia aggiuntivo durante il soggiorno. A richiesta, costo orario.', 'Sparkles'),
('Cambio Biancheria', 'pulizie', 'Cambio completo di lenzuola e asciugamani. Disponibile settimanalmente o su richiesta.', 'Shirt'),
('Wi-Fi Premium', 'servizi', 'Connessione internet ad alta velocità. Inclusa in tutte le proprietà.', 'Wifi'),
('Parcheggio Privato', 'parcheggio', 'Parcheggio sicuro privato. Disponibile presso alcune proprietà.', 'ParkingSquare'),
('Self Check-in', 'accoglienza', 'Accesso autonomo alle 24 ore con keypad o app. Massima flessibilità di arrivo.', 'KeyRound'),
('Accoglienza Personale', 'accoglienza', 'Benvenuto di persona con consegna chiavi e spiegazioni. Disponibile su appuntamento.', 'Users');

INSERT INTO faqs (question, answer, order_index) VALUES
('Quali sono gli orari di check-in e check-out?', 'Il check-in standard è dalle 15:00 in poi, mentre il check-out è entro le 10:00. Per esigenze diverse (arrivo anticipato o partenza tardiva), contattateci: cercheremo di adattarci quando possibile.', 1),
('È disponibile il parcheggio?', 'Sì, molte delle nostre proprietà dispongono di parcheggio privato o convenzionato. Vi indichiamo le opzioni disponibili al momento della prenotazione.', 2),
('Sono ammessi animali domestici?', 'Gli animali domestici sono consentiti in alcune proprietà. Vi consigliamo di contattarci per verificare la disponibilità e le eventuali condizioni.', 3),
('La biancheria da letto e gli asciugamani sono inclusi?', 'Sì, la biancheria da letto e gli asciugamani sono sempre inclusi. Curiamo personalmente la pulizia e la qualità.', 4),
('Qual è il soggiorno minimo?', 'Il soggiorno minimo varia in base al tipo di proprietà: 1 notte per case vacanza, 1 mese per stanze in appartamenti condivisi, 3 mesi per affitti a lungo termine.', 5),
('Come funzionano i pagamenti?', 'Non accettiamo pagamenti direttamente sul sito. Dopo la vostra richiesta, concordiamo insieme le modalità di pagamento più idonee (bonifico, contanti, piattaforme terze).', 6),
('È possibile affittare per periodi lunghi?', 'Assolutamente sì! Abbiamo proprietà dedicate agli affitti a lungo termine con tariffe speciali per periodi di 3+ mesi. Contattate il nostro team per tariffe personalizzate.', 7),
('Come posso richiedere un servizio transfer?', 'Potete richiederlo tramite il modulo di contatto indicando date e orari, oppure contattateci direttamente al telefono o WhatsApp. Vi comunicheremo il costo in base alla destinazione.', 8),
('Quali servizi sono inclusi nel prezzo?', 'La pulizia iniziale, la biancheria da letto e gli asciugamani sono sempre inclusi. Servizi aggiuntivi (transfer, pulizie extra, cambio biancheria) sono disponibili a tariffe speciali.', 9),
('Come viene mantenuta la privacy degli ospiti?', 'Il vostro comfort e la vostra privacy sono la nostra priorità. Vi forniamo i dettagli esatti della proprietà solo dopo la conferma della prenotazione, per motivi di sicurezza.', 10);
