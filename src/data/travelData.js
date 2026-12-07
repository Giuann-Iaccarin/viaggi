export const tripMeta = {
    title: 'Preventivi Weekend Lungo • Marzo 2027',
    subtitle: 'Partenza da Napoli (NAP) • Gruppo di 6 Persone • Volo + Casa/Hotel (No Ostelli)',
    period: 'Ven 26 – Lun 29 Marzo 2027',
    nights: 3,
    guests: 6,
    targetBudgetPerPerson: 400,
    budgetPerPerson: 500,
    departureAirport: 'Napoli Capodichino (NAP)',
    easterNote:
        'Attenzione: il weekend 26–29 marzo 2027 coincide con la Pasqua (Venerdì Santo 26/03 – Pasquetta 29/03). Essere in 6 sblocca appartamenti da 2–3 camere e junior suite triple in pieno centro, permettendo di restare sotto i 400€ a persona su quasi tutte le mete!',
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
        badge: '🏆 #1 Miglior Qualità / Prezzo (Entro 400€!)',
        valueScore: 9.7,
        proximityScore: '10/10 • Sol / Plaza Mayor / Gran Vía',
        weatherMarch: '17°C / 7°C • Soleggiato e primaverile',
        heroImage: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1574556462575-eb106a5865a0?auto=format&fit=crop&w=1200&q=80'
        ],
        description:
            'In 6 persone Madrid diventa imbattibile: tra La Latina, Plaza Mayor e Gran Vía si trovano sia aparthotel moderni che duplex per 6 ospiti tra 96€ e 125€ a testa per 3 notti. Sommando il volo diretto da Napoli restate ampiamente sotto i 400€ anche col trolley!',
        whyChoose:
            'Totale da 294€ (zainetto) o 328€ (con trolley!) in pieno centro storico, doppio collegamento diretto da Napoli (Iberia Express e Ryanair) e movida spettacolare.',
        airportTransfer:
            'Metro Linea 8 o Cercanías C1/C10 in 25 min (~3–5€ a testa), oppure 2 Taxi/Uber a tariffa fissa centro (33€ × 2 = 11€ a persona, 3 per auto).',
        nightlife: {
            rating: 'Leggendaria',
            description: 'Tapas a La Latina, locali indie a Malasaña, cocktail bar a Chueca e Huertas, grandi club come Kapital (7 piani).'
        },
        highlights: [
            { name: 'Puerta del Sol & Plaza Mayor', description: 'Il cuore storico a pochi minuti a piedi dagli alloggi selezionati' },
            { name: 'Gran Vía & Malasaña', description: 'Shopping, rooftop panoramici e quartieri più giovani della capitale' },
            { name: 'Parco del Retiro & Prado', description: 'Perfetto in primavera tra barche sul lago e Palazzo di Cristallo' },
            { name: 'Mercado de San Miguel & La Latina', description: 'Tapas, jamón ibérico, vermut e atmosfera madrilena autentica' }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Madrid%2C+Spagna&checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=3',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Madrid--Spagna/homes?checkin=2027-03-26&checkout=2027-03-29&adults=6',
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
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/mad/270326/270329/?adultsv2=6'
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
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=6&dateOut=2027-03-26&dateIn=2027-03-29&originIata=NAP&destinationIata=MAD'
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
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/mad/270326/270329/?adultsv2=6'
            }
        ],
        accommodations: [
            {
                id: 'mad-limehome',
                name: 'Limehome Madrid Calle de la Paloma',
                type: 'Aparthotel Design',
                category: 'house',
                zone: 'Centro / La Latina • Calle de la Paloma 7',
                distanceFromCenter: '450 m dal Mercado San Miguel • 8 min da Plaza Mayor',
                roomsConfig: 'Suite/Appartamenti moderni con cucina, lavatrice e self check-in (6 ospiti)',
                priceTotal: 576,
                pricePerPerson: 96,
                rating: '9.0/10',
                recommended: true,
                highlights: ['Solo 96€ a persona nel cuore de La Latina', 'Design moderno, cucina attrezzata e self check-in digitale', 'A piedi da Plaza Mayor, Sol e Palazzo Reale'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/60/b9/60b9a6bdd9312f5f34d7747a11af6e46f3d109d2fd5959342dc1ca0c01947b87.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/stay-la-latina.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=2'
            },
            {
                id: 'mad-espahotel',
                name: 'Espahotel Gran Vía 3★',
                type: 'Hotel / Aparthotel 3★',
                category: 'hotel',
                zone: 'Gran Vía 65 (accanto a Plaza de España)',
                distanceFromCenter: '0 m • Direttamente sulla Gran Vía (800 m da Puerta del Sol)',
                roomsConfig: '2 Junior Suite Triple (o 3 Doppie) con angolo cottura e bagno privato (6 ospiti)',
                priceTotal: 648,
                pricePerPerson: 108,
                rating: '8.7/10',
                recommended: false,
                highlights: ['Posizione iconica direttamente sulla Gran Vía', 'Reception 24h con deposito bagagli gratuito', 'Suite insonorizzate con angolo cottura'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/16/4f/164fa4666448efa509b49632254f65a387784b48216bc68c4b532a2b2a825fd9.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/espahotel-gran-via.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=2'
            },
            {
                id: 'mad-duplex-sol',
                name: 'D4 Dúplex Solmayor 100 m² (Capienza 6 ospiti)',
                type: 'Intero Duplex',
                category: 'house',
                zone: 'Plaza Mayor / Puerta del Sol',
                distanceFromCenter: '30 m da Plaza Mayor • 3 min a piedi da Sol',
                roomsConfig: '100 m² • 2 camere ampie + divano letto • 2 bagni • Cucina completa (6 ospiti)',
                priceTotal: 750,
                pricePerPerson: 125,
                rating: '9.2/10',
                recommended: false,
                highlights: ['Tagliato esattamente per 6 persone tutti nello stesso duplex', 'A 30 metri reali da Plaza Mayor', '2 bagni completi + ascensore + A/C'],
                platform: 'Airbnb',
                image: 'https://cdn.cozycozy-img.com/images/f706eb88/16/1c/161cba587687b64a1ddc2e0aba265a873626801569a2a4b366a5a295f1721f76.jpg?width=720&quality=90',
                link: 'https://www.airbnb.it/rooms/1485044514848599979?check_in=2027-03-26&check_out=2027-03-29&adults=6'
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
        badge: '🥈 #2 La Più Economica (Da 291€ col Diretto!)',
        valueScore: 9.6,
        proximityScore: '9.8/10 • A 150m da Piazza Rossio / Restauradores',
        weatherMarch: '19°C / 11°C • Mite e luminosa sull’oceano',
        heroImage: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1200&q=80'
        ],
        description:
            'Per un gruppo di 6 persone Lisbona è la meta più economica in assoluto: un intero trilocale a Restauradores/Rossio costa appena 72€ a testa per 3 notti! Anche scegliendo il volo diretto TAP Air Portugal + trolley si resta a 321€ a persona (ben 79€ sotto il target dei 400€!).',
        whyChoose:
            'Prezzo totale imbattibile (291€ zainetto / 321€ trolley col volo diretto TAP!), centro storico meraviglioso tra Rossio, Chiado e Alfama e costo della vita bassissimo.',
        airportTransfer:
            'Aeroporto a soli 7 km dal centro: 1 Uber XL / Bolt XL da 6 posti o 2 Bolt standard vi portano a Rossio in 18 minuti con ~3–4€ a persona!',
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
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Lisbona%2C+Portogallo&checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=3',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Lisbona--Portogallo/homes?checkin=2027-03-26&checkout=2027-03-29&adults=6',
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
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/lis/270326/270329/?adultsv2=6'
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
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/lis/270326/270329/?adultsv2=6'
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
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/lis/270326/270329/?adultsv2=6'
            }
        ],
        accommodations: [
            {
                id: 'lis-restauradores',
                name: 'Restauradores by Central Hill Apartments',
                type: 'Intero Trilocale (6 ospiti)',
                category: 'house',
                zone: 'Restauradores / Rossio • Rua das Portas de Santo Antão 35',
                distanceFromCenter: '150 m da Piazza Rossio e Teatro Dona Maria II',
                roomsConfig: '3 camere da letto • Terrazza/patio • Cucina completa con lavastoviglie (6 ospiti)',
                priceTotal: 432,
                pricePerPerson: 72,
                rating: '8.7/10',
                recommended: true,
                highlights: ['Solo 72€ a persona per 3 notti in 3 camere da letto!', 'Nel pieno cuore di Lisbona accanto a Piazza Rossio', 'Terrazza privata e cucina super attrezzata'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/97/df/97df12e4a74ed7798a3a8a41963fa672ff12d01faea33b15fcbf6dd9f47594a1.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/pt/restauradores-by-central-hill-apartments.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=1'
            },
            {
                id: 'lis-gat-rossio',
                name: 'Hotel Gat Rossio 3★',
                type: 'Hotel 3★ Design',
                category: 'hotel',
                zone: 'Baixa / Rossio • Rua Jardim Do Regedor 27-35',
                distanceFromCenter: '50 m da Piazza/Stazione Rossio',
                roomsConfig: '3 camere matrimoniali/doppie moderne • 3 bagni privati • Terrazza (6 ospiti)',
                priceTotal: 612,
                pricePerPerson: 102,
                rating: '8.7/10',
                recommended: false,
                highlights: ['Posizione centralissima dietro Piazza Rossio', '3 camere private climatizzate + reception 24h', 'Perfetto se preferite l’hotel restando sui ~320€ tot'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/cc/d4/ccd48af09d1738dcf64a71a3faf7dba23d2f6ec214bb1bd6a5dd4fd99f1ab3d1.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/pt/gat-rossio.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=3'
            },
            {
                id: 'lis-rossio-apt',
                name: 'Rossio - Chiado | Lisbon Cheese & Wine Apartments',
                type: 'Intero Appartamento 100 m²',
                category: 'house',
                zone: 'Rossio / Chiado • Calçada do Duque 3',
                distanceFromCenter: '200 m da Piazza Rossio • 300 m dal Chiado',
                roomsConfig: '100 m² • Camere spaziose + ampio living • Degustazione benvenuto (6 ospiti)',
                priceTotal: 630,
                pricePerPerson: 105,
                rating: '9.0/10',
                recommended: false,
                highlights: ['100 m² super comodi per 6 amici tra Chiado e Bairro Alto', 'Accoglienza con vino e formaggi portoghesi', 'Si esce la sera direttamente a piedi'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/34/bc/34bc0e6cefd4f1450b2bf9f8bd01a95b53043ae9872eca62bcd3db8f3d01f347.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/pt/best-location-view-and-decor-rossio-historic-city-centre.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=1'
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
        badge: '🥉 #3 Voli Diretti Top • ≤ 400€ anche col Trolley!',
        valueScore: 9.4,
        proximityScore: '9.8/10 • El Carmen / Plaza del Ayuntamiento',
        weatherMarch: '20°C / 10°C • Clima mediterraneo top',
        heroImage: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1558642084-fd07fae5282e?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1562883676-8c7feb83f09b?auto=format&fit=crop&w=1200&q=80'
        ],
        description:
            'In 6 persone anche Valencia scende entro i 400€! Con gli appartamenti storici di Ciutat Vella (da 70€ a persona per 3 notti) + il volo diretto Ryanair dagli orari perfetti (11:05 andata / 15:55 ritorno), spendete 356€ con zainetto e 400€ spaccati col trolley!',
        whyChoose:
            'Gli orari dei voli diretti più comodi di tutti (zero levatacce), 20°C a fine marzo, paella sul mare alla Malvarrosa e centro storico vivacissimo.',
        airportTransfer:
            'Metro Linee 3 o 5 diretta dall’aeroporto a Xàtiva / Colón in 20 minuti (~4,80€), oppure 2 taxi (~22€ × 2 = ~7€ a persona).',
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
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Valencia%2C+Spagna&checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=3',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Valencia--Spagna/homes?checkin=2027-03-26&checkout=2027-03-29&adults=6',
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
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=6&dateOut=2027-03-26&dateIn=2027-03-29&originIata=NAP&destinationIata=VLC'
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
                tag: 'Opzione Super Risparmio (-62€)',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/vlc/270326/270329/?adultsv2=6'
            }
        ],
        accommodations: [
            {
                id: 'vlc-burguerini',
                name: 'Old Town Flats Casa Burguerini',
                type: 'Intero Appartamento Storico',
                category: 'house',
                zone: 'Ciutat Vella / El Carmen • Calle Burguerins 5',
                distanceFromCenter: '100 m da San Nicolás • 4 min da Lonja e Mercato Centrale',
                roomsConfig: 'Appartamento ristrutturato in palazzo storico con balcone, cucina e A/C (6 ospiti)',
                priceTotal: 420,
                pricePerPerson: 70,
                rating: '8.9/10',
                recommended: true,
                highlights: ['Nel punto più bello del centro storico di Valencia', 'Solo 70€ a persona: porta il volo diretto entro i 400€!', 'Ascensore, balcone e self check-in con tastierino'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/f7/7d/f77dc0f11791a6063160dabe0fd36a87958c6e3490a79b91ed0050d29475de04.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/kirei-old-town-burguerins.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=1'
            },
            {
                id: 'vlc-penthouse-center',
                name: 'Penthouse With Terrace In The Heart Of Valencia',
                type: 'Intero Attico 3 Camere',
                category: 'house',
                zone: 'Ciutat Vella • Carrer del Palleter 51',
                distanceFromCenter: '350 m da San Nicolás • 6 min dal Mercato Centrale',
                roomsConfig: '78 m² • 3 camere da letto (2 per camera!) • Grande terrazza privata (6 ospiti)',
                priceTotal: 648,
                pricePerPerson: 108,
                rating: '8.9/10',
                recommended: false,
                highlights: ['3 camere da letto vere: una coppia di amici per stanza!', 'Ampia terrazza soleggiata privata per aperitivi', 'Entro i 400€ totali con volo zainetto (394€)'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/70/5a/705a3bed413716a1262e6cdce1d81eac01d2025026f54b2d467f3d5c240220ae.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/penthouse-with-terrace-in-the-heart-of-valencia.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=1'
            },
            {
                id: 'vlc-casual-cine',
                name: 'Casual del Cine Valencia 3★',
                type: 'Hotel Tematico Centrale',
                category: 'hotel',
                zone: 'Plaza del Ayuntamiento • Convento San Francisco 7',
                distanceFromCenter: '150 m da Plaza del Ayuntamiento (Pieno Centro)',
                roomsConfig: '3 camere matrimoniali/doppie (o 2 triple) con bagno privato (6 ospiti)',
                priceTotal: 684,
                pricePerPerson: 114,
                rating: '8.7/10',
                recommended: false,
                highlights: ['A 150 metri dalla piazza principale e dalla metro aeroporto', 'Reception 24h su 24 e camere insonorizzate a tema cinema', '400€ esatti a testa con volo diretto + zainetto!'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/97/05/97056f6bc43b5396fdcb2f9dcfbc6a7189b43ec8b8f7d44859a7988e8ca6feca.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/casual-valencia.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=3'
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
        badge: '🌷 #4 In 6 Entra Sotto i 400€!',
        valueScore: 9.0,
        proximityScore: '9.0/10 • Oud-West Canali / Leidseplein',
        weatherMarch: '12°C / 4°C • Inizio stagione tulipani',
        heroImage: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1576924542622-772281b13aa8?auto=format&fit=crop&w=1200&q=80'
        ],
        description:
            'Grande sorpresa passando da 8 a 6 persone: Amsterdam riesce a stare SOTTO i 400€ a persona! Con easyJet diretto + Hotel Not Hotel siete a 352€ (zainetto), e scegliendo KLM diretto (che include già il trolley da 10 kg gratis!) + Hotel Not Hotel siete a 399€ col trolley!',
        whyChoose:
            '3 compagnie dirette da Napoli (easyJet, Transavia e KLM con trolley incluso!), e per chi vuole spendere ancora meno c’è l’intero trilocale Amsterdam Farm Lodge (306€ zainetto / 353€ col trolley!).',
        airportTransfer:
            'Treno diretto NS da Schiphol ad Amsterdam Centraal ogni 10 minuti (17 min, ~5,90€ a testa) o bus 397 Express diretto a Leidseplein.',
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
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Amsterdam%2C+Paesi+Bassi&checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=3',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Amsterdam--Paesi-Bassi/homes?checkin=2027-03-26&checkout=2027-03-29&adults=6',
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
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/ams/270326/270329/?adultsv2=6'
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
                tag: 'Top se viaggiate col Trolley!',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/ams/270326/270329/?adultsv2=6'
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
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/ams/270326/270329/?adultsv2=6'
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
                roomsConfig: '3 camere doppie/matrimoniali di design (NO ostello • 6 ospiti)',
                priceTotal: 864,
                pricePerPerson: 144,
                rating: '8.5/10',
                recommended: true,
                highlights: ['Boutique hotel artistico con cocktail bar e ristorante', 'A due passi dai canali e Vondelpark', 'Totale 352€ (zainetto) o 399€ (con KLM + trolley)!'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/66/74/66740c3915a9be43fe8564418f410449e113e6354fc4aa2ce7d91e95977766ee.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/nl/not.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=3'
            },
            {
                id: 'ams-farm-lodge',
                name: 'Amsterdam Farm Lodge • Trilocale 75 m²',
                type: 'Intero Appartamento',
                category: 'house',
                zone: 'Amsterdam Noord / NDSM • Meteorenweg 280',
                distanceFromCenter: 'Collegato via NDSM col traghetto gratuito H24 per Centraal',
                roomsConfig: '75 m² • 3 camere da letto • Cucina attrezzata • Terrazza & Giardino (6 ospiti)',
                priceTotal: 588,
                pricePerPerson: 98,
                rating: '8.7/10',
                recommended: false,
                highlights: ['Solo 98€ a testa ad Amsterdam per un intero trilocale!', 'Porta il preventivo totale a soli 306€ (zainetto) / 353€ (trolley)', 'Piano terra con giardino privato e BBQ'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/d0/54/d0541ad25804ef56d9c34693d7d175cfb3ee14d12f86d3271d83102e3a8169fe.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/nl/amsterdam-farm-lodge.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=1'
            },
            {
                id: 'ams-leidsesquare',
                name: "Hotel d'Amsterdam Leidsesquare 3★",
                type: 'Hotel 3★ Centralissimo',
                category: 'hotel',
                zone: 'Centro / Leidseplein • Tweede Helmersstraat 4',
                distanceFromCenter: '350 m da Leidseplein e Vondelpark • 8 min da Museumplein',
                roomsConfig: '3 camere matrimoniali climatizzate con bagno privato e ascensore (6 ospiti)',
                priceTotal: 990,
                pricePerPerson: 165,
                rating: '8.4/10',
                recommended: false,
                highlights: ['Posizione centralissima a 350m da Leidseplein', '373€ totali col volo zainetto (sotto i 400€!) e 420€ col trolley', 'Si gira tutto il centro e Museumplein a piedi'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/c2/e6/c2e68b55f683389ca5a2133dfcef0114817a624121429d1d6b6f40bcbda11d26.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/nl/damsterdam.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=3'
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
        badge: '⚠️ #5 Semana Santa • 373€ (1 scalo) / 470€ (Diretto)',
        valueScore: 8.4,
        proximityScore: '9.7/10 • Casco Antiguo / Las Setas / Santa Cruz',
        weatherMarch: '23°C / 11°C • Caldo primaverile andaluso',
        heroImage: 'https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1509840841025-9088ba78a826?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1574015974293-817f0ebebb74?auto=format&fit=crop&w=1200&q=80'
        ],
        description:
            'In 6 persone si aprono gli appartamenti perfetti da 6 posti nel Casco Antiguo (come Alohamundi Quevedo e Abades Cathedral Oasis)! Essendo la celebre Semana Santa di Siviglia, con 1 scalo restate sotto i 400€ (373€ zainetto / 417€ trolley), mentre col volo diretto Ryanair siete entro il tetto dei 500€ (470€ zainetto).',
        whyChoose:
            '23°C a fine marzo, processioni storiche della Semana Santa, tapas ad Alameda e Triana — in 6 riuscite ad alloggiare nel cuore del centro storico senza sforare.',
        airportTransfer:
            'Bus speciale EA diretto in centro in 30 min (5€ a testa) o 2 taxi a tariffa fissa (~30€ × 2 = 10€ a persona).',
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
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Siviglia%2C+Spagna&checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=3',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Siviglia--Spagna/homes?checkin=2027-03-26&checkout=2027-03-29&adults=6',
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
                tag: 'Consigliato per stare sui ~373€–417€',
                bookingUrl: 'https://www.skyscanner.it/trasporti/voli/nap/svq/270326/270329/?adultsv2=6'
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
                baggageNoteBackpack: 'Zainetto sotto il sedile (40×20×25 cm) incluso — resta sotto i 500€!',
                baggageNoteTrolley: 'Priority & 2 Bagagli a mano (Zainetto + Trolley 10 kg)',
                recommended: false,
                tag: 'Volo Diretto (Picco Semana Santa)',
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=6&dateOut=2027-03-26&dateIn=2027-03-29&originIata=NAP&destinationIata=SVQ'
            }
        ],
        accommodations: [
            {
                id: 'svq-alohamundi',
                name: 'Alohamundi Quevedo • Appartamento con Terrazza',
                type: 'Intero Appartamento (6 ospiti)',
                category: 'house',
                zone: 'Casco Antiguo / Alameda • Calle Quevedo 10',
                distanceFromCenter: '350 m da Alameda de Hércules • 6 min da Las Setas',
                roomsConfig: '90 m² • Camere multiple + patio andaluso e terrazza • Cucina (capienza 6 ospiti)',
                priceTotal: 630,
                pricePerPerson: 105,
                rating: '9.0/10',
                recommended: true,
                highlights: ['Tagliato su misura per 6 ospiti con terrazza privata', 'Tra Alameda de Hércules e Las Setas nel centro storico', 'Permette di stare a Siviglia sotto i 400€ con 1 scalo (373€)!'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/27/0f/270f522cc5bf94b51335d5a552fc831cae227638902b46efb8e9b331607efd26.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/apartamentos-quevedo.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=1'
            },
            {
                id: 'svq-aquitania',
                name: 'Aquitania Home Suites • Rooftop Pool',
                type: 'Aparthotel Centrale',
                category: 'hotel',
                zone: 'Centro / Calle Sierpes • Calle Martín Villa 3',
                distanceFromCenter: '50 m da Calle Sierpes • 200 m da Las Setas (Cuore Centro)',
                roomsConfig: 'Suite/Appartamenti moderni con cucina + piscina panoramica sul tetto (6 ospiti)',
                priceTotal: 756,
                pricePerPerson: 126,
                rating: '9.1/10',
                recommended: false,
                highlights: ['Piscina e terrazza solarium sul tetto nel pieno centro di Siviglia', 'A 50 metri dalla via pedonale Calle Sierpes', '394€ totali a testa col volo 1 scalo + zainetto!'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/cf/6d/cf6d5702063f0e2d265afbb61e01f7b7a0ff58917ead78f50777015e7a4cb8fb.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/aquitania-home-suites-sevilla.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=2'
            },
            {
                id: 'svq-abades-santacruz',
                name: 'Abades Cathedral Oasis (Capienza 6 ospiti)',
                type: 'Intero Appartamento',
                category: 'house',
                zone: 'Barrio de Santa Cruz • Calle Abades 49',
                distanceFromCenter: '350 m dalla Cattedrale e dalla Giralda',
                roomsConfig: '100 m² • 2 camere da letto + divano letto • 2 bagni • Cucina (6 ospiti)',
                priceTotal: 900,
                pricePerPerson: 150,
                rating: '9.1/10',
                recommended: false,
                highlights: ['Capienza ufficiale di 6 ospiti a 4 minuti a piedi dalla Cattedrale', '2 bagni completi nel quartiere più iconico di Siviglia', 'Entro i 462€ col trolley (1 scalo)'],
                platform: 'Booking.com',
                image: 'https://cdn.cozycozy-img.com/images/ccabafe4/05/49/054932cf097b38ac09293f1fe085479b5d87a798e82a2668dfcaf9ad88b3451a.jpg?width=720&quality=90',
                link: 'https://www.booking.com/hotel/es/abades-cathedral-oasis.it.html?checkin=2027-03-26&checkout=2027-03-29&group_adults=6&no_rooms=1'
            }
        ]
    }
];

export const travelData = {
    meta: tripMeta,
    destinations
};

export default travelData;
