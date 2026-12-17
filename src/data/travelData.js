// Madrid, 6 adulti da Napoli, 3 date a marzo 2027: 19-22, 26-29, 27-30.
// Alloggi (Booking) e Ryanair verificati il 17 dicembre 2026; Wizz, Iberia e Ryanair 09:05 del 19/3: Google Voli, 9 dicembre.

export const tripMeta = {
    title: 'Madrid • Confronto Date & Preventivi Marzo 2027',
    subtitle: 'Partenza da Napoli (NAP) • Gruppo di 6 Persone • 3 Notti • Volo + Appartamento (No Ostelli)',
    nights: 3,
    guests: 6,
    targetBudgetPerPerson: 400,
    budgetPerPerson: 500,
    departureAirport: 'Napoli Capodichino (NAP)',
    baselinePeriodId: '26-29',
    lastUpdated: 'Aggiornato il 17 dicembre 2026',
    priceSources:
        'Alloggi: Booking.com, 6 adulti, 17 dicembre 2026. Ryanair: verificato il 17 dicembre (tariffa base). Wizz, Iberia e Ryanair 09:05 del 19/3: Google Voli, 9 dicembre.',
    selectionNote: 'Alloggi: voto ≥ 8.0, almeno 100 recensioni, entro 3 km da Puerta del Sol, niente ostelli.',
    geniusNote: 'Il 17 dicembre sono stati verificati solo i prezzi pubblici: gli sconti Genius non sono inclusi.',
    cancellationNote: 'Non rimborsabile costa meno ma non si annulla; cancellazione gratuita costa di più.',
    flightNote: 'Prezzo volo = A/R a persona, tariffa base o con trolley 10 kg (supplemento compagnia), in base al ritorno scelto.'
};

