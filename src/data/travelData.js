// Prezzi verificati il 7 dicembre 2026 su Booking.com e Google Voli (26–29 marzo 2027, 6 adulti).
// Gli alloggi rispettano i criteri in ./selection.js
export const tripMeta = {
    title: 'Madrid • Weekend Pasqua Marzo 2027',
    subtitle: 'Partenza da Napoli (NAP) • Gruppo di 6 Persone • Volo + Appartamento (No Ostelli)',
    period: 'Ven 26 – Lun 29 Marzo 2027',
    nights: 3,
    guests: 6,
    targetBudgetPerPerson: 400,
    budgetPerPerson: 500,
    departureAirport: 'Napoli Capodichino (NAP)',
    easterNote: '26–29 marzo 2027 è Pasqua: prezzi più alti del solito. Prezzi verificati il 7 dicembre 2026, cambiano ogni giorno: controllate il link prima di prenotare.',
    lastUpdated: 'Verificato il 7 dicembre 2026',
    priceSources: 'Alloggi: Booking.com • Voli: Google Voli (tariffa base). Supplementi trolley = stima.',
    selectionNote: 'Alloggi: voto ≥ 8, almeno 100 recensioni, entro 3 km dal centro, niente ostelli.',
    geniusNote: 'Prezzi Genius: solo se prenota chi ha Booking Genius livello 2.',
    cancellationNote: 'Non rimborsabile costa meno ma non si annulla; cancellazione gratuita costa di più.',
    flightNote: 'Volo = andata + ritorno a persona, tariffa base, con l’orario di ritorno scelto.'
};

