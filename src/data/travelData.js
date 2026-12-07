export const tripMeta = {
    title: 'Preventivi Weekend Lungo • Marzo 2027',
    subtitle: 'Partenza da Napoli (NAP) • Gruppo di 8 Persone • Volo + Casa/Hotel (No Ostelli)',
    period: 'Ven 26 – Lun 29 Marzo 2027',
    nights: 3,
    guests: 8,
    budgetPerPerson: 500,
    departureAirport: 'Napoli Capodichino (NAP)',
    easterNote:
        'Attenzione: il weekend 26–29 marzo 2027 coincide con la Pasqua (Venerdì Santo 26/03 – Pasquetta 29/03). Prenotare con anticipo blocca le tariffe migliori, soprattutto in Spagna dove si celebra la Semana Santa.',
    lastUpdated: 'Dicembre 2026'
};

export const destinations = [
    {
        id: 'madrid',
        name: 'Madrid',
        country: 'Spagna',
        flag: '🇪🇸',
        airportCode: 'MAD',
        rank: 1,
        badge: '🏆 #1 Miglior Qualità / Prezzo & Centro',
        valueScore: 9.6,
        proximityScore: '10/10 • A 30m da Plaza Mayor / Sol',
        weatherMarch: '17°C / 7°C • Soleggiato e primaverile',
        heroImage: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1574556462575-eb106a5865a0?auto=format&fit=crop&w=1200&q=80'
        ],
        description:
            'Madrid è la scelta più equilibrata per un gruppo di 8 amici: voli diretti comodi da Napoli, appartamenti spaziosi e hotel centralissimi tra Puerta del Sol, Plaza Mayor e Gran Vía a prezzi super competitivi, tapas bar economici e movida fino all’alba.',
        whyChoose:
            'Massima centralità a piedi (alloggi letteralmente tra Sol, Plaza Mayor e Gran Vía), doppio collegamento diretto da Napoli (Iberia Express e Ryanair) e costo totale ben sotto i 400€ a persona anche aggiungendo il trolley.',
        airportTransfer:
            'Metro Linea 8 o Cercanías C1/C10 in 25 min (~3–5€ a testa), oppure 2 Uber/Taxi a tariffa fissa centro città (33€ a taxi = ~8€ a persona).',
        nightlife: {
            rating: 'Leggendaria',
            description: 'Tapas a La Latina, locali indie a Malasaña, cocktail bar a Chueca e Huertas, grandi club come Kapital (7 piani).'
        },
        highlights: [
            { name: 'Puerta del Sol & Plaza Mayor', description: 'Il cuore storico a 2 minuti a piedi dagli alloggi selezionati' },
            { name: 'Gran Vía & Malasaña', description: 'Shopping, rooftop panoramici e quartieri più giovani della capitale' },
            { name: 'Parco del Retiro & Prado', description: 'Perfetto in primavera tra barche sul lago e Palazzo di Cristallo' },
            { name: 'Mercado de San Miguel & La Latina', description: 'Tapas, jamón ibérico, vermut e atmosfera madrilena autentica' }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Madrid%2C+Spagna&checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Madrid--Spagna/homes?checkin=2027-03-26&checkout=2027-03-29&adults=8',
        flights: [
            {
                id: 'mad-ib-direct',
                airline: 'Iberia Express',
                flightCode: 'I2 Diretto',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureDate: 'Ven 26 Marzo',
                departureTime: '06:15 – 09:00',
                returnDate: 'Lun 29 Marzo',
                returnTime: '19:40 – 22:20',
                priceBackpack: 198,
                priceTrolley: 232,
                baggageNoteBackpack: 'Borsa personale sotto il sedile (40×30×15 cm)',
                baggageNoteTrolley: 'Zainetto + Trolley cabina 10 kg (56×40×25 cm) con imbarco prioritario',
                recommended: true,
                tag: 'Orari Top (4 giorni pieni)',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/mad/270326/270329/?adultsv2=8'
            },
            {
                id: 'mad-fr-live',
                airline: 'Ryanair',
                flightCode: 'FR1307 / FR1306',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureDate: 'Ven 26 Marzo',
                departureTime: '20:25 – 23:10',
                returnDate: 'Lun 29 Marzo',
                returnTime: '12:50 – 15:25',
                priceBackpack: 234,
                priceTrolley: 278,
                baggageNoteBackpack: 'Zainetto sotto il sedile (40×20×25 cm) incluso',
                baggageNoteTrolley: 'Priority & 2 Bagagli a mano (Zainetto + Trolley 10 kg 55×40×20 cm)',
                recommended: false,
                tag: 'Comodo per chi lavora venerdì',
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=8&dateOut=2027-03-26&dateIn=2027-03-29&originIata=NAP&destinationIata=MAD'
            },
            {
                id: 'mad-mix',
                airline: 'Iberia Express + Ryanair',
                flightCode: 'Mix A/R Diretti',
                direct: true,
                stopsLabel: 'Diretto (2h 40m)',
                departureDate: 'Ven 26 Marzo',
                departureTime: '15:10 – 17:55',
                returnDate: 'Lun 29 Marzo',
                returnTime: '12:50 – 15:25',
                priceBackpack: 215,
                priceTrolley: 254,
                baggageNoteBackpack: 'Solo zainetto sotto il sedile su entrambe le tratte',
                baggageNoteTrolley: 'Zainetto + Trolley 10 kg in cappelliera A/R',
                recommended: false,
                tag: 'Partenza pomeridiana',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/mad/270326/270329/?adultsv2=8'
            }
        ],
        accommodations: [
            {
                id: 'mad-duplex-sol',
                name: 'D4 Dúplex Solmayor Centro de Madrid',
                type: 'Intero Appartamento',
                category: 'house',
                zone: 'Centro Storico • Plaza Mayor / Puerta del Sol',
                distanceFromCenter: '30 m da Plaza Mayor • 3 min a piedi da Sol',
                roomsConfig: '100 m² • 3 camere da letto + salone • 2 bagni • Cucina completa (8 ospiti)',
                priceTotal: 960,
                pricePerPerson: 120,
                rating: '9.1/10',
                recommended: true,
                highlights: ['Posizione imbattibile a 30m da Plaza Mayor', 'Tutto il gruppo di 8 nello stesso duplex', '2 bagni + lavastoviglie + A/C'],
                platform: 'Airbnb',
                image: 'https://cdn.cozycozy-img.com/images/f706eb88/16/1c/161cba587687b64a1ddc2e0aba265a873626801569a2a4b366a5a295f1721f76.jpg?width=720&quality=90',
                link: 'https://www.airbnb.it/rooms/1485044514848599979?check_in=2027-03-26&check_out=2027-03-29&adults=8'
            },
            {
                id: 'mad-bb-fuencarral',
                name: 'B&B Hotel Madrid Centro Fuencarral 52',
                type: 'Hotel 3★ Centralissimo',
                category: 'hotel',
                zone: 'Gran Vía / Chueca • Calle Fuencarral 52',
                distanceFromCenter: '250 m da Gran Vía • 8 min a piedi da Puerta del Sol',
                roomsConfig: '4 camere matrimoniali/doppie climatizzate • 4 bagni privati (8 ospiti)',
                priceTotal: 984,
                pricePerPerson: 123,
                rating: '8.8/10',
                recommended: false,
                highlights: ['4 bagni privati (uno ogni 2 persone)', 'Reception 24h per deposito bagagli', 'Sulla via pedonale dello shopping Fuencarral'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/45/63/45639ffb529f204b6db2dc27966e9bbedbf9bfe1fb921567e1b3e497607bc5a7.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/sidorme-fuencarral.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4'
            },
            {
                id: 'mad-p2l-granvia',
                name: 'P2Lhomes Attico Gran Vía Terrace & Jacuzzi',
                type: 'Aparthotel Attico',
                category: 'house',
                zone: 'Gran Vía / Plaza de España',
                distanceFromCenter: '0 m • Affaccio diretto sulla Gran Vía',
                roomsConfig: '3 camere da letto • 2 bagni • Terrazza privata con Jacuzzi (8 ospiti)',
                priceTotal: 1176,
                pricePerPerson: 147,
                rating: '9.4/10',
                recommended: false,
                highlights: ['Terrazza panoramica sulla Gran Vía con idromassaggio', 'Pulizia giornaliera aparthotel inclusa', 'Effetto wow restando sotto budget'],
                platform: 'Airbnb',
                image: 'https://cdn.cozycozy-img.com/images/f706eb88/1b/23/1b23f113a570136763ede9e188c2f7a6bdaca0a536c5202482afdfa5986d7130.jpg?width=720&quality=90',
                link: 'https://www.airbnb.it/rooms/1387017790550472380?check_in=2027-03-26&check_out=2027-03-29&adults=8'
            }
        ]
    },
    {
        id: 'lisbona',
        name: 'Lisbona',
        country: 'Portogallo',
        flag: '🇵🇹',
        airportCode: 'LIS',
        rank: 2,
        badge: '🥈 #2 Prezzo Più Basso & Fascino Unico',
        valueScore: 9.4,
        proximityScore: '9.8/10 • A 200m da Piazza Rossio / Chiado',
        weatherMarch: '19°C / 11°C • Mite e luminosa sull’oceano',
        heroImage: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1200&q=80'
        ],
        description:
            'Lisbona offre gli alloggi centrali col miglior prezzo in assoluto su Cozycozy tra Baixa, Rossio e Chiado, cibo eccellente a prezzi bassi, miradouros panoramici e la movida leggendaria del Bairro Alto e Pink Street.',
        whyChoose:
            'È la meta dove dormire in pieno centro storico costa meno (da 84€ a testa per 3 notti in 100 m² a Rossio-Chiado!) e con TAP Air Portugal hai volo diretto di linea.',
        airportTransfer:
            'Aeroporto vicinissimo al centro (7 km): 2 Bolt/Uber portano 8 persone in Baixa in 18 minuti con ~12€ a auto (~3€ a persona!), oppure Metro Rossa + Verde.',
        nightlife: {
            rating: 'Molto vivace',
            description: 'Bairro Alto pieno di locali con musica e drink all’aperto, Pink Street a Cais do Sodré e club sul fiume Tago.'
        },
        highlights: [
            { name: 'Baixa, Rossio & Praça do Comércio', description: 'Il cuore monumentale sul fiume Tago, piatto e comodissimo a piedi' },
            { name: 'Alfama & Tram 28', description: 'Vicoli storici, Fado, Castello di São Jorge e terrazze panoramiche' },
            { name: 'Chiado & Bairro Alto', description: 'Caffè storici di giorno, epicentro della vita notturna la sera' },
            { name: 'Belém & Pastéis', description: 'Torre di Belém, Monastero dos Jerónimos e i celebri pastéis caldi' }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Lisbona%2C+Portogallo&checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Lisbona--Portogallo/homes?checkin=2027-03-26&checkout=2027-03-29&adults=8',
        flights: [
            {
                id: 'lis-tap-direct',
                airline: 'TAP Air Portugal',
                flightCode: 'TP885 / TP884',
                direct: true,
                stopsLabel: 'Diretto (3h 25m • fuso -1h)',
                departureDate: 'Ven 26 Marzo',
                departureTime: '19:15 – 21:40',
                returnDate: 'Lun 29 Marzo',
                returnTime: '14:20 – 18:45',
                priceBackpack: 219,
                priceTrolley: 249,
                baggageNoteBackpack: 'Accessorio personale sotto il sedile (40×30×15 cm)',
                baggageNoteTrolley: 'Zainetto + Trolley cabina 10 kg (55×40×20 cm) incluso in tariffa TAP',
                recommended: true,
                tag: 'Volo Diretto Consigliato',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/lis/270326/270329/?adultsv2=8'
            },
            {
                id: 'lis-vy-1stop',
                airline: 'Vueling (via BCN)',
                flightCode: 'VY Connessione Rapida',
                direct: false,
                stopsLabel: '1 scalo rapido Barcellona',
                departureDate: 'Ven 26 Marzo',
                departureTime: '09:15 – 14:25',
                returnDate: 'Lun 29 Marzo',
                returnTime: '16:10 – 22:35',
                priceBackpack: 195,
                priceTrolley: 239,
                baggageNoteBackpack: 'Borsa piccola sotto il sedile (40×20×30 cm)',
                baggageNoteTrolley: 'Zainetto + Trolley 10 kg in cappelliera (55×40×20 cm)',
                recommended: false,
                tag: 'Più economico + arrivo pranzo',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/lis/270326/270329/?adultsv2=8'
            },
            {
                id: 'lis-ib-1stop',
                airline: 'Iberia (via MAD)',
                flightCode: 'IB Connessione T4',
                direct: false,
                stopsLabel: '1 scalo rapido Madrid',
                departureDate: 'Ven 26 Marzo',
                departureTime: '06:15 – 11:20',
                returnDate: 'Lun 29 Marzo',
                returnTime: '15:30 – 22:20',
                priceBackpack: 228,
                priceTrolley: 262,
                baggageNoteBackpack: 'Accessorio personale incluso',
                baggageNoteTrolley: 'Zainetto + Trolley 10 kg incluso',
                recommended: false,
                tag: 'Arrivo venerdì mattina',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/lis/270326/270329/?adultsv2=8'
            }
        ],
        accommodations: [
            {
                id: 'lis-rossio-apt',
                name: 'Rossio - Chiado | Lisbon Cheese & Wine Apartments',
                type: 'Intero Appartamento',
                category: 'house',
                zone: 'Rossio / Chiado • Calçada do Duque 3',
                distanceFromCenter: '200 m da Piazza Rossio • 300 m dal Chiado',
                roomsConfig: '100 m² • Camere multiple + living spazioso • Cucina attrezzata (8 ospiti)',
                priceTotal: 672,
                pricePerPerson: 84,
                rating: '9.0/10',
                recommended: true,
                highlights: ['Solo 84€ a testa per 3 notti in pieno centro', 'Tra Rossio, Chiado e Bairro Alto a piedi', '100 m² perfetti per gruppo di 8'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/34/bc/34bc0e6cefd4f1450b2bf9f8bd01a95b53043ae9872eca62bcd3db8f3d01f347.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/pt/best-location-view-and-decor-rossio-historic-city-centre.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=1'
            },
            {
                id: 'lis-gat-rossio',
                name: 'Hotel Gat Rossio',
                type: 'Hotel 3★ Design',
                category: 'hotel',
                zone: 'Baixa / Rossio • Rua Jardim Do Regedor 27-35',
                distanceFromCenter: '50 m da Piazza/Stazione Rossio',
                roomsConfig: '4 camere matrimoniali moderne • 4 bagni privati • Terrazza (8 ospiti)',
                priceTotal: 816,
                pricePerPerson: 102,
                rating: '8.7/10',
                recommended: false,
                highlights: ['Posizione centralissima dietro Piazza Rossio', '4 camere con bagno privato e aria condizionata', 'Ottimo rapporto qualità/prezzo'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/cc/d4/ccd48af09d1738dcf64a71a3faf7dba23d2f6ec214bb1bd6a5dd4fd99f1ab3d1.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/pt/gat-rossio.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4'
            },
            {
                id: 'lis-lx-arch',
                name: 'LX Arch Hotel Baixa',
                type: 'Hotel 3★ Boutique',
                category: 'hotel',
                zone: 'Baixa Pedonale • Rua Augusta 100',
                distanceFromCenter: '0 m • Su Rua Augusta (300 m da Praça do Comércio)',
                roomsConfig: '4 camere matrimoniali/doppie climatizzate • 4 bagni privati (8 ospiti)',
                priceTotal: 1008,
                pricePerPerson: 126,
                rating: '8.9/10',
                recommended: false,
                highlights: ['Direttamente sulla via pedonale più famosa di Lisbona', 'Reception e concierge 24h', 'A 3 minuti dal fiume e dall’Elevador de Santa Justa'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/c4/c8/c4c86b1dea7b8c903df296fe75ae2c0ed632e6a7ac279c1e3067b35b0203b074.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/pt/lx-arch.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4'
            }
        ]
    },
    {
        id: 'valencia',
        name: 'Valencia',
        country: 'Spagna',
        flag: '🇪🇸',
        airportCode: 'VLC',
        rank: 3,
        badge: '🥉 #3 Orari Voli Diretti Perfetti & Mare',
        valueScore: 9.2,
        proximityScore: '9.7/10 • Ciutat Vella / Plaza del Ayuntamiento',
        weatherMarch: '20°C / 10°C • Clima mediterraneo top',
        heroImage: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1558642084-fd07fae5282e?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1562883676-8c7feb83f09b?auto=format&fit=crop&w=1200&q=80'
        ],
        description:
            'Valencia ha gli orari dei voli diretti Ryanair più comodi in assoluto per il weekend (partenza venerdì mattina alle 11:05, rientro lunedì pomeriggio alle 15:55!) e appartamenti enormi in Ciutat Vella a prezzi bassissimi.',
        whyChoose:
            'Zero levatacce all’alba, 4 giornate sfruttate benissimo, clima sui 20°C a fine marzo per pranzare con la paella in spiaggia alla Malvarrosa e sera tra El Carmen e Ruzafa.',
        airportTransfer:
            'Metro Linee 3 o 5 diretta dall’aeroporto a Xàtiva / Colón in 20 minuti (~4,80€), oppure 2 taxi (~22€ a taxi = ~5,50€ a persona).',
        nightlife: {
            rating: 'Molto buona',
            description: 'Cocktail bar e piazzette storiche a El Carmen, locali trendy a Ruzafa e club spettacolari come Umbracle / Mya alla Città delle Arti.'
        },
        highlights: [
            { name: 'Ciutat Vella & El Carmen', description: 'Cattedrale, Lonja de la Seda, Mercato Centrale e vicoli pieni di locali' },
            { name: 'Ciudad de las Artes y las Ciencias', description: 'Il complesso futuristico di Calatrava raggiungibile in bici nei Giardini del Turia' },
            { name: 'Ruzafa', description: 'Il quartiere giovane e bohémien perfetto per cene di gruppo e tapas' },
            { name: 'Playa de la Malvarrosa', description: 'Ampia spiaggia cittadina ideale per paella vista mare a fine marzo' }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Valencia%2C+Spagna&checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Valencia--Spagna/homes?checkin=2027-03-26&checkout=2027-03-29&adults=8',
        flights: [
            {
                id: 'vlc-fr-live',
                airline: 'Ryanair',
                flightCode: 'FR6891 / FR6837',
                direct: true,
                stopsLabel: 'Diretto (2h 15m)',
                departureDate: 'Ven 26 Marzo',
                departureTime: '11:05 – 13:20',
                returnDate: 'Lun 29 Marzo',
                returnTime: '15:55 – 18:05',
                priceBackpack: 286,
                priceTrolley: 330,
                baggageNoteBackpack: 'Zainetto sotto il sedile (40×20×25 cm) incluso',
                baggageNoteTrolley: 'Priority & 2 Bagagli a mano (Zainetto + Trolley 10 kg 55×40×20 cm)',
                recommended: true,
                tag: 'Volo Diretto • Orari Perfetti',
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=8&dateOut=2027-03-26&dateIn=2027-03-29&originIata=NAP&destinationIata=VLC'
            },
            {
                id: 'vlc-vy-1stop',
                airline: 'Vueling (via BCN)',
                flightCode: 'VY Connessione BCN',
                direct: false,
                stopsLabel: '1 scalo breve Barcellona',
                departureDate: 'Ven 26 Marzo',
                departureTime: '07:05 – 12:15',
                returnDate: 'Lun 29 Marzo',
                returnTime: '17:20 – 22:10',
                priceBackpack: 224,
                priceTrolley: 268,
                baggageNoteBackpack: 'Borsa piccola sotto il sedile inclusa',
                baggageNoteTrolley: 'Zainetto + Trolley 10 kg in cappelliera',
                recommended: false,
                tag: 'Opzione Risparmio (-62€)',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/vlc/270326/270329/?adultsv2=8'
            }
        ],
        accommodations: [
            {
                id: 'vlc-penthouse-center',
                name: 'Penthouse With Terrace In The Heart Of Valencia',
                type: 'Intero Attico con Terrazza',
                category: 'house',
                zone: 'Ciutat Vella / El Carmen • Carrer del Palleter 51',
                distanceFromCenter: '350 m da San Nicolás • 6 min dal Mercato Centrale',
                roomsConfig: '3 camere da letto • Bagno • Terrazza privata vista città • Cucina (8+ ospiti)',
                priceTotal: 672,
                pricePerPerson: 84,
                rating: '8.9/10',
                recommended: true,
                highlights: ['Attico ristrutturato con grande terrazza privata', 'Nel centro storico a due passi da El Carmen', 'Prezzo imbattibile: 84€ a persona per 3 notti'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/70/5a/705a3bed413716a1262e6cdce1d81eac01d2025026f54b2d467f3d5c240220ae.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/penthouse-with-terrace-in-the-heart-of-valencia.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=1'
            },
            {
                id: 'vlc-casual-cine',
                name: 'Casual del Cine Valencia',
                type: 'Hotel 3★ Tematico',
                category: 'hotel',
                zone: 'Plaza del Ayuntamiento • Convento San Francisco 7',
                distanceFromCenter: '150 m da Plaza del Ayuntamiento (Pieno Centro)',
                roomsConfig: '4 camere matrimoniali/doppie (o 2 quadruple) • Bagni privati (8 ospiti)',
                priceTotal: 960,
                pricePerPerson: 120,
                rating: '8.7/10',
                recommended: false,
                highlights: ['A 150 metri dalla piazza principale di Valencia', 'Reception 24 ore su 24 e camere a tema cinema', 'Comodissimo alla metro diretta dall’aeroporto'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/97/05/97056f6bc43b5396fdcb2f9dcfbc6a7189b43ec8b8f7d44859a7988e8ca6feca.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/casual-valencia.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4'
            },
            {
                id: 'vlc-cityhall-200',
                name: 'City Hall Correos • 200 m² Group Apartment',
                type: 'Intero Appartamento XL',
                category: 'house',
                zone: 'Plaza del Ayuntamiento • Calle Correos 10',
                distanceFromCenter: '150 m da Plaza del Ayuntamiento',
                roomsConfig: '200 m² • 4 camere da letto • 2 bagni • Terrazza & Jacuzzi (8+ ospiti)',
                priceTotal: 1080,
                pricePerPerson: 135,
                rating: '9.2/10',
                recommended: false,
                highlights: ['200 m² enormi con 4 camere separate in pieno centro', '2 bagni + terrazza privata + idromassaggio', 'Perfetto per 8 persone che vogliono massimo spazio'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/8c/6c/8c6ca3e66902fba5a2c5a5cd155f8bfc97bcf4e413a09d8dcb1359eb8e0e1e72.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/gran-piso-pza-ayuntamiento.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=1'
            }
        ]
    },
    {
        id: 'amsterdam',
        name: 'Amsterdam',
        country: 'Paesi Bassi',
        flag: '🇳🇱',
        airportCode: 'AMS',
        rank: 4,
        badge: '🌷 #4 Top Nord Europa (Sotto i 500€!)',
        valueScore: 8.8,
        proximityScore: '9.0/10 • Leidseplein / Oud-West Canali',
        weatherMarch: '12°C / 4°C • Inizio stagione tulipani',
        heroImage: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1576924542622-772281b13aa8?auto=format&fit=crop&w=1200&q=80'
        ],
        description:
            'Normalmente Amsterdam supera facilmente i 500€, ma sfruttando i voli diretti easyJet/Transavia/KLM da Napoli e scegliendo su Cozycozy boutique hotel vicino a Leidseplein o un quadrilocale a Noord (10 min di traghetto gratis dalla Centrale), si resta tra 352€ e 420€ a testa senza ostelli!',
        whyChoose:
            'Tre compagnie volano dirette da Napoli a Schiphol (easyJet, Transavia e KLM con trolley incluso!), inizio fioritura dei tulipani a fine marzo e atmosfera unica sui canali.',
        airportTransfer:
            'Treno diretto NS da Schiphol ad Amsterdam Centraal ogni 10 minuti (17 min di viaggio, ~5,90€ a testa) o bus 397 diretto a Leidseplein.',
        nightlife: {
            rating: 'Eccellente',
            description: 'Club e live music attorno a Leidseplein e Rembrandtplein, brown café nel Jordaan e birrifici artigianali.'
        },
        highlights: [
            { name: 'Cerchia dei Canali & Jordaan', description: 'Canali UNESCO, le 9 Strade (De Negen Straatjes) e Casa di Anna Frank' },
            { name: 'Museumplein & Vondelpark', description: 'Museo Van Gogh, Rijksmuseum e il grande parco cittadino a due passi' },
            { name: 'Leidseplein & De Pijp', description: 'Quartieri più vivaci tra mercati (Albert Cuyp), locali e vita notturna' },
            { name: 'Piazza Dam & NDSM', description: 'Dal centro storico allo street-art district collegato col traghetto gratuito' }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Amsterdam%2C+Paesi+Bassi&checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Amsterdam--Paesi-Bassi/homes?checkin=2027-03-26&checkout=2027-03-29&adults=8',
        flights: [
            {
                id: 'ams-eju-direct',
                airline: 'easyJet',
                flightCode: 'EJU4231 / EJU4232',
                direct: true,
                stopsLabel: 'Diretto (2h 40m)',
                departureDate: 'Ven 26 Marzo',
                departureTime: '07:15 – 09:55',
                returnDate: 'Lun 29 Marzo',
                returnTime: '18:20 – 20:55',
                priceBackpack: 208,
                priceTrolley: 258,
                baggageNoteBackpack: 'Zaino capiente sotto il sedile (45×36×20 cm, fino a 15 kg!)',
                baggageNoteTrolley: 'Zaino + Trolley grande cappelliera (56×45×25 cm) + Speedy Boarding',
                recommended: true,
                tag: 'Orari Top (4 giorni pieni)',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/ams/270326/270329/?adultsv2=8'
            },
            {
                id: 'ams-klm-direct',
                airline: 'KLM Royal Dutch Airlines',
                flightCode: 'KL1678 / KL1677',
                direct: true,
                stopsLabel: 'Diretto (2h 40m)',
                departureDate: 'Ven 26 Marzo',
                departureTime: '11:50 – 14:35',
                returnDate: 'Lun 29 Marzo',
                returnTime: '08:40 – 11:15',
                priceBackpack: 255,
                priceTrolley: 255,
                baggageNoteBackpack: 'Zainetto + Trolley 10 kg già inclusi nella tariffa KLM!',
                baggageNoteTrolley: 'Zainetto + Trolley 10 kg (55×35×25 cm) GIÀ INCLUSO senza sovrapprezzo!',
                recommended: false,
                tag: 'Trolley 10 kg già incluso',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/ams/270326/270329/?adultsv2=8'
            },
            {
                id: 'ams-hv-direct',
                airline: 'Transavia',
                flightCode: 'HV6416 / HV6415',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureDate: 'Ven 26 Marzo',
                departureTime: '09:25 – 12:10',
                returnDate: 'Lun 29 Marzo',
                returnTime: '15:40 – 18:20',
                priceBackpack: 218,
                priceTrolley: 264,
                baggageNoteBackpack: 'Borsa sotto il sedile (40×30×20 cm)',
                baggageNoteTrolley: 'Zainetto + Trolley cabina 10 kg (55×40×25 cm) con priorità',
                recommended: false,
                tag: 'Orari comodi mattina/pomeriggio',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/ams/270326/270329/?adultsv2=8'
            }
        ],
        accommodations: [
            {
                id: 'ams-not-hotel',
                name: 'Hotel Not Hotel Amsterdam',
                type: 'Boutique Design Hotel',
                category: 'hotel',
                zone: 'Oud-West / Canali • Witte de Withstraat 38',
                distanceFromCenter: '10 min di tram da Piazza Dam • Vicino a Jordaan e Leidseplein',
                roomsConfig: '4 camere doppie/matrimoniali di design con bagno privato (NO ostello • 8 ospiti)',
                priceTotal: 1152,
                pricePerPerson: 144,
                rating: '8.5/10',
                recommended: true,
                highlights: ['Hotel di design famosissimo con lounge bar e ristorante', 'Quartiere giovane attaccato ai canali e Vondelpark', 'Permette di stare ad Amsterdam sotto i 400€ a testa!'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/66/74/66740c3915a9be43fe8564418f410449e113e6354fc4aa2ce7d91e95977766ee.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/nl/not.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4'
            },
            {
                id: 'ams-leidsesquare',
                name: "Hotel d'Amsterdam Leidsesquare",
                type: 'Hotel 3★ Centrale',
                category: 'hotel',
                zone: 'Centro / Leidseplein • Tweede Helmersstraat 4',
                distanceFromCenter: '350 m da Leidseplein e Vondelpark • 8 min da Museumplein',
                roomsConfig: '4 camere matrimoniali con bagno privato (8 ospiti)',
                priceTotal: 1320,
                pricePerPerson: 165,
                rating: '8.4/10',
                recommended: false,
                highlights: ['Posizione super centrale a 350m dalla movida di Leidseplein', 'Si gira tutto il centro e i musei a piedi', 'Camere private confortevoli'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/c2/e6/c2e68b55f683389ca5a2133dfcef0114817a624121429d1d6b6f40bcbda11d26.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/nl/damsterdam.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4'
            },
            {
                id: 'ams-4br-apt',
                name: 'Amsterdam Farm Lodge • Appartamento 3 Camere (8 ospiti)',
                type: 'Intero Appartamento',
                category: 'house',
                zone: 'Amsterdam Noord / NDSM • Meteorenweg 280',
                distanceFromCenter: 'Collegato via NDSM / traghetto gratuito per Amsterdam Centraal',
                roomsConfig: '75 m² • 3 camere da letto + divano letto • Cucina attrezzata • Terrazza & Giardino (8 ospiti)',
                priceTotal: 1120,
                pricePerPerson: 140,
                rating: '8.7/10',
                recommended: false,
                highlights: ['Intero appartamento da 8 posti letto prenotabile su Booking.com', 'Piano terra con ingresso privato, giardino e BBQ', 'Traghetto gratuito da NDSM alla Stazione Centrale'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/d0/54/d0541ad25804ef56d9c34693d7d175cfb3ee14d12f86d3271d83102e3a8169fe.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/nl/amsterdam-farm-lodge.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=1'
            }
        ]
    },
    {
        id: 'siviglia',
        name: 'Siviglia',
        country: 'Spagna',
        flag: '🇪🇸',
        airportCode: 'SVQ',
        rank: 5,
        badge: '⚠️ #5 Semana Santa • Al Limite dei 500€',
        valueScore: 8.1,
        proximityScore: '9.5/10 • Casco Antiguo / Santa Cruz',
        weatherMarch: '23°C / 11°C • Caldo primaverile andaluso',
        heroImage: 'https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1509840841025-9088ba78a826?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1574015974293-817f0ebebb74?auto=format&fit=crop&w=1200&q=80'
        ],
        description:
            'Siviglia a fine marzo ha 23°C ed è meravigliosa, MA il 26–29 marzo 2027 cade nel pieno della famosa Semana Santa di Siviglia (altissima stagione mondiale per la città). Il volo diretto Ryanair costa già 365€ solo zainetto: si rientra nei 500€ scegliendo volo con 1 scalo (388€–432€ tot) oppure volo diretto + solo zainetto (485€ tot).',
        whyChoose:
            'Vivere Siviglia durante la Semana Santa con 23°C, flamenco a Triana e Plaza de España è un’esperienza irripetibile — ma va prenotata subito perché i prezzi salgono rapidamente.',
        airportTransfer:
            'Bus speciale EA diretto in centro/Plaza de Armas in 30 min (5€ a testa) o 2 taxi a tariffa fissa (~28–31€ a taxi = ~7,50€ a persona).',
        nightlife: {
            rating: 'Molto vivace',
            description: 'Tapas e locali bohémien ad Alameda de Hércules, bar sul fiume a Calle Betis (Triana) e atmosfera in strada tutta la notte.'
        },
        highlights: [
            { name: 'Real Alcázar & Cattedrale / Giralda', description: 'Capolavori mudéjar e gotici nel cuore del Barrio Santa Cruz' },
            { name: 'Plaza de España & Parque María Luisa', description: 'Una delle piazze più scenografiche d’Europa' },
            { name: 'Las Setas & Alameda de Hércules', description: 'Vista panoramica al tramonto e epicentro giovane per tapas e drink' },
            { name: 'Triana & Guadalquivir', description: 'Il quartiere storico del flamenco e delle ceramiche oltre il ponte' }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Siviglia%2C+Spagna&checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Siviglia--Spagna/homes?checkin=2027-03-26&checkout=2027-03-29&adults=8',
        flights: [
            {
                id: 'svq-vy-1stop',
                airline: 'Vueling (via BCN)',
                flightCode: 'VY Connessione BCN',
                direct: false,
                stopsLabel: '1 scalo Barcellona',
                departureDate: 'Ven 26 Marzo',
                departureTime: '07:05 – 13:10',
                returnDate: 'Lun 29 Marzo',
                returnTime: '16:30 – 22:10',
                priceBackpack: 268,
                priceTrolley: 312,
                baggageNoteBackpack: 'Borsa piccola sotto il sedile inclusa',
                baggageNoteTrolley: 'Zainetto + Trolley 10 kg in cappelliera',
                recommended: true,
                tag: 'Consigliato per stare sotto i 500€',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/svq/270326/270329/?adultsv2=8'
            },
            {
                id: 'svq-fr-live',
                airline: 'Ryanair',
                flightCode: 'FR1339 / FR1340',
                direct: true,
                stopsLabel: 'Diretto (2h 50m)',
                departureDate: 'Ven 26 Marzo',
                departureTime: '12:45 – 15:40',
                returnDate: 'Lun 29 Marzo',
                returnTime: '09:40 – 12:25',
                priceBackpack: 365,
                priceTrolley: 409,
                baggageNoteBackpack: 'Zainetto sotto il sedile (40×20×25 cm) incluso',
                baggageNoteTrolley: 'Priority & 2 Bagagli a mano (Zainetto + Trolley 10 kg) — sfora i 500€ totali!',
                recommended: false,
                tag: 'Volo Diretto (Picco Semana Santa)',
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=8&dateOut=2027-03-26&dateIn=2027-03-29&originIata=NAP&destinationIata=SVQ'
            }
        ],
        accommodations: [
            {
                id: 'svq-veo-torneo',
                name: 'Veoapartment Torneo 130 m² Centro',
                type: 'Intero Appartamento XL',
                category: 'house',
                zone: 'Casco Antiguo / Alameda • Avenida Torneo 40',
                distanceFromCenter: '10 min a piedi da Alameda de Hércules e Plaza de Armas',
                roomsConfig: '130 m² • 3 camere ampie + salone • 2 bagni • Cucina attrezzata (8–11 ospiti)',
                priceTotal: 960,
                pricePerPerson: 120,
                rating: '8.9/10',
                recommended: true,
                highlights: ['130 m² spaziosi fuori dal blocco stradale delle processioni ma a piedi da tutto', '2 bagni e aria condizionata', 'Miglior prezzo per Semana Santa (120€ a testa)'],
                platform: 'Veoapartment (Sito Ufficiale)',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/9c/66/9c66ed240ef3b0c658b6276004422a61b11a49ef623a98f4ecc138b5abba9836.jpg?width=720&quality=90',
                link: 'https://www.veoapartment.com/apartment-seville-0021-torneo.html'
            },
            {
                id: 'svq-abades-santacruz',
                name: 'Abades Cathedral Oasis',
                type: 'Intero Appartamento',
                category: 'house',
                zone: 'Barrio de Santa Cruz • Calle Abades 49',
                distanceFromCenter: '350 m dalla Cattedrale e dalla Giralda (Cuore Storico)',
                roomsConfig: '100 m² • Camere multiple + patio • Cucina attrezzata (8 ospiti)',
                priceTotal: 1104,
                pricePerPerson: 138,
                rating: '9.1/10',
                recommended: false,
                highlights: ['Nel quartiere più bello di Siviglia a 350m dalla Cattedrale', '100 m² in tipico stile sivigliano', 'Zero mezzi necessari: tutto sotto casa'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/05/49/054932cf097b38ac09293f1fe085479b5d87a798e82a2668dfcaf9ad88b3451a.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/abades-cathedral-oasis.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=1'
            },
            {
                id: 'svq-hotel-palace',
                name: 'Hotel Palace Sevilla (Las Setas)',
                type: 'Hotel 3★ con Terrazza',
                category: 'hotel',
                zone: 'Plaza de la Encarnación 17 (accanto a Las Setas)',
                distanceFromCenter: '0 m • Pieno Centro Storico (8 min dalla Cattedrale)',
                roomsConfig: '4 camere matrimoniali climatizzate • Rooftop bar vista Cattedrale (8 ospiti)',
                priceTotal: 1248,
                pricePerPerson: 156,
                rating: '8.6/10',
                recommended: false,
                highlights: ['Terrazza panoramica sul tetto con vista sul centro storico', 'Posizione centrale imbattibile su Plaza de la Encarnación', '4 camere private con reception 24h'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/6b/0a/6b0add2d3be10ccdaa08869d23ac07debcd69292aecf9309fbe02e899d1d1095.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/sevilla-palace.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=8&no_rooms=4'
            }
        ]
    }
];

export const travelData = {
    meta: tripMeta,
    destinations
};

export default travelData;