export const madridBase = {
    id: 'madrid',
    name: 'Madrid',
    country: 'Spagna',
    flag: '🇪🇸',
    airportCode: 'MAD',
    proximityScore: 'Centro • Sol / Plaza Mayor / Gran Vía',
    weatherMarch: '17°C / 7°C • Soleggiato e primaverile',
    transferEstimatePerPerson: 10,
    heroImage: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1400&q=80',
    images: [
        'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1574556462575-eb106a5865a0?auto=format&fit=crop&w=1200&q=80'
    ],
    description:
        'Confronta 4 weekend di Marzo 2027 per 6 persone da Napoli (5–8 il più economico, 19–22 Pre-Pasqua, 26–29 Pasqua Ven–Lun, 27–30 Pasqua Sab–Mar): quanto risparmi su voli e alloggi, ferie richieste e itinerario su misura.',
    airportTransfer:
        'Metro Linea 8 o Cercanías C1/C3/C4/C10 in 25 min (~3–5€ a testa, ~8–10€ A/R), oppure 2 Taxi/Uber a tariffa fissa centro (33€ × 2 = 11€ a testa a tratta).',
    nightlife: {
        rating: 'Leggendaria',
        description:
            'Tapas a La Latina, locali indie a Malasaña, cocktail bar a Chueca e Huertas, rooftop panoramici e grandi club come Teatro Kapital (7 piani).'
    },
    highlights: [
        {
            name: 'Puerta del Sol & Plaza Mayor',
            description: 'Il cuore storico a pochi minuti dagli alloggi selezionati'
        },
        {
            name: 'Gran Vía, Terrazza Riu & Malasaña',
            description: 'Shopping, passerella in vetro al 27° piano e quartieri giovani'
        },
        {
            name: 'Parco del Retiro, Prado & Reina Sofía',
            description: 'Barche sul lago, Palazzo di Cristallo e il Guernica di Picasso'
        },
        {
            name: 'Santiago Bernabéu & Teatro Kapital',
            description: 'Tour del nuovo stadio col Museo delle 15 Champions e movida su 7 piani'
        }
    ],
    attractions: [
        {
            name: 'Palazzo Reale di Madrid (Royal Palace)',
            category: 'Icona Imperdibile',
            ticket: '14€ (Gratis lun–gio 17:00–19:00)',
            duration: '1h 30m • 10 min a piedi da Sol',
            description:
                'Il più grande palazzo reale funzionante d’Europa occidentale, con oltre 3.000 stanze sfarzose, l’Armeria Reale, la Cattedrale dell’Almudena accanto e i Giardini di Sabatini.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Palacio_Real_de_Madrid_Julio_2016_%28cropped%29.jpg/960px-Palacio_Real_de_Madrid_Julio_2016_%28cropped%29.jpg'
        },
        {
            name: 'Parco del Retiro & Palazzo di Cristallo',
            category: 'Parco UNESCO',
            ticket: 'Gratis (barche sul lago ~8€ a barca)',
            duration: '2h • 15 min da Sol',
            description:
                'Il polmone verde di Madrid (El Retiro Park): perfetto in 6 amici per noleggiare 2 barchette a remi sul lago grande e visitare lo scenografico Palacio de Cristal.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/MADRID_051116_MXALX_041.jpg/960px-MADRID_051116_MXALX_041.jpg'
        },
        {
            name: 'Tempio di Debod (Temple of Debod)',
            category: 'Tramonto Top',
            ticket: 'Gratis',
            duration: '1h • Vicino a Plaza de España',
            description:
                'Autentico tempio dell’Antico Egitto del II secolo a.C. donato alla Spagna e ricostruito su una collina panoramica con specchi d’acqua: il miglior tramonto di Madrid.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/2026-09-03_-_Temple_of_Debod_in_Madrid_Spain_01.jpg/960px-2026-09-03_-_Temple_of_Debod_in_Madrid_Spain_01.jpg'
        },
        {
            name: 'Plaza Mayor',
            category: 'Cuore Storico',
            ticket: 'Gratis (Tamborrada Pasqua dom 28 ore 12:00)',
            duration: '1h • Centro Storico',
            description:
                'La monumentale piazza porticata del Seicento con la statua di Filippo III: tappa obbligata per il classico bocadillo de calamares e la Tamborrada di Pasqua.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Madrid_Plaza_Mayor_%2848733706273%29.jpg/960px-Madrid_Plaza_Mayor_%2848733706273%29.jpg'
        },
        {
            name: 'Puerta del Sol (Km 0 & Statua dell’Orso)',
            category: 'Centro Nevralgico',
            ticket: 'Gratis',
            duration: '45m • Cuore di Madrid',
            description:
                'La piazza simbolo di Madrid con la targa del Chilometro Zero delle strade spagnole, l’orologio della Real Casa de Correos, l’insegna Tío Pepe e la statua de El Oso y el Madroño.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Puerta_del_Sol_%28Madrid%29_11.jpg/960px-Puerta_del_Sol_%28Madrid%29_11.jpg'
        },
        {
            name: 'Mercado de San Miguel (& El Rastro)',
            category: 'Mercato & Tapas',
            ticket: 'Ingresso gratis (tapas 2–6€)',
            duration: '1h • Accanto a Plaza Mayor',
            description:
                'Storico mercato coperto in ferro e vetro del 1916 per jamón ibérico, croquetas, ostriche e vermut; la domenica mattina si abbina all’immenso mercato all’aperto di El Rastro.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Mercado_de_San_Miguel_%28Madrid%29_04.jpg/960px-Mercado_de_San_Miguel_%28Madrid%29_04.jpg'
        },
        {
            name: 'Stadio Santiago Bernabéu & Museo Real Madrid',
            category: 'Calcio & Leggenda',
            ticket: 'Tour ~35€ online (realmadrid.com)',
            duration: '1h 45m • Metro L10 Santiago Bernabéu',
            description:
                'Il nuovo futuristico Bernabéu ristrutturato e il Museo ufficiale del Real Madrid: sala trofei con le 15 Champions League, Palloni d’Oro, vista panoramica sul campo e Mega-Store.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Estadio_Santiago_Bernab%C3%A9u_39.jpg/960px-Estadio_Santiago_Bernab%C3%A9u_39.jpg'
        },
        {
            name: 'Teatro Kapital (Club a 7 Piani)',
            category: 'Vita Notturna Iconica',
            ticket: '~22–25€ in prevendita con drink',
            duration: 'Sabato Notte • Calle de Atocha 125',
            description:
                'La discoteca più famosa d’Europa ricavata in un ex teatro: 7 piani indipendenti con generi diversi (main room con megaschermi e CO2, reggaeton, hip-hop, karaoke e terrazza lounge).',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Teatro_Kapital_Madrid.jpg/960px-Teatro_Kapital_Madrid.jpg'
        },
        {
            name: 'Terrazza 360° Hotel Riu Plaza España',
            category: 'Rooftop & Passerella in Vetro',
            ticket: '5€ lun–ven 11–17 • 10€ sera e weekend',
            duration: '1h 15m • 27° piano su Plaza de España',
            description:
                'Il rooftop bar a 360° più spettacolare di Madrid al 27° piano dello storico Edificio España, celebre per la passerella di vetro sospesa nel vuoto a 100 metri d’altezza con vista su Palazzo Reale, Gran Vía e Tempio di Debod.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Edificio_Espa%C3%B1a_%28Madrid%29_04.jpg/960px-Edificio_Espa%C3%B1a_%28Madrid%29_04.jpg'
        },
        {
            name: 'Museo del Prado',
            category: 'Arte & Capolavori',
            ticket: '15€ (Gratis tutti i giorni ultime 2h!)',
            duration: '2h • Paseo del Prado',
            description:
                'Una delle pinacoteche più importanti al mondo: ospita Las Meninas di Velázquez, il 3 Maggio 1808 di Goya, Il Giardino delle Delizie di Bosch, Raffaello, Tiziano e Rubens.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Museo_del_Prado_2016_%2825185969599%29.jpg/960px-Museo_del_Prado_2016_%2825185969599%29.jpg'
        },
        {
            name: 'Museo Reina Sofía (Guernica di Picasso)',
            category: 'Arte Contemporanea',
            ticket: '12€ (Gratis lun/mer–sab 19–21, dom 12:30–14:30)',
            duration: '1h 30m • Atocha (10 min dal Prado)',
            description:
                'Custodisce il monumentale Guernica di Pablo Picasso, capolavoro assoluto del Novecento, insieme alle opere surrealiste di Salvador Dalí e Joan Miró.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/MNCARS_05.jpg/960px-MNCARS_05.jpg'
        },
        {
            name: 'Gran Vía & Azotea Círculo de Bellas Artes',
            category: 'Skyline & Shopping',
            ticket: 'Passeggiata gratis (Azotea ~5,50€)',
            duration: '1h 30m • Pieno Centro',
            description:
                'La "Broadway madrilena" dall’iconico Edificio Metrópolis a Callao e Plaza de España, con teatri, flagship store e la terrazza dell’Azotea del Círculo de Bellas Artes.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/MADRID_100206_UDCI_019.jpg/960px-MADRID_100206_UDCI_019.jpg'
        },
        {
            name: 'Plaza de Cibeles & Puerta de Alcalá',
            category: 'Monumenti Simbolo',
            ticket: 'Esterno gratis (Mirador Cibeles 3€)',
            duration: '45m • Tra Gran Vía e Retiro',
            description:
                'La celebre fontana dove il Real Madrid festeggia i trofei davanti al maestoso Palacio de Cibeles, a due passi dalla monumentale Puerta de Alcalá all’ingresso del Retiro.',
            image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Puerta_de_Alcal%C3%A1_Madrid_04.JPG/960px-Puerta_de_Alcal%C3%A1_Madrid_04.JPG'
        }
    ]
};