export const destinations = [
    {
        id: 'madrid',
        name: 'Madrid',
        country: 'Spagna',
        flag: '🇪🇸',
        airportCode: 'MAD',
        rank: 1,
        badge: '🇪🇸 Meta Scelta • Voli diretti da Napoli + Centro',
        valueScore: 9.4,
        proximityScore: '10/10 • Sol / Plaza Mayor / Gran Vía',
        weatherMarch: '17°C / 7°C • Soleggiato e primaverile',
        transferEstimatePerPerson: 10,
        heroImage: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1574556462575-eb106a5865a0?auto=format&fit=crop&w=1200&q=80'
        ],
        description: 'Weekend di Pasqua (26–29 Marzo 2027) per 6 persone: 3 voli diretti da Napoli, 3 appartamenti verificati vicino al centro e itinerario su misura per tutte le 36 combinazioni.',
        whyChoose: '3 voli diretti da Napoli e appartamenti affidabili sotto i 150€ a testa.',
        airportTransfer: 'Metro Linea 8 o Cercanías C1/C10 in 25 min (~5€ a testa, ~10€ A/R), oppure 2 Taxi/Uber a tariffa fissa centro (33€ × 2 = 11€ a testa a tratta).',
        nightlife: {
            rating: 'Leggendaria',
            description: 'Tapas a La Latina, locali indie a Malasaña, cocktail bar a Chueca e Huertas, grandi club come Kapital (7 piani).'
        },
        highlights: [
            {
                name: 'Puerta del Sol & Plaza Mayor',
                description: 'Il cuore storico a pochi minuti a piedi dagli alloggi selezionati'
            },
            {
                name: 'Gran Vía & Malasaña',
                description: 'Shopping, rooftop panoramici e quartieri più giovani della capitale'
            },
            {
                name: 'Parco del Retiro & Prado',
                description: 'Perfetto in primavera tra barche sul lago e Palazzo di Cristallo'
            },
            {
                name: 'Mercado de San Miguel & La Latina',
                description: 'Tapas, jamón ibérico, vermut e atmosfera madrilena autentica'
            }
        ],
        attractions: [
            {
                name: 'Palazzo Reale di Madrid',
                category: 'Icona Imperdibile',
                ticket: '14€ (Gratis lun–gio 17:00–19:00)',
                duration: '1h 30m • 10 min a piedi da Sol',
                description: 'Il più grande palazzo reale funzionante d’Europa occidentale, con oltre 3.000 stanze sfarzose, l’Armeria Reale e i Giardini di Sabatini.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Palacio_Real_de_Madrid_Julio_2016_%28cropped%29.jpg/960px-Palacio_Real_de_Madrid_Julio_2016_%28cropped%29.jpg'
            },
            {
                name: 'Museo del Prado (& Reina Sofía)',
                category: 'Arte & Cultura',
                ticket: '15€ (Gratis tutti i giorni ultime 2h!)',
                duration: '2h • Paseo del Prado',
                description: 'Uno dei musei d’arte più celebri al mondo con Velázquez, Goya e Bosch; a 10 minuti c’è anche il Reina Sofía col celebre Guernica di Picasso.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Museo_del_Prado_2016_%2825185969599%29.jpg/960px-Museo_del_Prado_2016_%2825185969599%29.jpg'
            },
            {
                name: 'Parco del Retiro & Palazzo di Cristallo',
                category: 'Parco UNESCO',
                ticket: 'Gratis (barche sul lago ~8€ a barca)',
                duration: '2h • 15 min da Sol',
                description: 'Il polmone verde di Madrid: perfetto in 6 amici per noleggiare le barchette a remi sul lago artificiale e visitare lo scenografico Palacio de Cristal.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/MADRID_051116_MXALX_041.jpg/960px-MADRID_051116_MXALX_041.jpg'
            },
            {
                name: 'Plaza Mayor & Mercado de San Miguel',
                category: 'Cuore Storico',
                ticket: 'Gratis',
                duration: '1h 30m • Sotto casa',
                description: 'La monumentale piazza porticata del Seicento dove gustare il bocadillo de calamares, a due passi dallo storico mercato gastronomico in ferro e vetro.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Madrid_Plaza_Mayor_%2848733706273%29.jpg/960px-Madrid_Plaza_Mayor_%2848733706273%29.jpg'
            },
            {
                name: 'Gran Vía & Rooftop Círculo de Bellas Artes',
                category: 'Skyline & Shopping',
                ticket: 'Passeggiata gratis (Rooftop ~5,50€)',
                duration: '1h 30m • Pieno Centro',
                description: 'La "Broadway madrilena" con l’iconico Edificio Metrópolis, negozi, teatri e le terrazze panoramiche più spettacolari sulla città.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/MADRID_100206_UDCI_019.jpg/960px-MADRID_100206_UDCI_019.jpg'
            },
            {
                name: 'Tempio di Debod',
                category: 'Tramonto Top',
                ticket: 'Gratis',
                duration: '1h • Vicino a Plaza de España',
                description: 'Autentico tempio dell’Antico Egitto del II secolo a.C. donato alla Spagna e ricostruito su una collina panoramica: il miglior tramonto di Madrid.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/2026-09-03_-_Temple_of_Debod_in_Madrid_Spain_01.jpg/960px-2026-09-03_-_Temple_of_Debod_in_Madrid_Spain_01.jpg'
            }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Madrid&dest_id=-390625&dest_type=city&checkin=2027-03-26&checkout=2027-03-29&group_adults=6&group_children=0&no_rooms=1&selected_currency=EUR&nflt=review_score%3D80',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Madrid--Spagna/homes?checkin=2027-03-26&checkout=2027-03-29&adults=6',
        flights: [
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '20:00 – 22:35',
                recommended: true,
                id: 'mad-w6',
                airline: 'Wizz Air',
                flightCode: 'NAP ⇄ MAD',
                direct: true,
                stopsLabel: 'Diretto (2h 50m)',
                departureTime: '16:25 – 19:15',
                priceBackpack: 215,
                priceTrolley: 275,
                tag: 'Arrivo venerdì sera, buon prezzo',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20MAD%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Solo borsa piccola sotto il sedile (40×30×20 cm)',
                baggageNoteTrolley: 'Wizz Priority con trolley 10 kg (supplemento stimato ~30€/tratta)',
                returnOptions: [
                    {
                        id: 'mad-w6-r1',
                        time: '20:00 – 22:35',
                        airline: 'Wizz Air',
                        route: 'Diretto',
                        priceBackpack: 215,
                        priceTrolley: 275,
                        separateTickets: false
                    },
                    {
                        id: 'mad-w6-r2',
                        time: '12:50 – 15:25',
                        airline: 'Ryanair',
                        route: 'Diretto',
                        priceBackpack: 244,
                        priceTrolley: 299,
                        separateTickets: true
                    },
                    {
                        id: 'mad-w6-r3',
                        time: '11:30 – 14:05',
                        airline: 'Iberia Express',
                        route: 'Diretto',
                        priceBackpack: 260,
                        priceTrolley: 290,
                        separateTickets: true
                    },
                    {
                        id: 'mad-w6-r4',
                        time: '20:15 – 22:45',
                        airline: 'Iberia Express',
                        route: 'Diretto',
                        priceBackpack: 319,
                        priceTrolley: 349,
                        separateTickets: true
                    }
                ]
            },
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '20:00 – 22:35',
                recommended: false,
                id: 'mad-fr',
                airline: 'Ryanair',
                flightCode: 'NAP ⇄ MAD',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureTime: '20:25 – 23:10',
                priceBackpack: 206,
                priceTrolley: 261,
                tag: 'Il più economico',
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=6&dateOut=2027-03-26&dateIn=2027-03-29&originIata=NAP&destinationIata=MAD',
                baggageNoteBackpack: 'Solo borsa piccola sotto il sedile (40×20×25 cm)',
                baggageNoteTrolley: 'Priority + trolley 10 kg in cabina (supplemento stimato ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'mad-fr-r1',
                        time: '20:00 – 22:35',
                        airline: 'Wizz Air',
                        route: 'Diretto',
                        priceBackpack: 206,
                        priceTrolley: 261,
                        separateTickets: true
                    },
                    {
                        id: 'mad-fr-r2',
                        time: '12:50 – 15:25',
                        airline: 'Ryanair',
                        route: 'Diretto',
                        priceBackpack: 235,
                        priceTrolley: 285,
                        separateTickets: false
                    },
                    {
                        id: 'mad-fr-r3',
                        time: '11:30 – 14:05',
                        airline: 'Iberia Express',
                        route: 'Diretto',
                        priceBackpack: 251,
                        priceTrolley: 276,
                        separateTickets: true
                    },
                    {
                        id: 'mad-fr-r4',
                        time: '20:15 – 22:45',
                        airline: 'Iberia Express',
                        route: 'Diretto',
                        priceBackpack: 310,
                        priceTrolley: 335,
                        separateTickets: true
                    }
                ]
            },
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '20:00 – 22:35',
                recommended: false,
                id: 'mad-ib',
                airline: 'Iberia',
                flightCode: 'NAP ⇄ MAD',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureTime: '06:00 – 08:45',
                priceBackpack: 261,
                priceTrolley: 291,
                tag: 'Venerdì pieno a Madrid',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20MAD%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Borsa personale + trolley 8 kg di solito inclusi nella tariffa Light (verificare)',
                baggageNoteTrolley: 'Trolley 8 kg di solito incluso nella tariffa base (verificare)',
                returnOptions: [
                    {
                        id: 'mad-ib-r1',
                        time: '20:00 – 22:35',
                        airline: 'Wizz Air',
                        route: 'Diretto',
                        priceBackpack: 261,
                        priceTrolley: 291,
                        separateTickets: true
                    },
                    {
                        id: 'mad-ib-r2',
                        time: '11:30 – 14:05',
                        airline: 'Iberia',
                        route: 'Diretto',
                        priceBackpack: 288,
                        priceTrolley: 288,
                        separateTickets: false
                    },
                    {
                        id: 'mad-ib-r3',
                        time: '12:50 – 15:25',
                        airline: 'Ryanair',
                        route: 'Diretto',
                        priceBackpack: 290,
                        priceTrolley: 315,
                        separateTickets: true
                    },
                    {
                        id: 'mad-ib-r4',
                        time: '20:15 – 22:45',
                        airline: 'Iberia',
                        route: 'Diretto',
                        priceBackpack: 343,
                        priceTrolley: 343,
                        separateTickets: false
                    }
                ]
            }
        ],
        accommodations: [
            {
                platform: 'Booking.com',
                recommended: true,
                id: 'mad-copla-liria',
                name: 'Copla Liria',
                type: 'Appartamento con terrazza',
                category: 'house',
                zone: 'Plaza de España / Argüelles • Calle de la Princesa 22',
                distanceFromCenter: '500 m da metro Plaza de España • 1,3 km da Puerta del Sol',
                roomsConfig: 'Appartamento climatizzato con cucina e lavastoviglie, terrazza solarium, ascensore',
                priceTotal: 760,
                rating: '9.0/10 • 846 rec.',
                highlights: [
                    'Valutazione 9.0 su 846 recensioni',
                    'A piedi da Gran Vía e Templo de Debod',
                    'Ascensore e terrazza solarium'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/896033317.jpg?k=cb15c889296f2aef911b4b41a61058cd800f427f709a031b19ded9d9e68a6079&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/copla-liria.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-bedef105252c95ca',
                pricePerPerson: 127,
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                reviewScore: 9,
                reviewCount: 846,
                lat: 40.427282,
                lon: -3.713429,
                verifiedOn: '7 dicembre 2026',
                prices: {
                    genius: {
                        free: null,
                        nr: 760
                    },
                    public: {
                        free: null,
                        nr: 760
                    }
                }
            },
            {
                platform: 'Booking.com',
                recommended: false,
                id: 'mad-plenora',
                name: 'Plenora Alejandro Dumas',
                type: 'Appartamento con piscina',
                category: 'house',
                zone: 'Arganzuela / Madrid Río • Calle de Alejandro Dumas 30',
                distanceFromCenter: '2,1 km da Plaza Mayor • zona Madrid Río',
                roomsConfig: 'Appartamento con cucina e lavastoviglie • ascensore • giardino con piscina',
                priceTotal: 773,
                reviewScore: 8.8,
                reviewCount: 1020,
                lat: 40.403412,
                lon: -3.718679,
                highlights: [
                    '8.8 su oltre 1.000 recensioni',
                    'Ascensore e piscina in giardino',
                    'Fuori dal centro storico (~25 min a piedi da Sol)'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/639125708.jpg?k=0b178c76d9f55241842c2551270e5391579ca56be726c904de681f53f36ec37a&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/premium-apartments-in-the-madrid-rio-area-your-home-in-the-center-of-the-city.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-bedef105252c95ca',
                pricePerPerson: 129,
                rating: '8.8/10 • 1020 rec.',
                verifiedOn: '7 dicembre 2026',
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                prices: {
                    genius: {
                        free: 845,
                        nr: 773
                    },
                    public: {
                        free: 845,
                        nr: 773
                    }
                }
            },
            {
                platform: 'Booking.com',
                recommended: false,
                id: 'mad-jardin-angel',
                name: 'El Jardín del Ángel Sauce',
                type: 'Intero appartamento',
                category: 'house',
                zone: 'Huertas / Sol • Calle Núñez de Arce 14',
                distanceFromCenter: '700 m da Plaza Mayor • accanto a Plaza Santa Ana',
                roomsConfig: '47 m² • 1 camera + soggiorno con divani letto (max 6 ospiti) • patio • A/C',
                priceTotal: 816,
                rating: '8.2/10 • 200 rec.',
                highlights: [
                    'Cancellazione gratuita fino al 18/03/2027',
                    'Zona Huertas, piena di locali',
                    'Spazio piccolo per 6 (47 m²)'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/113681755.jpg?k=27d3dccb131b5f5ef16a1a68a680e60083d2edef6cc47a6915b9026c6e1249c4&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/el-jardin-del-angel-sauce.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-bedef105252c95ca',
                pricePerPerson: 136,
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                reviewScore: 8.2,
                reviewCount: 200,
                lat: 40.415233,
                lon: -3.701373,
                verifiedOn: '7 dicembre 2026',
                prices: {
                    genius: {
                        free: 816,
                        nr: null
                    },
                    public: {
                        free: 816,
                        nr: null
                    }
                }
            }
        ]
    }
];

export const travelData = {
    meta: tripMeta,
    destinations
};

export default travelData;
