// Alloggi e Ryanair verificati il 17 dicembre 2026, altri voli il 9 dicembre (Google Voli) (26–29 marzo 2027, 6 adulti).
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
    easterNote: '26–29 marzo 2027 è Pasqua: prezzi più alti del solito. Alloggi e volo Ryanair verificati il 17 dicembre 2026 (Wizz e Iberia il 9), cambiano ogni giorno: controllate il link prima di prenotare.',
    lastUpdated: 'Alloggi e Ryanair: 17 dicembre 2026 • Wizz e Iberia: 9 dicembre',
    priceSources: 'Alloggi: Booking.com • Voli: Ryanair e Google Voli (tariffa base). Supplementi trolley = stima.',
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
        whyChoose: '3 voli diretti da Napoli e appartamenti affidabili da 139€ a testa.',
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
                name: 'Palazzo Reale di Madrid (Royal Palace)',
                category: 'Icona Imperdibile',
                ticket: '14€ (Gratis lun–gio 17:00–19:00)',
                duration: '1h 30m • 10 min a piedi da Sol',
                description: 'Il più grande palazzo reale funzionante d’Europa occidentale, con oltre 3.000 stanze sfarzose, l’Armeria Reale, la Cattedrale dell’Almudena accanto e i Giardini di Sabatini.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Palacio_Real_de_Madrid_Julio_2016_%28cropped%29.jpg/960px-Palacio_Real_de_Madrid_Julio_2016_%28cropped%29.jpg'
            },
            {
                name: 'Parco del Retiro & Palazzo di Cristallo',
                category: 'Parco UNESCO',
                ticket: 'Gratis (barche sul lago ~8€ a barca)',
                duration: '2h • 15 min da Sol',
                description: 'Il polmone verde di Madrid (El Retiro Park): perfetto in 6 amici per noleggiare 2 barchette a remi sul lago grande e visitare lo scenografico Palacio de Cristal.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/MADRID_051116_MXALX_041.jpg/960px-MADRID_051116_MXALX_041.jpg'
            },
            {
                name: 'Tempio di Debod (Temple of Debod)',
                category: 'Tramonto Top',
                ticket: 'Gratis',
                duration: '1h • Vicino a Plaza de España',
                description: 'Autentico tempio dell’Antico Egitto del II secolo a.C. donato alla Spagna e ricostruito su una collina panoramica con specchi d’acqua: il miglior tramonto di Madrid.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/2026-09-03_-_Temple_of_Debod_in_Madrid_Spain_01.jpg/960px-2026-09-03_-_Temple_of_Debod_in_Madrid_Spain_01.jpg'
            },
            {
                name: 'Plaza Mayor',
                category: 'Cuore Storico',
                ticket: 'Gratis (Tamborrada Pasqua dom ore 12:00)',
                duration: '1h • Centro Storico',
                description: 'La monumentale piazza porticata del Seicento con la statua di Filippo III: tappa obbligata per il classico bocadillo de calamares e la Tamborrada di Pasqua.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Madrid_Plaza_Mayor_%2848733706273%29.jpg/960px-Madrid_Plaza_Mayor_%2848733706273%29.jpg'
            },
            {
                name: 'Puerta del Sol (Km 0 & Statua dell’Orso)',
                category: 'Centro Nevralgico',
                ticket: 'Gratis',
                duration: '45m • Cuore di Madrid',
                description: 'La piazza simbolo di Madrid con la targa del Chilometro Zero delle strade spagnole, l’orologio della Real Casa de Correos, l’insegna Tío Pepe e la statua de El Oso y el Madroño.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Puerta_del_Sol_%28Madrid%29_11.jpg/960px-Puerta_del_Sol_%28Madrid%29_11.jpg'
            },
            {
                name: 'Mercado de San Miguel (& El Rastro)',
                category: 'Mercato & Tapas',
                ticket: 'Ingresso gratis (tapas 2–6€)',
                duration: '1h • Accanto a Plaza Mayor',
                description: 'Storico mercato coperto in ferro e vetro del 1916 per jamón ibérico, croquetas, ostriche e vermut; la domenica mattina si abbina all’immenso mercato all’aperto di El Rastro.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Mercado_de_San_Miguel_%28Madrid%29_04.jpg/960px-Mercado_de_San_Miguel_%28Madrid%29_04.jpg'
            },
            {
                name: 'Stadio Santiago Bernabéu & Museo Real Madrid',
                category: 'Calcio & Leggenda',
                ticket: 'Tour ~35€ online (realmadrid.com)',
                duration: '1h 45m • Metro L10 Santiago Bernabéu',
                description: 'Il nuovo futuristico Bernabéu ristrutturato e il Museo ufficiale del Real Madrid: sala trofei con le 15 Champions League, Palloni d’Oro, vista panoramica sul campo e Mega-Store.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Estadio_Santiago_Bernab%C3%A9u_39.jpg/960px-Estadio_Santiago_Bernab%C3%A9u_39.jpg'
            },
            {
                name: 'Teatro Kapital (Club a 7 Piani)',
                category: 'Vita Notturna Iconica',
                ticket: '~22–25€ in prevendita con drink',
                duration: 'Sabato Notte • Calle de Atocha 125',
                description: 'La discoteca più famosa d’Europa ricavata in un ex teatro: 7 piani indipendenti con generi diversi (main room con megaschermi e CO2, reggaeton, hip-hop, karaoke e terrazza lounge).',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Teatro_Kapital_Madrid.jpg/960px-Teatro_Kapital_Madrid.jpg'
            },
            {
                name: 'Museo del Prado',
                category: 'Arte & Capolavori',
                ticket: '15€ (Gratis tutti i giorni ultime 2h!)',
                duration: '2h • Paseo del Prado',
                description: 'Una delle pinacoteche più importanti al mondo: ospita Las Meninas di Velázquez, il 3 Maggio 1808 di Goya, Il Giardino delle Delizie di Bosch, Raffaello, Tiziano e Rubens.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Museo_del_Prado_2016_%2825185969599%29.jpg/960px-Museo_del_Prado_2016_%2825185969599%29.jpg'
            },
            {
                name: 'Museo Reina Sofía (Guernica di Picasso)',
                category: 'Arte Contemporanea',
                ticket: '12€ (Gratis lun/mer–sab 19–21, dom 12:30–14:30)',
                duration: '1h 30m • Atocha (10 min dal Prado)',
                description: 'Custodisce il monumentale Guernica di Pablo Picasso, capolavoro assoluto del Novecento, insieme alle opere surrealiste di Salvador Dalí e Joan Miró.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/MNCARS_05.jpg/960px-MNCARS_05.jpg'
            },
            {
                name: 'Terrazza 360° Hotel Riu Plaza España',
                category: 'Rooftop & Passerella in Vetro',
                ticket: '5€ lun–ven 11–17 • 10€ sera e weekend',
                duration: '1h 15m • 27° piano su Plaza de España',
                description: 'Il rooftop bar a 360° più spettacolare di Madrid al 27° piano dello storico Edificio España, celebre per la passerella di vetro sospesa nel vuoto a 100 metri d’altezza con vista su Palazzo Reale, Gran Vía e Tempio di Debod.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Edificio_Espa%C3%B1a_%28Madrid%29_04.jpg/960px-Edificio_Espa%C3%B1a_%28Madrid%29_04.jpg'
            },
            {
                name: 'Gran Vía & Azotea Círculo de Bellas Artes',
                category: 'Skyline & Shopping',
                ticket: 'Passeggiata gratis (Azotea ~5,50€)',
                duration: '1h 30m • Pieno Centro',
                description: 'La "Broadway madrilena" dall’iconico Edificio Metrópolis a Callao e Plaza de España, con teatri, flagship store e la terrazza dell’Azotea del Círculo de Bellas Artes.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/MADRID_100206_UDCI_019.jpg/960px-MADRID_100206_UDCI_019.jpg'
            },
            {
                name: 'Plaza de Cibeles & Puerta de Alcalá',
                category: 'Monumenti Simbolo',
                ticket: 'Esterno gratis (Mirador Cibeles 3€)',
                duration: '45m • Tra Gran Vía e Retiro',
                description: 'La celebre fontana dove il Real Madrid festeggia i trofei davanti al maestoso Palacio de Cibeles, a due passi dalla monumentale Puerta de Alcalá all’ingresso del Retiro.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Puerta_de_Alcal%C3%A1_Madrid_04.JPG/960px-Puerta_de_Alcal%C3%A1_Madrid_04.JPG'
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
                priceBackpack: 205,
                priceTrolley: 260,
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
                        priceBackpack: 205,
                        priceTrolley: 260,
                        separateTickets: true
                    },
                    {
                        id: 'mad-fr-r2',
                        time: '12:50 – 15:25',
                        airline: 'Ryanair',
                        route: 'Diretto',
                        priceBackpack: 262,
                        priceTrolley: 312,
                        separateTickets: false
                    },
                    {
                        id: 'mad-fr-r3',
                        time: '11:30 – 14:05',
                        airline: 'Iberia Express',
                        route: 'Diretto',
                        priceBackpack: 250,
                        priceTrolley: 275,
                        separateTickets: true
                    },
                    {
                        id: 'mad-fr-r4',
                        time: '20:15 – 22:45',
                        airline: 'Iberia Express',
                        route: 'Diretto',
                        priceBackpack: 309,
                        priceTrolley: 334,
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
                type: 'Appartamento 2 camere',
                category: 'house',
                zone: 'Plaza de España / Argüelles • Calle de la Princesa 22',
                centerBadge: '1,4 km dal centro (Sol)',
                walkingToCenter: '18 min a piedi da Sol (4 min in Metro L3) • 6 min da Gran Vía',
                distanceFromCenter: '1,4 km dal centro (Puerta del Sol) • 18 min a piedi o 4 min Metro L3 • 500 m da Plaza de España / Gran Vía',
                roomsConfig: '2 camere (40 m²) per 6, cucina e lavastoviglie, A/C, ascensore',
                priceTotal: 979,
                rating: '9.1/10 • 854 rec.',
                highlights: [
                    'Valutazione 9.0 su 846 recensioni',
                    'A piedi da Gran Vía e Templo de Debod',
                    'Ascensore e terrazza solarium'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/896033317.jpg?k=cb15c889296f2aef911b4b41a61058cd800f427f709a031b19ded9d9e68a6079&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/copla-liria.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-bedef105252c95ca',
                pricePerPerson: 163,
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 17 dicembre 2026. Può variare: controlla sul link.',
                reviewScore: 9.1,
                reviewCount: 854,
                lat: 40.427282,
                lon: -3.713429,
                verifiedOn: '17 dicembre 2026',
                prices: {
                    genius: {
                        free: null,
                        nr: 979
                    },
                    public: {
                        free: null,
                        nr: 979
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
                centerBadge: '2,0 km dal centro (Sol)',
                walkingToCenter: '25 min a piedi da Sol (8 min in Metro L5) • 1,6 km da Plaza Mayor',
                distanceFromCenter: '2,0 km dal centro (Puerta del Sol) • 25 min a piedi o 8 min Metro L5 • 1,6 km da Plaza Mayor',
                roomsConfig: 'Appartamento con cucina e lavastoviglie • ascensore • giardino con piscina',
                priceTotal: 833,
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
                pricePerPerson: 139,
                rating: '8.8/10 • 1020 rec.',
                verifiedOn: '17 dicembre 2026',
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 17 dicembre 2026. Può variare: controlla sul link.',
                prices: {
                    genius: {
                        free: 912,
                        nr: 833
                    },
                    public: {
                        free: 912,
                        nr: 833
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
                centerBadge: '260 m dal centro (Sol)',
                walkingToCenter: '4 min a piedi da Puerta del Sol • 6 min da Plaza Mayor',
                distanceFromCenter: '260 m dal centro (Puerta del Sol, 4 min a piedi) • 500 m da Plaza Mayor • accanto a Plaza Santa Ana',
                roomsConfig: '47 m² • 1 camera + soggiorno con divani letto (max 6 ospiti) • patio • A/C',
                priceTotal: 880,
                rating: '8.2/10 • 200 rec.',
                highlights: [
                    'Cancellazione gratuita fino al 18/03/2027',
                    'Zona Huertas, piena di locali',
                    'Spazio piccolo per 6 (47 m²)'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/113681755.jpg?k=27d3dccb131b5f5ef16a1a68a680e60083d2edef6cc47a6915b9026c6e1249c4&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/el-jardin-del-angel-sauce.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-bedef105252c95ca',
                pricePerPerson: 147,
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 17 dicembre 2026. Può variare: controlla sul link.',
                reviewScore: 8.2,
                reviewCount: 200,
                lat: 40.415233,
                lon: -3.701373,
                verifiedOn: '17 dicembre 2026',
                prices: {
                    genius: {
                        free: 880,
                        nr: null
                    },
                    public: {
                        free: 880,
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