// Metadati base degli alloggi (coordinate, recensioni, foto, distanza dal centro)
const BASE_STAYS = {
    copla: {
        platform: 'Booking.com',
        id: 'mad-copla-liria',
        name: 'Copla Liria',
        type: 'Appartamento con terrazza',
        category: 'house',
        zone: 'Plaza de España / Argüelles • Calle de la Princesa 22',
        centerBadge: '1,4 km dal centro (Sol)',
        walkingToCenter: '18 min a piedi da Sol (4 min in Metro L3) • 6 min da Gran Vía',
        distanceFromCenter:
            '1,4 km dal centro (Puerta del Sol) • 18 min a piedi o 4 min Metro L3 • 500 m da Plaza de España / Gran Vía',
        roomsConfig: 'Appartamento climatizzato con cucina e lavastoviglie, terrazza solarium, ascensore',
        rating: '9.1/10 • 854 rec.',
        highlights: [
            'Valutazione 9.0 su 846 recensioni',
            'A 400 m dalla Terrazza Riu e 6 min dal Tempio di Debod',
            'Ascensore e terrazza solarium'
        ],
        image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/896033317.jpg?k=cb15c889296f2aef911b4b41a61058cd800f427f709a031b19ded9d9e68a6079&o=&a=8132308',
        reviewScore: 9.1,
        reviewCount: 854,
        lat: 40.427282,
        lon: -3.713429,
        slug: 'copla-liria'
    },
    plenora: {
        platform: 'Booking.com',
        id: 'mad-plenora',
        name: 'Plenora Alejandro Dumas',
        type: 'Appartamento con piscina',
        category: 'house',
        zone: 'Arganzuela / Madrid Río • Calle de Alejandro Dumas 30',
        centerBadge: '2,0 km dal centro (Sol)',
        walkingToCenter: '25 min a piedi da Sol (8 min in Metro L5) • 1,6 km da Plaza Mayor',
        distanceFromCenter:
            '2,0 km dal centro (Puerta del Sol) • 25 min a piedi o 8 min Metro L5 • 1,6 km da Plaza Mayor',
        roomsConfig: 'Appartamento con cucina e lavastoviglie • ascensore • giardino con piscina',
        rating: '8.8/10 • 1020 rec.',
        highlights: [
            '8.8 su oltre 1.000 recensioni',
            'Treno Cercanías C1/C10 diretto dal Terminal 4',
            'Ascensore e giardino con piscina'
        ],
        image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/639125708.jpg?k=0b178c76d9f55241842c2551270e5391579ca56be726c904de681f53f36ec37a&o=&a=8132308',
        reviewScore: 8.8,
        reviewCount: 1020,
        lat: 40.403412,
        lon: -3.718679,
        slug: 'premium-apartments-in-the-madrid-rio-area-your-home-in-the-center-of-the-city'
    },
    jardin: {
        platform: 'Booking.com',
        id: 'mad-jardin-angel',
        name: 'El Jardín del Ángel Sauce',
        type: 'Intero appartamento',
        category: 'house',
        zone: 'Huertas / Sol • Calle Núñez de Arce 14',
        centerBadge: '260 m dal centro (Sol)',
        walkingToCenter: '4 min a piedi da Puerta del Sol • 6 min da Plaza Mayor',
        distanceFromCenter:
            '260 m dal centro (Puerta del Sol, 4 min a piedi) • 500 m da Plaza Mayor • accanto a Plaza Santa Ana',
        roomsConfig: '47 m² • 1 camera + soggiorno con divani letto (max 6 ospiti) • patio • A/C',
        rating: '8.2/10 • 200 rec.',
        highlights: [
            'Il più centrale in assoluto (260 m da Sol, 12 min a piedi da Kapital)',
            'Tariffa con cancellazione gratuita',
            'Spazio compatto per 6 (47 m²)'
        ],
        image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/113681755.jpg?k=27d3dccb131b5f5ef16a1a68a680e60083d2edef6cc47a6915b9026c6e1249c4&o=&a=8132308',
        reviewScore: 8.2,
        reviewCount: 200,
        lat: 40.415233,
        lon: -3.701373,
        slug: 'el-jardin-del-angel-sauce'
    },
    centralSuites: {
        platform: 'Booking.com',
        id: 'mad-central-suites',
        name: 'Apartment in the Centre',
        type: 'Intero appartamento (2 camere)',
        category: 'house',
        zone: 'Malasaña / Bilbao • Calle Apodaca 5',
        centerBadge: '1,2 km dal centro (Sol)',
        walkingToCenter: '15 min a piedi da Sol (5 min in Metro L1 da Tribunal) • 50 m da Calle Fuencarral',
        distanceFromCenter:
            '1,2 km dal centro (Puerta del Sol) • 15 min a piedi o 5 min Metro L1 da Tribunal • tra Malasaña e Chueca',
        roomsConfig: 'Appartamento con 2 camere da letto per 6 adulti • cucina con lavastoviglie e lavatrice • balcone • A/C • ascensore',
        rating: '8.2/10 • 850 rec.',
        highlights: [
            '8.2 su 850 recensioni',
            'Metro Bilbao e Tribunal a 2 min a piedi',
            'Cancellazione gratuita disponibile'
        ],
        image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/10510183.jpg?k=e39b254f95ac18ec130fc61852cc40863ab7c7e572bd68487000ebb96ae1e6a1&o=&a=8132308',
        reviewScore: 8.2,
        reviewCount: 850,
        lat: 40.427295,
        lon: -3.701026,
        slug: 'madrid-central-suites'
    },
    ericVokel: {
        platform: 'Booking.com',
        id: 'mad-eric-vokel-atocha',
        name: 'Eric Vökel Atocha Suites',
        type: 'Aparthotel (appartamento 2 camere)',
        category: 'house',
        zone: 'Atocha / Arganzuela • Calle Vizcaya 9',
        centerBadge: '1,5 km dal centro (Sol)',
        walkingToCenter: '20 min a piedi da Sol (7 min in Metro L3 da Palos de la Frontera) • 10 min a piedi da Atocha',
        distanceFromCenter:
            '1,5 km dal centro (Puerta del Sol) • 20 min a piedi o 7 min Metro L3 • 10 min a piedi dalla stazione di Atocha',
        roomsConfig: 'Appartamento con 2 camere e cucina attrezzata • reception tutti i giorni • piscina sul tetto • deposito bagagli gratuito',
        rating: '8.8/10 • 1135 rec.',
        highlights: [
            '8.8 su oltre 1.100 recensioni',
            'Deposito bagagli gratuito e reception',
            'Cercanías C1/C10 da Atocha diretto al Terminal 4'
        ],
        image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/207729858.jpg?k=6122ac2a0cf80c87ebb60db8883fc48b4f16b48fb94f8170d52bbc4d1d4b54ff&o=&a=8132308',
        reviewScore: 8.8,
        reviewCount: 1135,
        lat: 40.404793,
        lon: -3.694584,
        slug: 'eric-vapkel-atocha-suites'
    }
};

const makeBookingUrl = (slug, checkin, checkout) =>
    `https://www.booking.com/hotel/es/${slug}.it.html?aid=8132308&checkin=${checkin}&checkout=${checkout}&no_rooms=1&group_adults=6&selected_currency=EUR`;

const makeSearchBookingUrl = (checkin, checkout) =>
    `https://www.booking.com/searchresults.it.html?ss=Madrid&dest_id=-390625&dest_type=city&checkin=${checkin}&checkout=${checkout}&group_adults=6&group_children=0&no_rooms=1&selected_currency=EUR&nflt=review_score%3D80`;

const makeSearchAirbnbUrl = (checkin, checkout) =>
    `https://www.airbnb.it/s/Madrid--Spagna/homes?checkin=${checkin}&checkout=${checkout}&adults=6`;

export const datePeriods = [
    // =========================================================================
    // OPZIONE 2: VEN 19 – LUN 22 MARZO 2027 (SAN JOSÉ • PRE-PASQUA)
    // =========================================================================
    {
        id: '19-22',
        shortLabel: '19–22 Mar (Ven–Lun)',
        label: 'Ven 19 – Lun 22 Marzo 2027',
        tag: '💰 Pre-Pasqua (San José)',
        colorTheme: 'emerald',
        daysPattern: 'fri-mon',
        checkin: '2027-03-19',
        checkout: '2027-03-22',
        checkinLabel: 'Ven 19/03',
        checkoutLabel: 'Lun 22/03',
        workdaysOffItaly: '2 giorni di ferie (Ven 19 + Lun 22)',
        workdaysCount: 2,
        directAirlinesCount: 3,
        directAirlinesNote: 'Tutte e 3 attive (Ryanair 2 voli/g + Wizz Air + Iberia)',
        calendarContext: 'Ven 19/03 a Madrid è San José (festa regionale) e Dom 21 è la Domenica delle Palme; in Italia nessun ponte. Niente cambio dell’ora.',
        pros: [
            'Andata Ryanair 20:25 a 91€ (17 dicembre)',
            'El Jardín del Ángel 759€ (cancellazione gratuita) o Copla Liria 935€ per 6',
            'Niente cambio ora legale e meno code che a Pasqua'
        ],
        cons: [
            'Ritorno Ryanair del 22: 72€ solo fino a 3 posti, per 6 nessun prezzo disponibile',
            '2 giorni di ferie (Lun 22 non è festivo)',
            'Plenora non ha appartamenti per 6: sostituito da Apartment in the Centre'
        ],
        bookingSearchUrl: makeSearchBookingUrl('2027-03-19', '2027-03-22'),
        airbnbSearchUrl: makeSearchAirbnbUrl('2027-03-19', '2027-03-22'),
        flights: [
            {
                id: 'p19-w6',
                recommended: true,
                airline: 'Wizz Air',
                flightCode: 'Wizz Air • NAP → MAD T1',
                direct: true,
                stopsLabel: 'Diretto (2h 50m)',
                departureDate: 'Ven 19 Marzo',
                returnDate: 'Lun 22 Marzo',
                departureTime: '16:25 – 19:15',
                returnTime: '17:25 – 20:00',
                priceBackpack: 123,
                priceTrolley: 178,
                tag: '💸 Il più economico (123€ A/R)',
                verifiedLive: true,
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20MAD%20from%20NAP%20on%202027-03-19%20through%202027-03-22&curr=EUR&hl=it',
                baggageNoteBackpack: 'Prezzo A/R Google Voli (9 dicembre 2026). Solo borsa piccola 40×30×20 cm sotto il sedile',
                baggageNoteTrolley: 'Wizz Priority con trolley 10 kg (supplemento ~30€/tratta)',
                returnOptions: [
                    {
                        id: 'p19-w6-r1',
                        time: '17:25 – 20:00',
                        airline: 'Ryanair',
                        route: 'Diretto • MAD T1 • biglietti separati',
                        priceBackpack: 123,
                        priceTrolley: 178,
                        separateTickets: true
                    },
                    {
                        id: 'p19-w6-r2',
                        time: '20:00 – 22:35',
                        airline: 'Wizz Air',
                        route: 'Diretto • MAD T1',
                        priceBackpack: 175,
                        priceTrolley: 235,
                        separateTickets: false
                    },
                    {
                        id: 'p19-w6-r3',
                        time: '19:55 – 22:30',
                        airline: 'Iberia',
                        route: 'Diretto • MAD T4 • biglietti separati',
                        priceBackpack: 238,
                        priceTrolley: 268,
                        separateTickets: true
                    },
                    {
                        id: 'p19-w6-r4',
                        time: '11:45 – 14:20',
                        airline: 'Iberia',
                        route: 'Diretto • MAD T4 • biglietti separati',
                        priceBackpack: 251,
                        priceTrolley: 281,
                        separateTickets: true
                    }
                ]
            },
            {
                id: 'p19-fr-eve',
                recommended: false,
                airline: 'Ryanair (Sera)',
                flightCode: 'Ryanair • NAP → MAD T1',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureDate: 'Ven 19 Marzo',
                returnDate: 'Lun 22 Marzo',
                departureTime: '20:25 – 23:10',
                returnTime: '17:25 – 20:00',
                priceBackpack: 163,
                priceTrolley: 213,
                tag: '⚠️ Ritorno Ryanair: prezzo visto solo per 3 posti su 6',
                verifiedLive: true,
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20MAD%20from%20NAP%20on%202027-03-19%20through%202027-03-22&curr=EUR&hl=it',
                baggageNoteBackpack: 'Prezzo A/R Google Voli (9 dicembre 2026). Solo borsa piccola 40×20×25 cm sotto il sedile',
                baggageNoteTrolley: 'Priority + trolley 10 kg in cabina (supplemento ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'p19-fr-eve-r1',
                        time: '17:25 – 20:00',
                        airline: 'Ryanair',
                        route: 'Diretto • MAD T1',
                        priceBackpack: 163,
                        priceTrolley: 213,
                        separateTickets: false
                    },
                    {
                        id: 'p19-fr-eve-r2',
                        time: '20:00 – 22:35',
                        airline: 'Wizz Air',
                        route: 'Diretto • MAD T1 • biglietti separati',
                        priceBackpack: 218,
                        priceTrolley: 273,
                        separateTickets: true
                    },
                    {
                        id: 'p19-fr-eve-r3',
                        time: '19:55 – 22:30',
                        airline: 'Iberia',
                        route: 'Diretto • MAD T4 • biglietti separati',
                        priceBackpack: 281,
                        priceTrolley: 306,
                        separateTickets: true
                    },
                    {
                        id: 'p19-fr-eve-r4',
                        time: '11:45 – 14:20',
                        airline: 'Iberia',
                        route: 'Diretto • MAD T4 • biglietti separati',
                        priceBackpack: 294,
                        priceTrolley: 319,
                        separateTickets: true
                    }
                ]
            },
            {
                id: 'p19-fr-morn',
                recommended: false,
                airline: 'Ryanair (Mattina)',
                flightCode: 'Ryanair • NAP → MAD T1',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureDate: 'Ven 19 Marzo',
                returnDate: 'Lun 22 Marzo',
                departureTime: '09:05 – 11:50',
                returnTime: '17:25 – 20:00',
                priceBackpack: 186,
                priceTrolley: 236,
                tag: 'Venerdì pieno (arrivo 11:50)',
                verifiedLive: true,
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20MAD%20from%20NAP%20on%202027-03-19%20through%202027-03-22&curr=EUR&hl=it',
                baggageNoteBackpack: 'Prezzo A/R Google Voli (9 dicembre 2026). Solo borsa piccola 40×20×25 cm sotto il sedile',
                baggageNoteTrolley: 'Priority + trolley 10 kg in cabina (supplemento ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'p19-fr-morn-r1',
                        time: '17:25 – 20:00',
                        airline: 'Ryanair',
                        route: 'Diretto • MAD T1',
                        priceBackpack: 186,
                        priceTrolley: 236,
                        separateTickets: false
                    },
                    {
                        id: 'p19-fr-morn-r2',
                        time: '20:00 – 22:35',
                        airline: 'Wizz Air',
                        route: 'Diretto • MAD T1 • biglietti separati',
                        priceBackpack: 238,
                        priceTrolley: 293,
                        separateTickets: true
                    },
                    {
                        id: 'p19-fr-morn-r3',
                        time: '19:55 – 22:30',
                        airline: 'Iberia',
                        route: 'Diretto • MAD T4 • biglietti separati',
                        priceBackpack: 301,
                        priceTrolley: 326,
                        separateTickets: true
                    },
                    {
                        id: 'p19-fr-morn-r4',
                        time: '11:45 – 14:20',
                        airline: 'Iberia',
                        route: 'Diretto • MAD T4 • biglietti separati',
                        priceBackpack: 314,
                        priceTrolley: 339,
                        separateTickets: true
                    }
                ]
            }
        ],
        accommodations: [
            {
                ...BASE_STAYS.copla,
                recommended: true,
                priceTotal: 935,
                pricePerPerson: 156,
                link: makeBookingUrl(BASE_STAYS.copla.slug, '2027-03-19', '2027-03-22'),
                verifiedOn: '17 dicembre 2026',
                isEstimate: false,
                priceNote: 'Verificato su Booking.com il 17 dicembre 2026 per 6 adulti, 3 notti: non rimborsabile 935€.',
                prices: {
                    genius: {
                        free: null,
                        nr: 935
                    },
                    public: {
                        free: null,
                        nr: 935
                    }
                }
            },
            {
                ...BASE_STAYS.centralSuites,
                recommended: false,
                priceTotal: 808,
                pricePerPerson: 135,
                link: makeBookingUrl(BASE_STAYS.centralSuites.slug, '2027-03-19', '2027-03-22'),
                verifiedOn: '9 dicembre 2026',
                isEstimate: false,
                priceNote: 'Prezzo del 9 dicembre 2026, NON ricontrollato il 17 (il connettore Booking non lo trova): verifica sul link.',
                prices: {
                    genius: {
                        free: 729,
                        nr: null
                    },
                    public: {
                        free: 808,
                        nr: null
                    }
                }
            },
            {
                ...BASE_STAYS.jardin,
                recommended: false,
                priceTotal: 759,
                pricePerPerson: 126,
                link: makeBookingUrl(BASE_STAYS.jardin.slug, '2027-03-19', '2027-03-22'),
                verifiedOn: '17 dicembre 2026',
                isEstimate: false,
                priceNote: 'Verificato su Booking.com il 17 dicembre 2026 per 6 adulti, 3 notti: cancellazione gratuita 759€.',
                prices: {
                    genius: {
                        free: 759,
                        nr: null
                    },
                    public: {
                        free: 759,
                        nr: null
                    }
                }
            }
        ]
    },

    // =========================================================================
    // OPZIONE 3: VEN 26 – LUN 29 MARZO 2027 (PASQUA CLASSICA VEN–LUN)
    // =========================================================================
    {
        id: '26-29',
        shortLabel: '26–29 Mar (Pasqua Ven–Lun)',
        label: 'Ven 26 – Lun 29 Marzo 2027',
        tag: '🏆 Pasqua Classica (1 solo giorno ferie)',
        colorTheme: 'indigo',
        daysPattern: 'fri-mon-easter',
        checkin: '2027-03-26',
        checkout: '2027-03-29',
        checkinLabel: 'Ven 26/03',
        checkoutLabel: 'Lun 29/03',
        workdaysOffItaly: '1 solo giorno di ferie (Lun 29 è Pasquetta!)',
        workdaysCount: 1,
        directAirlinesCount: 3,
        directAirlinesNote: 'Tutte e 3 attive (Wizz Air + Ryanair + Iberia)',
        calendarContext: 'Weekend di Pasqua (Semana Santa): processioni del Venerdì Santo, Tamborrada domenica in Plaza Mayor; Lunedì 29 a Madrid è feriale con negozi aperti.',
        pros: [
            '1 solo giorno di ferie (mezzo se partite ven pomeriggio/sera)',
            'Wizz Air sia all’andata (16:25) sia al ritorno serale (20:00)',
            'Tutti e 3 gli alloggi originali disponibili per 6'
        ],
        cons: [
            'Tariffe di alta stagione: voli da 205€ A/R',
            'Notte Sab 27 → Dom 28 scatta l’ora legale (1 ora di sonno in meno)'
        ],
        bookingSearchUrl: makeSearchBookingUrl('2027-03-26', '2027-03-29'),
        airbnbSearchUrl: makeSearchAirbnbUrl('2027-03-26', '2027-03-29'),
        flights: [
            {
                id: 'mad-w6',
                recommended: true,
                airline: 'Wizz Air',
                flightCode: 'Wizz Air • NAP → MAD T1',
                direct: true,
                stopsLabel: 'Diretto (2h 50m)',
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                departureTime: '16:25 – 19:15',
                returnTime: '20:00 – 22:35',
                priceBackpack: 215,
                priceTrolley: 275,
                tag: '⭐ Consigliato: arrivo ven sera + lun pieno',
                verifiedLive: true,
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20MAD%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Prezzo A/R Google Voli (9 dicembre 2026). Solo borsa piccola 40×30×20 cm sotto il sedile',
                baggageNoteTrolley: 'Wizz Priority con trolley 10 kg (supplemento ~30€/tratta)',
                returnOptions: [
                    {
                        id: 'mad-w6-r1',
                        time: '20:00 – 22:35',
                        airline: 'Wizz Air',
                        route: 'Diretto • MAD T1',
                        priceBackpack: 215,
                        priceTrolley: 275,
                        separateTickets: false
                    },
                    {
                        id: 'mad-w6-r2',
                        time: '12:50 – 15:25',
                        airline: 'Ryanair',
                        route: 'Diretto • MAD T1 • biglietti separati',
                        priceBackpack: 244,
                        priceTrolley: 299,
                        separateTickets: true
                    },
                    {
                        id: 'mad-w6-r3',
                        time: '11:30 – 14:05',
                        airline: 'Iberia Express',
                        route: 'Diretto • MAD T4 • biglietti separati',
                        priceBackpack: 260,
                        priceTrolley: 290,
                        separateTickets: true
                    },
                    {
                        id: 'mad-w6-r4',
                        time: '20:15 – 22:45',
                        airline: 'Iberia Express',
                        route: 'Diretto • MAD T4 • biglietti separati',
                        priceBackpack: 319,
                        priceTrolley: 349,
                        separateTickets: true
                    }
                ]
            },
            {
                id: 'mad-fr',
                recommended: false,
                airline: 'Ryanair',
                flightCode: 'Ryanair • NAP → MAD T1',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                departureTime: '20:25 – 23:10',
                returnTime: '20:00 – 22:35',
                priceBackpack: 205,
                priceTrolley: 260,
                tag: 'Il più economico di Pasqua',
                verifiedLive: true,
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20MAD%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Prezzo A/R Google Voli (9 dicembre 2026). Solo borsa piccola 40×20×25 cm sotto il sedile',
                baggageNoteTrolley: 'Priority + trolley 10 kg in cabina (supplemento ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'mad-fr-r1',
                        time: '20:00 – 22:35',
                        airline: 'Wizz Air',
                        route: 'Diretto • MAD T1 • biglietti separati',
                        priceBackpack: 205,
                        priceTrolley: 260,
                        separateTickets: true
                    },
                    {
                        id: 'mad-fr-r2',
                        time: '12:50 – 15:25',
                        airline: 'Ryanair',
                        route: 'Diretto • MAD T1',
                        priceBackpack: 262,
                        priceTrolley: 312,
                        separateTickets: false
                    },
                    {
                        id: 'mad-fr-r3',
                        time: '11:30 – 14:05',
                        airline: 'Iberia Express',
                        route: 'Diretto • MAD T4 • biglietti separati',
                        priceBackpack: 250,
                        priceTrolley: 275,
                        separateTickets: true
                    },
                    {
                        id: 'mad-fr-r4',
                        time: '20:15 – 22:45',
                        airline: 'Iberia Express',
                        route: 'Diretto • MAD T4 • biglietti separati',
                        priceBackpack: 309,
                        priceTrolley: 334,
                        separateTickets: true
                    }
                ]
            },
            {
                id: 'mad-ib',
                recommended: false,
                airline: 'Iberia',
                flightCode: 'Iberia • NAP → MAD T4',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                departureTime: '06:00 – 08:45',
                returnTime: '20:00 – 22:35',
                priceBackpack: 261,
                priceTrolley: 291,
                tag: 'Venerdì pieno a Madrid (arrivo 08:45)',
                verifiedLive: true,
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20MAD%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Prezzo A/R Google Voli (9 dicembre 2026). Bagaglio a mano Iberia di norma incluso anche nella tariffa base',
                baggageNoteTrolley: 'Bagaglio a mano Iberia incluso nella tariffa (verificare la tariffa scelta)',
                returnOptions: [
                    {
                        id: 'mad-ib-r1',
                        time: '20:00 – 22:35',
                        airline: 'Wizz Air',
                        route: 'Diretto • MAD T1 • biglietti separati',
                        priceBackpack: 261,
                        priceTrolley: 291,
                        separateTickets: true
                    },
                    {
                        id: 'mad-ib-r2',
                        time: '11:30 – 14:05',
                        airline: 'Iberia',
                        route: 'Diretto • MAD T4',
                        priceBackpack: 288,
                        priceTrolley: 288,
                        separateTickets: false
                    },
                    {
                        id: 'mad-ib-r3',
                        time: '12:50 – 15:25',
                        airline: 'Ryanair',
                        route: 'Diretto • MAD T1 • biglietti separati',
                        priceBackpack: 290,
                        priceTrolley: 315,
                        separateTickets: true
                    },
                    {
                        id: 'mad-ib-r4',
                        time: '20:15 – 22:45',
                        airline: 'Iberia',
                        route: 'Diretto • MAD T4',
                        priceBackpack: 343,
                        priceTrolley: 343,
                        separateTickets: false
                    }
                ]
            }
        ],
        accommodations: [
            {
                ...BASE_STAYS.copla,
                recommended: true,
                priceTotal: 979,
                pricePerPerson: 163,
                link: makeBookingUrl(BASE_STAYS.copla.slug, '2027-03-26', '2027-03-29'),
                verifiedOn: '17 dicembre 2026',
                isEstimate: false,
                priceNote: 'Verificato su Booking.com il 17 dicembre 2026 per 6 adulti, 3 notti: non rimborsabile 979€.',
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
                ...BASE_STAYS.plenora,
                recommended: false,
                priceTotal: 833,
                pricePerPerson: 139,
                link: makeBookingUrl(BASE_STAYS.plenora.slug, '2027-03-26', '2027-03-29'),
                verifiedOn: '17 dicembre 2026',
                isEstimate: false,
                priceNote: 'Verificato su Booking.com il 17 dicembre 2026 per 6 adulti, 3 notti: cancellazione gratuita 912€ • non rimborsabile 833€.',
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
                ...BASE_STAYS.jardin,
                recommended: false,
                priceTotal: 880,
                pricePerPerson: 147,
                link: makeBookingUrl(BASE_STAYS.jardin.slug, '2027-03-26', '2027-03-29'),
                verifiedOn: '17 dicembre 2026',
                isEstimate: false,
                priceNote: 'Verificato su Booking.com il 17 dicembre 2026 per 6 adulti, 3 notti: cancellazione gratuita 880€.',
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
    },

    // =========================================================================
    // OPZIONE 4: SAB 27 – MAR 30 MARZO 2027 (PASQUA SAB–MAR)
    // =========================================================================
    {
        id: '27-30',
        shortLabel: '27–30 Mar (Sab–Mar)',
        label: 'Sab 27 – Mar 30 Marzo 2027',
        tag: '🗓️ Zero Ferie Venerdì (Sab→Mar)',
        colorTheme: 'cyan',
        daysPattern: 'sat-tue-easter',
        checkin: '2027-03-27',
        checkout: '2027-03-30',
        checkinLabel: 'Sab 27/03',
        checkoutLabel: 'Mar 30/03',
        workdaysOffItaly: '1 solo giorno di ferie (Mar 30 • Ven 26 libero!)',
        workdaysCount: 1,
        directAirlinesCount: 2,
        directAirlinesNote: 'Solo Ryanair + Iberia (Wizz Air non vola sabato e martedì)',
        calendarContext: 'Utile se venerdì 26 lavorate: partenza sabato mattina, Pasqua e Pasquetta intere a Madrid, rientro martedì.',
        pros: [
            'Zero ferie venerdì (serve solo martedì 30)',
            'Alloggi più economici di Pasqua: El Jardín del Ángel 671€, Plenora 690€ per 6',
            'Ryanair sabato 08:45 → arrivo 11:30'
        ],
        cons: [
            'Ritorno Ryanair del 30: 96€ solo fino a 3 posti, per 6 nessun prezzo disponibile (totale 239€ da confermare)',
            'Wizz Air non opera sabato e martedì; il 2° Ryanair sabato 16:15 costa 596€ A/R'
        ],
        bookingSearchUrl: makeSearchBookingUrl('2027-03-27', '2027-03-30'),
        airbnbSearchUrl: makeSearchAirbnbUrl('2027-03-27', '2027-03-30'),
        flights: [
            {
                id: 'p27-fr-morn',
                recommended: true,
                airline: 'Ryanair (Sabato Mattina)',
                flightCode: 'Ryanair • NAP → MAD T1',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureDate: 'Sab 27 Marzo',
                returnDate: 'Mar 30 Marzo',
                departureTime: '08:45 – 11:30',
                returnTime: '14:00 – 16:35',
                priceBackpack: 239,
                priceTrolley: 289,
                tag: '⚠️ Ritorno Ryanair: prezzo visto solo per 3 posti su 6',
                verifiedLive: true,
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=6&dateOut=2027-03-27&dateIn=2027-03-30&originIata=NAP&destinationIata=MAD',
                baggageNoteBackpack: 'Prezzo A/R Google Voli (9 dicembre 2026). Solo borsa piccola 40×20×25 cm sotto il sedile',
                baggageNoteTrolley: 'Priority + trolley 10 kg in cabina (supplemento ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'p27-fr-morn-r1',
                        time: '14:00 – 16:35',
                        airline: 'Ryanair',
                        route: 'Diretto • MAD T1',
                        priceBackpack: 239,
                        priceTrolley: 289,
                        separateTickets: false
                    }
                ]
            },
            {
                id: 'p27-ib-morn',
                recommended: false,
                airline: 'Iberia (Sabato Alba)',
                flightCode: 'Iberia • NAP → MAD T4',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureDate: 'Sab 27 Marzo',
                returnDate: 'Mar 30 Marzo',
                departureTime: '06:00 – 08:45',
                returnTime: '11:30 – 14:05',
                priceBackpack: 393,
                priceTrolley: 393,
                tag: 'Sabato intero dalle 08:45 (T4)',
                verifiedLive: true,
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20MAD%20from%20NAP%20on%202027-03-27%20through%202027-03-30&curr=EUR&hl=it',
                baggageNoteBackpack: 'Prezzo A/R Google Voli (9 dicembre 2026). Bagaglio a mano Iberia di norma incluso anche nella tariffa base',
                baggageNoteTrolley: 'Bagaglio a mano Iberia incluso nella tariffa (verificare la tariffa scelta)',
                returnOptions: [
                    {
                        id: 'p27-ib-morn-r1',
                        time: '11:30 – 14:05',
                        airline: 'Iberia',
                        route: 'Diretto • MAD T4',
                        priceBackpack: 393,
                        priceTrolley: 393,
                        separateTickets: false
                    },
                    {
                        id: 'p27-ib-morn-r2',
                        time: '20:15 – 22:45',
                        airline: 'Iberia',
                        route: 'Diretto • MAD T4',
                        priceBackpack: 393,
                        priceTrolley: 393,
                        separateTickets: false
                    }
                ]
            },
            {
                id: 'p27-fr-aft',
                recommended: false,
                airline: 'Ryanair (Sabato Pomeriggio)',
                flightCode: 'Ryanair • NAP → MAD T1',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureDate: 'Sab 27 Marzo',
                returnDate: 'Mar 30 Marzo',
                departureTime: '16:15 – 19:00',
                returnTime: '14:00 – 16:35',
                priceBackpack: 596,
                priceTrolley: 646,
                tag: '⚠️ Ritorno Ryanair: prezzo visto solo per 3 posti su 6',
                verifiedLive: true,
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=6&dateOut=2027-03-27&dateIn=2027-03-30&originIata=NAP&destinationIata=MAD',
                baggageNoteBackpack: 'Prezzo A/R Google Voli (9 dicembre 2026). Solo borsa piccola 40×20×25 cm sotto il sedile',
                baggageNoteTrolley: 'Priority + trolley 10 kg in cabina (supplemento ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'p27-fr-aft-r1',
                        time: '14:00 – 16:35',
                        airline: 'Ryanair',
                        route: 'Diretto • MAD T1',
                        priceBackpack: 596,
                        priceTrolley: 646,
                        separateTickets: false
                    }
                ]
            }
        ],
        accommodations: [
            {
                ...BASE_STAYS.copla,
                recommended: true,
                priceTotal: 868,
                pricePerPerson: 145,
                link: makeBookingUrl(BASE_STAYS.copla.slug, '2027-03-27', '2027-03-30'),
                verifiedOn: '17 dicembre 2026',
                isEstimate: false,
                priceNote: 'Verificato su Booking.com il 17 dicembre 2026 per 6 adulti, 3 notti: non rimborsabile 868€.',
                prices: {
                    genius: {
                        free: null,
                        nr: 868
                    },
                    public: {
                        free: null,
                        nr: 868
                    }
                }
            },
            {
                ...BASE_STAYS.plenora,
                recommended: false,
                priceTotal: 690,
                pricePerPerson: 115,
                link: makeBookingUrl(BASE_STAYS.plenora.slug, '2027-03-27', '2027-03-30'),
                verifiedOn: '17 dicembre 2026',
                isEstimate: false,
                priceNote: 'Verificato su Booking.com il 17 dicembre 2026 per 6 adulti, 3 notti: cancellazione gratuita 753€ • non rimborsabile 690€.',
                prices: {
                    genius: {
                        free: 753,
                        nr: 690
                    },
                    public: {
                        free: 753,
                        nr: 690
                    }
                }
            },
            {
                ...BASE_STAYS.jardin,
                recommended: false,
                priceTotal: 671,
                pricePerPerson: 112,
                link: makeBookingUrl(BASE_STAYS.jardin.slug, '2027-03-27', '2027-03-30'),
                verifiedOn: '17 dicembre 2026',
                isEstimate: false,
                priceNote: 'Verificato su Booking.com il 17 dicembre 2026 per 6 adulti, 3 notti: cancellazione gratuita 671€.',
                prices: {
                    genius: {
                        free: 671,
                        nr: null
                    },
                    public: {
                        free: 671,
                        nr: null
                    }
                }
            }
        ]
    }
];

export const travelData = {
    meta: tripMeta,
    madrid: madridBase,
    periods: datePeriods
};

export default travelData;
