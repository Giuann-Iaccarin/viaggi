// Prezzi verificati il 7 dicembre 2026 su Booking.com e Google Voli (26–29 marzo 2027, 6 adulti).
// Gli alloggi rispettano i criteri in ./selection.js
export const tripMeta = {
    title: 'Preventivi Weekend Lungo • Marzo 2027',
    subtitle: 'Partenza da Napoli (NAP) • Gruppo di 6 Persone • Volo + Casa/Hotel (No Ostelli)',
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
        badge: '🏆 #1 Voli diretti + centro',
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
        description: '3 voli diretti da Napoli e appartamenti affidabili vicino al centro.',
        whyChoose: 'Unica meta con 3 voli diretti e alloggi affidabili sotto i 150€ a testa.',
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
    },
    {
        id: 'lisbona',
        name: 'Lisbona',
        country: 'Portogallo',
        flag: '🇵🇹',
        airportCode: 'LIS',
        rank: 2,
        badge: '🥈 #2 Alloggi più economici',
        valueScore: 9.1,
        proximityScore: '9.8/10 • A 150m da Piazza Rossio / Restauradores',
        weatherMarch: '19°C / 11°C • Mite e luminosa sull’oceano',
        transferEstimatePerPerson: 8,
        heroImage: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1200&q=80'
        ],
        description: 'Nessun volo diretto (1 scalo), ma gli appartamenti più economici, tra Chiado e Bairro Alto.',
        whyChoose: 'Alloggi più economici, in pieno centro. Contro: nessun volo diretto.',
        airportTransfer: 'Aeroporto a circa 7 km dal centro: metro linea rossa + verde (~2€ a tratta) oppure 2 Uber/Bolt (~15–20€ a auto a tratta).',
        nightlife: {
            rating: 'Molto vivace',
            description: 'Bairro Alto pieno di locali con musica e drink all’aperto, Pink Street a Cais do Sodré e club sul fiume Tago.'
        },
        highlights: [
            {
                name: 'Baixa, Rossio & Praça do Comércio',
                description: 'Il cuore monumentale sul fiume Tago, piatto e comodissimo a piedi'
            },
            {
                name: 'Alfama & Tram 28',
                description: 'Vicoli storici, Fado, Castello di São Jorge e terrazze panoramiche'
            },
            {
                name: 'Chiado & Bairro Alto',
                description: 'Caffè storici di giorno, epicentro della vita notturna la sera'
            },
            {
                name: 'Belém & Pastéis',
                description: 'Torre di Belém, Monastero dos Jerónimos e i celebri pastéis caldi'
            }
        ],
        attractions: [
            {
                name: 'Torre di Belém',
                category: 'Icona UNESCO',
                ticket: '~12€ (esterno e giardini gratis)',
                duration: '1h • Quartiere Belém',
                description: 'La fortezza manuelina del XVI secolo costruita direttamente sulle acque del fiume Tago, simbolo dell’epoca delle grandi esplorazioni portoghesi.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Torre_Bel%C3%A9m_April_2009-4a.jpg/960px-Torre_Bel%C3%A9m_April_2009-4a.jpg'
            },
            {
                name: 'Monastero dos Jerónimos & Pastéis de Belém',
                category: 'Capolavoro UNESCO',
                ticket: '~12€ (Chiesa gratuita!)',
                duration: '1h 30m • Belém',
                description: 'Chiostro gotico-manuelino mozzafiato dove riposa Vasco da Gama; proprio accanto c’è l’Antiga Confeitaria per i Pastéis de Belém originali sfornati caldi.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/1502_legte_K%C3%B6nig_Manuel_I._den_Grundstein_f%C3%BCr_das_Hieronymus_Kloster_in_Lissabon._06.jpg/960px-1502_legte_K%C3%B6nig_Manuel_I._den_Grundstein_f%C3%BCr_das_Hieronymus_Kloster_in_Lissabon._06.jpg'
            },
            {
                name: 'Castello di São Jorge',
                category: 'Panorama Top',
                ticket: '~15€',
                duration: '1h 30m • 15 min a piedi da Rossio',
                description: 'Domina Lisbona dall’alto della collina più antica: camminamenti sulle mura medievali, pavoni nei cortili e vista a 360° sui tetti rossi e sul Ponte 25 de Abril.',
                image: 'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&fit=crop&w=1000&q=80'
            },
            {
                name: 'Praça do Comércio & Arco da Rua Augusta',
                category: 'Cuore Monumentale',
                ticket: 'Piazza gratis (Arco panoramico ~3,50€)',
                duration: '1h • 8 min a piedi',
                description: 'Una delle piazze più scenografiche d’Europa, aperta direttamente sull’estuario del Tago con i suoi portici gialli e l’arco trionfale.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Aerial_view_of_Pra%C3%A7a_do_Com%C3%A9rcio_and_Baixa_Pombalina_%28cropped_and_retouched%29.jpg/960px-Aerial_view_of_Pra%C3%A7a_do_Com%C3%A9rcio_and_Baixa_Pombalina_%28cropped_and_retouched%29.jpg'
            },
            {
                name: 'Alfama, Miradouro Santa Luzia & Tram 28',
                category: 'Quartiere Storico',
                ticket: 'Gratis (Tram 28 ~3,10€)',
                duration: '2h • Centro Storico',
                description: 'Dedalo di vicoli arabi, azulejos colorati, terrazze panoramiche sul fiume, taverne di Fado e lo storico tram giallo che si arrampica tra le salite.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Lisbon_alfalma.jpg/960px-Lisbon_alfalma.jpg'
            },
            {
                name: 'Elevador de Santa Justa & Convento do Carmo',
                category: 'Icona Storica',
                ticket: 'Belvedere superiore accessibile gratis dal Carmo!',
                duration: '1h • 4 min da Rossio',
                description: 'Ascensore neogotico in ferro battuto del 1902 che collega la Baixa alle suggestive navate a cielo aperto del Convento do Carmo.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Elevador_de_Santa_Justa_from_Rua_de_Santa_Justa.jpg/960px-Elevador_de_Santa_Justa_from_Rua_de_Santa_Justa.jpg'
            }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Lisbona&dest_id=-2167973&dest_type=city&checkin=2027-03-26&checkout=2027-03-29&group_adults=6&group_children=0&no_rooms=1&selected_currency=EUR&nflt=review_score%3D80',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Lisbona--Portogallo/homes?checkin=2027-03-26&checkout=2027-03-29&adults=6',
        flights: [
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '05:55 – 18:40',
                recommended: true,
                id: 'lis-lx',
                airline: 'SWISS',
                flightCode: 'NAP ⇄ LIS',
                direct: false,
                stopsLabel: '1 scalo ZRH (5h 30m)',
                departureTime: '10:05 – 14:35',
                priceBackpack: 250,
                priceTrolley: 250,
                tag: 'Scalo breve (45 min)',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20LIS%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Borsa personale + trolley 8 kg di solito inclusi nella tariffa Light (verificare)',
                baggageNoteTrolley: 'Trolley 8 kg di solito incluso nella tariffa base (verificare)',
                returnOptions: [
                    {
                        id: 'lis-lx-r1',
                        time: '05:55 – 18:40',
                        airline: 'SWISS',
                        route: '1 scalo ZRH (attesa 7h)',
                        priceBackpack: 250,
                        priceTrolley: 250,
                        separateTickets: false
                    },
                    {
                        id: 'lis-lx-r2',
                        time: '12:35 – 22:40',
                        airline: 'Lufthansa',
                        route: '1 scalo FRA (4h)',
                        priceBackpack: 279,
                        priceTrolley: 279,
                        separateTickets: false
                    },
                    {
                        id: 'lis-lx-r3',
                        time: '05:55 – 14:05',
                        airline: 'SWISS / Edelweiss',
                        route: '1 scalo ZRH (2h 30m)',
                        priceBackpack: 280,
                        priceTrolley: 280,
                        separateTickets: false
                    },
                    {
                        id: 'lis-lx-r4',
                        time: '12:05 – 18:40',
                        airline: 'SWISS',
                        route: '1 scalo ZRH (1h)',
                        priceBackpack: 362,
                        priceTrolley: 362,
                        separateTickets: false
                    }
                ]
            },
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '05:55 – 18:40',
                recommended: false,
                id: 'lis-lh',
                airline: 'Lufthansa',
                flightCode: 'NAP ⇄ LIS',
                direct: false,
                stopsLabel: '1 scalo MUC (5h 55m)',
                departureTime: '18:35 – 23:30',
                priceBackpack: 270,
                priceTrolley: 270,
                tag: 'Per chi lavora venerdì',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20LIS%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Borsa personale + trolley 8 kg di solito inclusi nella tariffa Light (verificare)',
                baggageNoteTrolley: 'Trolley 8 kg di solito incluso nella tariffa base (verificare)',
                returnOptions: [
                    {
                        id: 'lis-lh-r1',
                        time: '05:55 – 18:40',
                        airline: 'SWISS',
                        route: '1 scalo ZRH (attesa 7h)',
                        priceBackpack: 270,
                        priceTrolley: 270,
                        separateTickets: false
                    },
                    {
                        id: 'lis-lh-r2',
                        time: '07:25 – 22:40',
                        airline: 'Lufthansa',
                        route: '1 scalo FRA (attesa 9h)',
                        priceBackpack: 279,
                        priceTrolley: 279,
                        separateTickets: false
                    },
                    {
                        id: 'lis-lh-r3',
                        time: '12:35 – 22:40',
                        airline: 'Lufthansa',
                        route: '1 scalo FRA (4h)',
                        priceBackpack: 300,
                        priceTrolley: 300,
                        separateTickets: false
                    },
                    {
                        id: 'lis-lh-r4',
                        time: '05:55 – 14:05',
                        airline: 'SWISS / Edelweiss',
                        route: '1 scalo ZRH (2h 30m)',
                        priceBackpack: 300,
                        priceTrolley: 300,
                        separateTickets: false
                    },
                    {
                        id: 'lis-lh-r5',
                        time: '12:05 – 18:40',
                        airline: 'SWISS',
                        route: '1 scalo ZRH (1h)',
                        priceBackpack: 382,
                        priceTrolley: 382,
                        separateTickets: false
                    }
                ]
            },
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '05:55 – 18:40',
                recommended: false,
                id: 'lis-az',
                airline: 'ITA + SWISS',
                flightCode: 'NAP ⇄ LIS',
                direct: false,
                stopsLabel: '2 scali FCO/ZRH (9h 05m)',
                departureTime: '06:30 – 14:35',
                priceBackpack: 235,
                priceTrolley: 235,
                tag: 'Il più economico, ma 2 scali',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20LIS%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Borsa personale + trolley 8 kg di solito inclusi nella tariffa Light (verificare)',
                baggageNoteTrolley: 'Trolley 8 kg di solito incluso nella tariffa base (verificare)',
                returnOptions: [
                    {
                        id: 'lis-az-r1',
                        time: '05:55 – 18:40',
                        airline: 'SWISS',
                        route: '1 scalo ZRH (attesa 7h)',
                        priceBackpack: 235,
                        priceTrolley: 235,
                        separateTickets: false
                    },
                    {
                        id: 'lis-az-r2',
                        time: '07:25 – 22:40',
                        airline: 'Lufthansa',
                        route: '1 scalo FRA (attesa 9h)',
                        priceBackpack: 243,
                        priceTrolley: 243,
                        separateTickets: false
                    },
                    {
                        id: 'lis-az-r3',
                        time: '05:55 – 14:05',
                        airline: 'SWISS / Edelweiss',
                        route: '1 scalo ZRH (2h 30m)',
                        priceBackpack: 273,
                        priceTrolley: 273,
                        separateTickets: false
                    },
                    {
                        id: 'lis-az-r4',
                        time: '12:35 – 22:40',
                        airline: 'Lufthansa',
                        route: '1 scalo FRA (4h)',
                        priceBackpack: 281,
                        priceTrolley: 281,
                        separateTickets: false
                    },
                    {
                        id: 'lis-az-r5',
                        time: '12:05 – 18:40',
                        airline: 'SWISS',
                        route: '1 scalo ZRH (1h)',
                        priceBackpack: 379,
                        priceTrolley: 379,
                        separateTickets: false
                    }
                ]
            }
        ],
        accommodations: [
            {
                platform: 'Booking.com',
                recommended: true,
                id: 'lis-fado',
                name: 'FADO Bairro Alto - SSs Apartments',
                type: 'Intero appartamento',
                category: 'house',
                zone: 'Bairro Alto • Rua do Norte 93',
                distanceFromCenter: '10 min a piedi da Rossio • 150 m dal Teatro Trindade',
                roomsConfig: 'Appartamento con cucina e salotto in edificio storico ristrutturato (senza ascensore)',
                priceTotal: 612,
                rating: '8.2/10 • 496 rec.',
                highlights: [
                    'Il più economico tra quelli verificati',
                    'Nel cuore della vita notturna di Lisbona',
                    'Senza ascensore'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/86547334.jpg?k=22b6cec7e0c20b058d9c6dcc13581143abe9fb0eef35a09a21a5c0fd12a47e21&o=&a=8132308',
                link: 'https://www.booking.com/hotel/pt/fado-in-bairro-alto.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-8a70a5d34219037b',
                pricePerPerson: 102,
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                reviewScore: 8.2,
                reviewCount: 496,
                lat: 38.712307,
                lon: -9.143734,
                verifiedOn: '7 dicembre 2026',
                prices: {
                    genius: {
                        free: 612,
                        nr: null
                    },
                    public: {
                        free: 612,
                        nr: null
                    }
                }
            },
            {
                platform: 'Booking.com',
                recommended: false,
                id: 'lis-fashion-chiado',
                name: 'Fashion Chiado - SSs Apartments',
                type: 'Intero appartamento',
                category: 'house',
                zone: 'Chiado / Baixa • Rua do Carmo 91 (zona pedonale)',
                distanceFromCenter: '100 m da Rossio • 200 m da metro Baixa-Chiado',
                roomsConfig: '1 camera matrimoniale + 2 camere con letti singoli • bagno + WC extra • cucina (senza ascensore)',
                priceTotal: 672,
                rating: '8.2/10 • 241 rec.',
                highlights: [
                    '3 camere separate: perfetto per 6',
                    'Posizione centralissima',
                    'Senza ascensore'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/41072193.jpg?k=274ae198fdd8f1a564287613e6670a38b4bfbf44fec4de381dc2472801be698e&o=&a=8132308',
                link: 'https://www.booking.com/hotel/pt/the-best-in-quot-fashion-quot-bairro-alto.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-8a70a5d34219037b',
                pricePerPerson: 112,
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                reviewScore: 8.2,
                reviewCount: 241,
                lat: 38.712701,
                lon: -9.139628,
                verifiedOn: '7 dicembre 2026',
                prices: {
                    genius: {
                        free: 672,
                        nr: null
                    },
                    public: {
                        free: 672,
                        nr: null
                    }
                }
            },
            {
                platform: 'Booking.com',
                recommended: false,
                id: 'lis-gat-rossio',
                name: 'Hotel Gat Rossio',
                type: 'Hotel 2★',
                category: 'hotel',
                zone: 'Restauradores / Rossio • Rua Jardim do Regedor 27',
                distanceFromCenter: '50 m dalla stazione Rossio',
                roomsConfig: 'Camere di design con bagno privato • reception 24h • ascensore',
                priceTotal: 1180,
                rating: '8.5/10 • 4718 rec.',
                highlights: [
                    'Unica opzione hotel',
                    'Reception 24h e ascensore',
                    'Molto più caro degli appartamenti'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/56454078.jpg?k=545267982008692b9faaefd6e41f20cfe2ccf1a3bb6e7a0c70c040eb761c8657&o=&a=8132308',
                link: 'https://www.booking.com/hotel/pt/gat-rossio.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-7b239505204b63dc',
                pricePerPerson: 197,
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                reviewScore: 8.5,
                reviewCount: 4718,
                lat: 38.715466,
                lon: -9.140569,
                verifiedOn: '7 dicembre 2026',
                prices: {
                    genius: {
                        free: 1248,
                        nr: 1128
                    },
                    public: {
                        free: 1303,
                        nr: 1180
                    }
                },
                bookingUnits: '3 camere matrimoniali'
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
        badge: '🥉 #3 Voli diretti',
        valueScore: 9,
        proximityScore: '9.8/10 • El Carmen / Plaza del Ayuntamiento',
        weatherMarch: '20°C / 10°C • Clima mediterraneo top',
        transferEstimatePerPerson: 10,
        heroImage: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1558642084-fd07fae5282e?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1562883676-8c7feb83f09b?auto=format&fit=crop&w=1200&q=80'
        ],
        description: '2 voli diretti e appartamenti affidabili a 15–20 minuti a piedi dal centro storico.',
        whyChoose: 'Voli diretti e appartamenti a 1–2 km dal centro.',
        airportTransfer: 'Metro Linee 3 o 5 diretta dall’aeroporto a Xàtiva / Colón in 20 minuti (~4,80€ a tratta, ~10€ A/R), oppure 2 taxi (~22€ × 2 = ~7€ a persona).',
        nightlife: {
            rating: 'Molto buona',
            description: 'Cocktail bar e piazzette storiche a El Carmen, locali trendy a Ruzafa e club spettacolari come Umbracle / Mya alla Città delle Arti.'
        },
        highlights: [
            {
                name: 'Ciutat Vella & El Carmen',
                description: 'Cattedrale, Lonja de la Seda, Mercato Centrale e vicoli pieni di locali'
            },
            {
                name: 'Ciudad de las Artes y las Ciencias',
                description: 'Il complesso futuristico di Calatrava raggiungibile in bici nei Giardini del Turia'
            },
            {
                name: 'Ruzafa',
                description: 'Il quartiere giovane e bohémien perfetto per cene di gruppo e tapas'
            },
            {
                name: 'Playa de la Malvarrosa',
                description: 'Ampia spiaggia cittadina ideale per paella vista mare a fine marzo'
            }
        ],
        attractions: [
            {
                name: 'Città delle Arti e delle Scienze & Oceanogràfic',
                category: 'Icona Futuristica',
                ticket: 'Passeggiata esterna gratis (Oceanogràfic ~36€)',
                duration: '2h 30m • Fine Giardini del Turia',
                description: 'L’iconico complesso avveniristico bianco sull’acqua firmato da Santiago Calatrava, con l’acquario più grande d’Europa e il club serale L’Umbracle.',
                image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1000&q=80'
            },
            {
                name: 'Lonja de la Seda (Borsa della Seta)',
                category: 'Patrimonio UNESCO',
                ticket: '2€ (Gratis la domenica!)',
                duration: '45m • 4 min dagli alloggi',
                description: 'Capolavoro del gotico civile europeo del XV secolo con la spettacolare Sala delle Colonne elicoidali che sembrano palme di pietra.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Llonja.jpg/960px-Llonja.jpg'
            },
            {
                name: 'Cattedrale di Valencia & Torre del Miguelete',
                category: 'Cuore Storico',
                ticket: 'Cattedrale ~9€ • Salita torre Miguelete 2,50€',
                duration: '1h 15m • Plaza de la Reina',
                description: 'Custodisce quello che la tradizione venera come il Santo Graal; salendo i 207 gradini del Miguelete si ammira tutta Valencia dall’alto.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Valencia_cathedral_2022_-_north_fa%C3%A7ade_dawn.jpg/960px-Valencia_cathedral_2022_-_north_fa%C3%A7ade_dawn.jpg'
            },
            {
                name: 'Mercado Central di Valencia',
                category: 'Gastronomia & Liberty',
                ticket: 'Gratis',
                duration: '1h • 4 min dagli alloggi',
                description: 'Uno dei mercati coperti modernisti più grandi e belli d’Europa (oltre 1.200 banchi): tappa fissa per jamón, horchata con fartons e street food.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Mercat_fa%C3%A7ana5.jpg/960px-Mercat_fa%C3%A7ana5.jpg'
            },
            {
                name: 'Giardini del Turia (in bicicletta)',
                category: 'Parco Urbano Top',
                ticket: 'Gratis (noleggio bici ~10€/giorno)',
                duration: '2h • Attraversa tutta la città',
                description: '9 km di parco rigoglioso ricavato nell’antico letto del fiume Turia: bellissimo da percorrere in bici di gruppo dal centro storico fino al mare.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Jard%C3%AD_del_T%C3%BAria_de_Val%C3%A8ncia%2C_riuet.JPG/960px-Jard%C3%AD_del_T%C3%BAria_de_Val%C3%A8ncia%2C_riuet.JPG'
            },
            {
                name: 'Playa de la Malvarrosa & El Cabanyal',
                category: 'Mare & Paella',
                ticket: 'Gratis',
                duration: '2h 30m • 20 min dal centro',
                description: 'L’ampia spiaggia dorata di Valencia con il pittoresco quartiere di pescatori del Cabanyal e i ristoranti storici dove è nata la vera Paella Valenciana.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Playa_de_la_Malvarrosa_%28Valencia%29_01.jpg/960px-Playa_de_la_Malvarrosa_%28Valencia%29_01.jpg'
            }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Valencia&dest_id=-406131&dest_type=city&checkin=2027-03-26&checkout=2027-03-29&group_adults=6&group_children=0&no_rooms=1&selected_currency=EUR&nflt=review_score%3D80',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Valencia--Spagna/homes?checkin=2027-03-26&checkout=2027-03-29&adults=6',
        flights: [
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '09:30 – 11:40',
                recommended: true,
                id: 'vlc-w6',
                airline: 'Wizz Air',
                flightCode: 'NAP ⇄ VLC',
                direct: true,
                stopsLabel: 'Diretto (2h 15m)',
                departureTime: '12:15 – 14:30',
                priceBackpack: 235,
                priceTrolley: 295,
                tag: 'Il più economico diretto',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20VLC%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Solo borsa piccola sotto il sedile (40×30×20 cm)',
                baggageNoteTrolley: 'Wizz Priority con trolley 10 kg (supplemento stimato ~30€/tratta)',
                returnOptions: [
                    {
                        id: 'vlc-w6-r1',
                        time: '09:30 – 11:40',
                        airline: 'Wizz Air',
                        route: 'Diretto',
                        priceBackpack: 235,
                        priceTrolley: 295,
                        separateTickets: false
                    }
                ]
            },
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '15:55 – 18:05',
                recommended: false,
                id: 'vlc-fr',
                airline: 'Ryanair',
                flightCode: 'NAP ⇄ VLC • operato da Malta Air',
                direct: true,
                stopsLabel: 'Diretto (2h 15m)',
                departureTime: '11:05 – 13:20',
                priceBackpack: 299,
                priceTrolley: 349,
                tag: 'Alternativa diretta',
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=6&dateOut=2027-03-26&dateIn=2027-03-29&originIata=NAP&destinationIata=VLC',
                baggageNoteBackpack: 'Solo borsa piccola sotto il sedile (40×20×25 cm)',
                baggageNoteTrolley: 'Priority + trolley 10 kg in cabina (supplemento stimato ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'vlc-fr-r1',
                        time: '15:55 – 18:05',
                        airline: 'Ryanair',
                        route: 'Diretto',
                        priceBackpack: 299,
                        priceTrolley: 349,
                        separateTickets: false
                    }
                ]
            },
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '06:00 – 18:40',
                recommended: false,
                id: 'vlc-lh',
                airline: 'Lufthansa',
                flightCode: 'NAP ⇄ VLC',
                direct: false,
                stopsLabel: '1 scalo FRA (9h)',
                departureTime: '14:15 – 23:15',
                priceBackpack: 243,
                priceTrolley: 243,
                tag: 'Lungo, ma trolley incluso',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20VLC%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Borsa personale + trolley 8 kg di solito inclusi nella tariffa Light (verificare)',
                baggageNoteTrolley: 'Trolley 8 kg di solito incluso nella tariffa base (verificare)',
                returnOptions: [
                    {
                        id: 'vlc-lh-r1',
                        time: '06:00 – 18:40',
                        airline: 'SWISS',
                        route: '1 scalo ZRH (attesa 8h 50m)',
                        priceBackpack: 243,
                        priceTrolley: 243,
                        separateTickets: false
                    },
                    {
                        id: 'vlc-lh-r2',
                        time: '12:45 – 22:40',
                        airline: 'Lufthansa',
                        route: '1 scalo FRA (5h 20m)',
                        priceBackpack: 268,
                        priceTrolley: 268,
                        separateTickets: false
                    },
                    {
                        id: 'vlc-lh-r3',
                        time: '06:00 – 14:05',
                        airline: 'SWISS / Edelweiss',
                        route: '1 scalo ZRH (4h 15m)',
                        priceBackpack: 298,
                        priceTrolley: 298,
                        separateTickets: false
                    },
                    {
                        id: 'vlc-lh-r4',
                        time: '12:45 – 18:10',
                        airline: 'Lufthansa',
                        route: '1 scalo FRA (50m)',
                        priceBackpack: 334,
                        priceTrolley: 334,
                        separateTickets: false
                    }
                ]
            }
        ],
        accommodations: [
            {
                platform: 'Booking.com',
                recommended: true,
                id: 'vlc-oriola',
                name: 'Oriola 35',
                type: 'Intero appartamento',
                category: 'house',
                zone: 'La Saïdia • Carrer d’Oriola 35',
                distanceFromCenter: '1,2 km dalla Basilica de la Virgen • oltre i Giardini del Turia',
                roomsConfig: 'Appartamento con cucina, zona pranzo, A/C, bagno con doccia',
                priceTotal: 627,
                rating: '8.9/10 • 199 rec.',
                highlights: [
                    'Ottimo rapporto qualità/prezzo (8.9)',
                    '15 min a piedi dal centro storico',
                    'Deposito cauzionale 150€'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/555980393.jpg?k=6f8a26638e5db116238af9cf4d054fb52c427586d87239876cdc0e9c3fac4b29&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/oriola-35-vala-ncia1.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-09176968ac4b51bb',
                pricePerPerson: 105,
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                reviewScore: 8.9,
                reviewCount: 199,
                lat: 39.484697,
                lon: -0.377411,
                verifiedOn: '7 dicembre 2026',
                prices: {
                    genius: {
                        free: null,
                        nr: 534
                    },
                    public: {
                        free: null,
                        nr: 627
                    }
                }
            },
            {
                platform: 'Booking.com',
                recommended: false,
                id: 'vlc-valguest',
                name: 'ValGuest North Station PEN Suites',
                type: 'Intero appartamento',
                category: 'house',
                zone: 'Jesús • Avinguda de Giorgeta 50',
                distanceFromCenter: '1,5 km da Estació del Nord • ~20 min a piedi dal centro',
                roomsConfig: 'Appartamento con cucina, lavastoviglie e A/C',
                priceTotal: 850,
                reviewScore: 8.2,
                reviewCount: 573,
                lat: 39.456496,
                lon: -0.382818,
                highlights: [
                    '573 recensioni, voto 8.2',
                    'Check-in fino a mezzanotte',
                    'Attenzione: età minima check-in 25 anni'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/566213573.jpg?k=9bd8729d69c5bea50a3ae316b79d9ffc7cdf37e6862f148176e260282c81e5db&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/north-station-apartments.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-f6af02c7142c4564',
                pricePerPerson: 142,
                rating: '8.2/10 • 573 rec.',
                verifiedOn: '7 dicembre 2026',
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                prices: {
                    genius: {
                        free: 806,
                        nr: 740
                    },
                    public: {
                        free: 927,
                        nr: 850
                    }
                }
            },
            {
                platform: 'Booking.com',
                recommended: false,
                id: 'vlc-cervantes',
                name: 'Cervantes Prime',
                type: 'Intero appartamento',
                category: 'house',
                zone: 'Extramurs • Carrer de Cervantes',
                distanceFromCenter: '500 m da Estació del Nord • a piedi da Plaza del Ayuntamiento',
                roomsConfig: '2 camere da letto + soggiorno • balcone • A/C',
                priceTotal: 1046,
                rating: '9.4/10 • 122 rec.',
                highlights: [
                    'Il più centrale e meglio recensito (9.4)',
                    'A piedi da tutto il centro',
                    'Più caro: ~172€ a testa'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/506322450.jpg?k=ae5f846770fd6eefc03841dd44ad2e9c668baffe4b0f35a38117d924021aaf68&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/cervantes-prime.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-09176968ac4b51bb',
                pricePerPerson: 174,
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                reviewScore: 9.4,
                reviewCount: 122,
                lat: 39.467747,
                lon: -0.381498,
                verifiedOn: '7 dicembre 2026',
                prices: {
                    genius: {
                        free: 962,
                        nr: 871
                    },
                    public: {
                        free: 1156,
                        nr: 1046
                    }
                }
            }
        ]
    },
    {
        id: 'siviglia',
        name: 'Siviglia',
        country: 'Spagna',
        flag: '🇪🇸',
        airportCode: 'SVQ',
        rank: 4,
        badge: '⚠️ #4 Semana Santa',
        valueScore: 7.6,
        proximityScore: '9.7/10 • Casco Antiguo / Las Setas / Santa Cruz',
        weatherMarch: '23°C / 11°C • Caldo primaverile andaluso',
        transferEstimatePerPerson: 10,
        heroImage: 'https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1509840841025-9088ba78a826?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1574015974293-817f0ebebb74?auto=format&fit=crop&w=1200&q=80'
        ],
        description: 'È Semana Santa: processioni uniche, ma alloggi e voli cari.',
        whyChoose: 'Semana Santa unica, ma si supera il budget.',
        airportTransfer: 'Bus speciale EA diretto in centro in 30 min (5€ a tratta = 10€ A/R) o 2 taxi a tariffa fissa (~30€ × 2 = 10€ a persona a tratta).',
        nightlife: {
            rating: 'Molto vivace',
            description: 'Tapas e locali bohémien ad Alameda de Hércules, bar sul fiume a Calle Betis (Triana) e atmosfera in strada tutta la notte.'
        },
        highlights: [
            {
                name: 'Real Alcázar & Cattedrale / Giralda',
                description: 'Capolavori mudéjar e gotici nel cuore del Barrio Santa Cruz'
            },
            {
                name: 'Plaza de España & Parque María Luisa',
                description: 'Una delle piazze più scenografiche d’Europa'
            },
            {
                name: 'Las Setas & Alameda de Hércules',
                description: 'Vista panoramica al tramonto e epicentro giovane per tapas e drink'
            },
            {
                name: 'Triana & Guadalquivir',
                description: 'Il quartiere storico del flamenco e delle ceramiche oltre il ponte'
            }
        ],
        attractions: [
            {
                name: 'Plaza de España & Parque de María Luisa',
                category: 'Icona Assoluta',
                ticket: 'Gratis!',
                duration: '2h • 15 min dal centro',
                description: 'Una delle piazze più spettacolari del mondo: un immenso emiciclo con ponti in ceramica dipinta (azulejos), canale navigabile e portici monumentali.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Plaza_de_Espa%C3%B1a_%28Sevilla%29_-_01.jpg/960px-Plaza_de_Espa%C3%B1a_%28Sevilla%29_-_01.jpg'
            },
            {
                name: 'Real Alcázar di Siviglia',
                category: 'Capolavoro UNESCO',
                ticket: '~15€ (Prenotare online in anticipo!)',
                duration: '2h • Barrio Santa Cruz',
                description: 'Palazzo reale mudéjar da Mille e una Notte (location di Dorne in Game of Thrones), tra patii arabeggianti, stucchi dorati e giardini di aranci.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Sevilla-2-2_%2848040287512%29-edit.jpg/960px-Sevilla-2-2_%2848040287512%29-edit.jpg'
            },
            {
                name: 'Cattedrale di Siviglia & Torre della Giralda',
                category: 'Patrimonio UNESCO',
                ticket: '~13€ (include salita alla Giralda)',
                duration: '1h 30m • Pieno Centro',
                description: 'La più grande cattedrale gotica del mondo (con la tomba di Cristoforo Colombo), affiancata dall’antico minareto arabo della Giralda con rampe panoramiche.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Sevilla_Cathedral_-_Southeast.jpg/960px-Sevilla_Cathedral_-_Southeast.jpg'
            },
            {
                name: 'Setas de Sevilla (Metropol Parasol)',
                category: 'Tramonto Panoramico',
                ticket: 'Passeggiata sotto gratis (Passerella panoramica ~15€)',
                duration: '1h • Plaza de la Encarnación',
                description: 'La più grande struttura in legno del mondo: salendo sulle passerelle sinuose sul tetto al tramonto si domina tutto il Casco Antiguo.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Metropolparasolnov2011001.jpg/960px-Metropolparasolnov2011001.jpg'
            },
            {
                name: 'Torre del Oro & Lungofiume Guadalquivir',
                category: 'Storia & Passeggiata',
                ticket: 'Esterno gratis (Torre ~3€)',
                duration: '1h • Paseo de Cristóbal Colón',
                description: 'Storica torre di guardia almohade del XIII secolo sulle rive del Guadalquivir, perfetta per una passeggiata al sole verso l’Arena della Maestranza.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Torre_del_Oro_flag_Seville_Spain.jpg/960px-Torre_del_Oro_flag_Seville_Spain.jpg'
            },
            {
                name: 'Quartiere di Triana & Calle Betis',
                category: 'Flamenco & Tapas',
                ticket: 'Gratis',
                duration: '2h • Oltre il Ponte Isabel II',
                description: 'La culla storica del flamenco e dei maestri ceramisti: la sera Calle Betis sul fiume si accende di tapas bar con vista magica sulla città illuminata.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Sevilla-3-12_%2848040411218%29.jpg/960px-Sevilla-3-12_%2848040411218%29.jpg'
            }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Siviglia&dest_id=-402849&dest_type=city&checkin=2027-03-26&checkout=2027-03-29&group_adults=6&group_children=0&no_rooms=1&selected_currency=EUR&nflt=review_score%3D80',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Siviglia--Spagna/homes?checkin=2027-03-26&checkout=2027-03-29&adults=6',
        flights: [
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '06:50 – 16:15',
                recommended: true,
                id: 'svq-vy-day',
                airline: 'Vueling',
                flightCode: 'NAP ⇄ SVQ',
                direct: false,
                stopsLabel: '1 scalo BCN (5h 55m)',
                departureTime: '13:25 – 19:20',
                priceBackpack: 320,
                priceTrolley: 360,
                tag: 'Arrivo venerdì sera',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20SVQ%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Borsa sotto il sedile (40×20×30 cm)',
                baggageNoteTrolley: 'Trolley 10 kg in cabina (supplemento stimato ~20€/tratta)',
                returnOptions: [
                    {
                        id: 'svq-vy-day-r1',
                        time: '06:50 – 16:15',
                        airline: 'Vueling',
                        route: '1 scalo BCN (5h 35m)',
                        priceBackpack: 320,
                        priceTrolley: 360,
                        separateTickets: false
                    },
                    {
                        id: 'svq-vy-day-r2',
                        time: '09:30 – 16:15',
                        airline: 'Vueling',
                        route: '1 scalo BCN (2h 50m)',
                        priceBackpack: 334,
                        priceTrolley: 374,
                        separateTickets: false
                    },
                    {
                        id: 'svq-vy-day-r3',
                        time: '10:45 – 16:15',
                        airline: 'Vueling',
                        route: '1 scalo BCN (1h 35m)',
                        priceBackpack: 349,
                        priceTrolley: 389,
                        separateTickets: false
                    },
                    {
                        id: 'svq-vy-day-r4',
                        time: '16:15 – 21:05',
                        airline: 'Vueling',
                        route: '1 scalo BCN (1h 10m)',
                        priceBackpack: 407,
                        priceTrolley: 447,
                        separateTickets: false
                    }
                ]
            },
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '06:50 – 16:15',
                recommended: false,
                id: 'svq-vy-night',
                airline: 'Vueling',
                flightCode: 'NAP ⇄ SVQ',
                direct: false,
                stopsLabel: '1 scalo BCN notturno (9h 50m)',
                departureTime: '22:25 – 08:15 (+1)',
                priceBackpack: 250,
                priceTrolley: 290,
                tag: 'Il più economico, notte in aeroporto',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20SVQ%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Borsa sotto il sedile (40×20×30 cm)',
                baggageNoteTrolley: 'Trolley 10 kg in cabina (supplemento stimato ~20€/tratta)',
                returnOptions: [
                    {
                        id: 'svq-vy-night-r1',
                        time: '06:50 – 16:15',
                        airline: 'Vueling',
                        route: '1 scalo BCN (5h 35m)',
                        priceBackpack: 250,
                        priceTrolley: 290,
                        separateTickets: false
                    },
                    {
                        id: 'svq-vy-night-r2',
                        time: '22:15 – 09:20 (+1)',
                        airline: 'Vueling',
                        route: '1 scalo BCN notturno',
                        priceBackpack: 252,
                        priceTrolley: 292,
                        separateTickets: false
                    },
                    {
                        id: 'svq-vy-night-r3',
                        time: '09:30 – 16:15',
                        airline: 'Vueling',
                        route: '1 scalo BCN (2h 50m)',
                        priceBackpack: 264,
                        priceTrolley: 304,
                        separateTickets: false
                    },
                    {
                        id: 'svq-vy-night-r4',
                        time: '10:45 – 16:15',
                        airline: 'Vueling',
                        route: '1 scalo BCN (1h 35m)',
                        priceBackpack: 279,
                        priceTrolley: 319,
                        separateTickets: false
                    },
                    {
                        id: 'svq-vy-night-r5',
                        time: '16:15 – 21:05',
                        airline: 'Vueling',
                        route: '1 scalo BCN (1h 10m)',
                        priceBackpack: 337,
                        priceTrolley: 377,
                        separateTickets: false
                    }
                ]
            },
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '09:40 – 12:25',
                recommended: false,
                id: 'svq-fr',
                airline: 'Ryanair',
                flightCode: 'NAP ⇄ SVQ • operato da Malta Air',
                direct: true,
                stopsLabel: 'Diretto (2h 55m)',
                departureTime: '12:45 – 15:40',
                priceBackpack: 365,
                priceTrolley: 415,
                tag: 'Unico diretto',
                bookingUrl: 'https://www.ryanair.com/it/it/trip/flights/select?adults=6&dateOut=2027-03-26&dateIn=2027-03-29&originIata=NAP&destinationIata=SVQ',
                baggageNoteBackpack: 'Solo borsa piccola sotto il sedile (40×20×25 cm)',
                baggageNoteTrolley: 'Priority + trolley 10 kg in cabina (supplemento stimato ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'svq-fr-r1',
                        time: '09:40 – 12:25',
                        airline: 'Ryanair',
                        route: 'Diretto',
                        priceBackpack: 365,
                        priceTrolley: 415,
                        separateTickets: false
                    }
                ]
            }
        ],
        accommodations: [
            {
                platform: 'Booking.com',
                recommended: true,
                id: 'svq-el-salvador',
                name: 'El Salvador Suites',
                type: 'Appartamenti con piscina sul tetto',
                category: 'house',
                zone: 'Centro storico • Calle Córdoba 10 (Plaza del Salvador)',
                distanceFromCenter: '450 m dalla Giralda e dalla Cattedrale',
                roomsConfig: 'Appartamenti con cucina, salotto, lavatrice • ascensore • piscina sul tetto',
                priceTotal: 1145,
                reviewScore: 8.6,
                reviewCount: 942,
                lat: 37.390424,
                lon: -5.992737,
                highlights: [
                    'Il più economico tra quelli affidabili',
                    'Nel cuore della Semana Santa',
                    'Cauzione 150€ su carta'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/944276903.jpg?k=f41cd563fc2d32666f817dfc8daae84df78701304a297b40fd83425be172dfa8&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/suites-plaza-del-salvador.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-9e331333a9cc92d2',
                pricePerPerson: 191,
                rating: '8.6/10 • 942 rec.',
                verifiedOn: '7 dicembre 2026',
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                prices: {
                    genius: {
                        free: 1259,
                        nr: 1145
                    },
                    public: {
                        free: 1259,
                        nr: 1145
                    }
                }
            },
            {
                platform: 'Booking.com',
                recommended: false,
                id: 'svq-virgen-reyes',
                name: 'Hotel Virgen de los Reyes',
                type: 'Hotel 4★',
                category: 'hotel',
                zone: 'Nervión / Santa Justa • Avenida Luis Montoto 129',
                distanceFromCenter: '~2,2 km dalla Cattedrale • 20 min a piedi dal centro storico',
                roomsConfig: 'Camere hotel con bagno privato • reception 24h • ascensore',
                priceTotal: 1660,
                reviewScore: 8.3,
                reviewCount: 3781,
                lat: 37.387635,
                lon: -5.968696,
                highlights: [
                    'Voto 8.3 su 3.781 recensioni',
                    'Unica opzione hotel',
                    'Fuori dal centro storico'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/360163601.jpg?k=23d59e4ec5d47359383cfd53100cca9a64a53f2c7546e30d2d1b17f3f349cc74&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/virgenreyes.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-9e331333a9cc92d2',
                pricePerPerson: 277,
                rating: '8.3/10 • 3781 rec.',
                verifiedOn: '7 dicembre 2026',
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                prices: {
                    genius: {
                        free: null,
                        nr: 1440
                    },
                    public: {
                        free: null,
                        nr: 1660
                    }
                },
                bookingUnits: '2 camere triple'
            },
            {
                platform: 'Booking.com',
                recommended: false,
                id: 'svq-golondrinas',
                name: 'Las Golondrinas • 3 camere e 2 bagni a Triana',
                type: 'Intero appartamento',
                category: 'house',
                zone: 'Triana • Calle Justino Matute',
                distanceFromCenter: '800 m dal ponte di Triana • 1,8 km dalla Giralda',
                roomsConfig: '3 camere da letto • 2 bagni • cucina con lavastoviglie • A/C',
                priceTotal: 1843,
                reviewScore: 8.9,
                reviewCount: 129,
                lat: 37.381512,
                lon: -6.005633,
                highlights: [
                    '3 camere e 2 bagni: ideale per 6',
                    'Voto 8.9',
                    'Il più caro'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/587151697.jpg?k=e62635ba562fa08450d892747c9c57bbea19b557106cd344e38f9be10a577346&o=&a=8132308',
                link: 'https://www.booking.com/hotel/es/las-golondrinas-sevilla.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-9e331333a9cc92d2',
                pricePerPerson: 307,
                rating: '8.9/10 • 129 rec.',
                verifiedOn: '7 dicembre 2026',
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                prices: {
                    genius: {
                        free: null,
                        nr: 1646
                    },
                    public: {
                        free: null,
                        nr: 1843
                    }
                }
            }
        ]
    },
    {
        id: 'amsterdam',
        name: 'Amsterdam',
        country: 'Paesi Bassi',
        flag: '🇳🇱',
        airportCode: 'AMS',
        rank: 5,
        badge: '💸 #5 Fuori budget',
        valueScore: 7.2,
        proximityScore: '9.0/10 • Oud-West Canali / Leidseplein',
        weatherMarch: '12°C / 4°C • Inizio stagione tulipani',
        transferEstimatePerPerson: 12,
        heroImage: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1400&q=80',
        images: [
            'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1576924542622-772281b13aa8?auto=format&fit=crop&w=1200&q=80'
        ],
        description: 'Voli diretti economici, ma a Pasqua gli alloggi affidabili per 6 costano molto.',
        whyChoose: 'Volo economico, ma alloggi oltre il budget.',
        airportTransfer: 'Treno diretto NS da Schiphol ad Amsterdam Centraal ogni 10 minuti (17 min, ~5,90€ a tratta = ~12€ A/R) o bus 397 Express diretto a Leidseplein.',
        nightlife: {
            rating: 'Eccellente',
            description: 'Club e live music attorno a Leidseplein e Rembrandtplein, brown café nel Jordaan e birrifici artigianali.'
        },
        highlights: [
            {
                name: 'Cerchia dei Canali & Jordaan',
                description: 'Canali UNESCO, le 9 Strade (De Negen Straatjes) e Casa di Anna Frank'
            },
            {
                name: 'Museumplein & Vondelpark',
                description: 'Museo Van Gogh, Rijksmuseum e il grande parco cittadino a due passi'
            },
            {
                name: 'Leidseplein & De Pijp',
                description: 'Quartieri più vivaci tra mercati (Albert Cuyp), locali e vita notturna'
            },
            {
                name: 'Piazza Dam & NDSM',
                description: 'Dal centro storico allo street-art district collegato col traghetto gratuito'
            }
        ],
        attractions: [
            {
                name: 'Cerchia dei Canali UNESCO & Jordaan',
                category: 'Icona Imperdibile',
                ticket: 'Passeggiata gratis (crociera canali ~16€)',
                duration: '2h 30m • Centro Storico',
                description: 'I canali concentrici del Secolo d’Oro olandese, i ponti illuminati la sera, le Nove Strade (De 9 Straatjes) e i caffè storici del Jordaan.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Eerste_Leliedwarsstraat.jpg/960px-Eerste_Leliedwarsstraat.jpg'
            },
            {
                name: 'Museo Van Gogh (Museumplein)',
                category: 'Museo Top Mondiale',
                ticket: '22€ (Prenotazione online obbligatoria!)',
                duration: '2h • Museumplein',
                description: 'La più grande collezione al mondo di opere di Vincent van Gogh: I Girasoli, La Camera di Vincent ad Arles, Mandorlo in fiore e Gli Autoritratti.',
                image: 'https://images.unsplash.com/photo-1576924542622-772281b13aa8?auto=format&fit=crop&w=1000&q=80'
            },
            {
                name: 'Rijksmuseum',
                category: 'Arte & Storia',
                ticket: '22,50€',
                duration: '2h • Museumplein',
                description: 'Il museo nazionale dei Paesi Bassi in uno spettacolare edificio neogotico, casa della Ronda di Notte di Rembrandt e della Lattaia di Vermeer.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/South_facade_of_the_Rijksmuseum_Amsterdam_%28DSCF0528%29.jpg/960px-South_facade_of_the_Rijksmuseum_Amsterdam_%28DSCF0528%29.jpg'
            },
            {
                name: 'Casa di Anna Frank',
                category: 'Luogo Simbolo',
                ticket: '16€ (Biglietti online 6 settimane prima!)',
                duration: '1h 15m • Prinsengracht',
                description: 'L’autentico alloggio segreto sul canale Prinsengracht dove Anna Frank scrisse il suo diario: una delle visite più toccanti d’Europa.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Amsterdam_%28NL%29%2C_Anne-Frank-Huis_--_2015_--_7185.jpg/960px-Amsterdam_%28NL%29%2C_Anne-Frank-Huis_--_2015_--_7185.jpg'
            },
            {
                name: 'Piazza Dam & Palazzo Reale',
                category: 'Cuore Cittadino',
                ticket: 'Piazza gratis (Palazzo Reale ~12,50€)',
                duration: '1h • Centrum',
                description: 'Il centro nevralgico dove è nata Amsterdam nel XIII secolo, circondato dal maestoso Koninklijk Paleis, la Nieuwe Kerk e il Monumento Nazionale.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Dam_Square_2026.jpg/960px-Dam_Square_2026.jpg'
            },
            {
                name: 'Vondelpark & Quartiere De Pijp (Albert Cuyp)',
                category: 'Relax & Street Food',
                ticket: 'Gratis',
                duration: '2h • Accanto a Leidseplein',
                description: 'Il parco più amato di Amsterdam e il vicino mercato Albert Cuyp a De Pijp, dove assaggiare stroopwafel caldi appena fatti e birre artigianali.',
                image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Amsterdam%2C_Vondelpark%2C_at_the_pond-2.jpg/960px-Amsterdam%2C_Vondelpark%2C_at_the_pond-2.jpg'
            }
        ],
        bookingSearchUrl: 'https://www.booking.com/searchresults.it.html?ss=Amsterdam&dest_id=-2140479&dest_type=city&checkin=2027-03-26&checkout=2027-03-29&group_adults=6&group_children=0&no_rooms=1&selected_currency=EUR&nflt=review_score%3D80',
        airbnbSearchUrl: 'https://www.airbnb.it/s/Amsterdam--Paesi-Bassi/homes?checkin=2027-03-26&checkout=2027-03-29&adults=6',
        flights: [
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '09:35 – 12:00',
                recommended: true,
                id: 'ams-u2-am',
                airline: 'easyJet',
                flightCode: 'NAP ⇄ AMS',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureTime: '07:00 – 09:45',
                priceBackpack: 211,
                priceTrolley: 261,
                tag: 'Venerdì pieno ad Amsterdam',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20AMS%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Borsa sotto il sedile (45×36×20 cm)',
                baggageNoteTrolley: 'Bagaglio a mano grande in cappelliera (supplemento stimato ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'ams-u2-am-r1',
                        time: '09:35 – 12:00',
                        airline: 'easyJet',
                        route: 'Diretto',
                        priceBackpack: 211,
                        priceTrolley: 261,
                        separateTickets: false
                    },
                    {
                        id: 'ams-u2-am-r2',
                        time: '20:15 – 22:40',
                        airline: 'easyJet',
                        route: 'Diretto',
                        priceBackpack: 310,
                        priceTrolley: 360,
                        separateTickets: false
                    }
                ]
            },
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '05:00 – 07:25',
                recommended: false,
                id: 'ams-hv',
                airline: 'Transavia',
                flightCode: 'NAP ⇄ AMS',
                direct: true,
                stopsLabel: 'Diretto (2h 45m)',
                departureTime: '10:35 – 13:20',
                priceBackpack: 182,
                priceTrolley: 232,
                tag: 'Il più economico, ma ritorno all’alba',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20AMS%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Borsa sotto il sedile (40×30×20 cm)',
                baggageNoteTrolley: 'Trolley in cabina (supplemento stimato ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'ams-hv-r1',
                        time: '05:00 – 07:25',
                        airline: 'Transavia',
                        route: 'Diretto',
                        priceBackpack: 182,
                        priceTrolley: 232,
                        separateTickets: false
                    }
                ]
            },
            {
                departureDate: 'Ven 26 Marzo',
                returnDate: 'Lun 29 Marzo',
                returnTime: '09:35 – 12:00',
                recommended: false,
                id: 'ams-u2-pm',
                airline: 'easyJet',
                flightCode: 'NAP ⇄ AMS',
                direct: true,
                stopsLabel: 'Diretto (2h 40m)',
                departureTime: '16:00 – 18:40',
                priceBackpack: 210,
                priceTrolley: 260,
                tag: 'Partenza pomeridiana',
                bookingUrl: 'https://www.google.com/travel/flights?q=Flights%20to%20AMS%20from%20NAP%20on%202027-03-26%20through%202027-03-29&curr=EUR&hl=it',
                baggageNoteBackpack: 'Borsa sotto il sedile (45×36×20 cm)',
                baggageNoteTrolley: 'Bagaglio a mano grande in cappelliera (supplemento stimato ~25€/tratta)',
                returnOptions: [
                    {
                        id: 'ams-u2-pm-r1',
                        time: '09:35 – 12:00',
                        airline: 'easyJet',
                        route: 'Diretto',
                        priceBackpack: 210,
                        priceTrolley: 260,
                        separateTickets: false
                    },
                    {
                        id: 'ams-u2-pm-r2',
                        time: '20:15 – 22:40',
                        airline: 'easyJet',
                        route: 'Diretto',
                        priceBackpack: 309,
                        priceTrolley: 359,
                        separateTickets: false
                    }
                ]
            }
        ],
        accommodations: [
            {
                platform: 'Booking.com',
                recommended: true,
                id: 'ams-yays-salthouse',
                name: 'YAYS Amsterdam Salthouse Canal by Numa',
                type: 'Aparthotel',
                category: 'house',
                zone: 'Westerpark / Haarlemmerbuurt • Zoutkeetsgracht 116',
                distanceFromCenter: '1,9 km dalla Stazione Centrale • sul canale',
                roomsConfig: 'Appartamenti con cucina e lavastoviglie • ascensore • check-in contactless',
                priceTotal: 1895,
                reviewScore: 8,
                reviewCount: 1382,
                lat: 52.38855,
                lon: 4.888612,
                highlights: [
                    'Il più economico tra quelli affidabili',
                    '1.382 recensioni',
                    'Pulizia solo prima e dopo il soggiorno'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/882138313.jpg?k=3bfd4dc3fd53d12c0b4207d9ea570c6013f95900a362455c8d1dcf275c37675c&o=&a=8132308',
                link: 'https://www.booking.com/hotel/nl/yays-amsterdam-salthouse-canal.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-ba179e1c427e63ec',
                pricePerPerson: 316,
                rating: '8.0/10 • 1382 rec.',
                verifiedOn: '7 dicembre 2026',
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                prices: {
                    genius: {
                        free: 2352,
                        nr: 1895
                    },
                    public: {
                        free: 2352,
                        nr: 1895
                    }
                }
            },
            {
                platform: 'Booking.com',
                recommended: false,
                id: 'ams-bob-w-noord',
                name: 'Bob W Amsterdam Noord',
                type: 'Aparthotel',
                category: 'house',
                zone: 'Amsterdam Noord • Papaverhof 71',
                distanceFromCenter: '~2,8 km da Piazza Dam • traghetto gratuito o metro per Centraal',
                roomsConfig: 'Appartamenti con cucina • terrazza • palestra • reception 24h',
                priceTotal: 1965,
                reviewScore: 8.5,
                reviewCount: 4783,
                lat: 52.396594,
                lon: 4.906841,
                highlights: [
                    'Voto 8.5 su 4.783 recensioni',
                    'Reception 24h',
                    'Oltre il fiume IJ: serve traghetto o metro'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/494277081.jpg?k=6c4e078dc2a1a8e636583dcef4d7fbc1106a9837b0d27cd2d3f355e864844ad4&o=&a=8132308',
                link: 'https://www.booking.com/hotel/nl/bob-w-noord.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-ba179e1c427e63ec',
                pricePerPerson: 328,
                rating: '8.5/10 • 4783 rec.',
                verifiedOn: '7 dicembre 2026',
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                prices: {
                    genius: {
                        free: 2308,
                        nr: 1965
                    },
                    public: {
                        free: 2308,
                        nr: 1965
                    }
                },
                bookingUnits: '2 studio con cucina (4 + 2 posti)'
            },
            {
                platform: 'Booking.com',
                recommended: false,
                id: 'ams-yays-prince',
                name: 'YAYS Amsterdam Prince Island by Numa',
                type: 'Aparthotel',
                category: 'house',
                zone: 'Centro / Prinseneiland • Bickersgracht 1',
                distanceFromCenter: '~1,3 km da Piazza Dam • 10 min a piedi dalla Stazione Centrale',
                roomsConfig: 'Appartamenti con cucina • vista sul canale',
                priceTotal: 2363,
                reviewScore: 8.2,
                reviewCount: 1453,
                lat: 52.38408,
                lon: 4.888213,
                highlights: [
                    'Il più centrale',
                    '1.453 recensioni',
                    'Il più caro'
                ],
                image: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/890841702.jpg?k=4b5dd7000a8a45c5ed43ef4496f38034dd4e5def9f7099872d02980eda72ee0f&o=&a=8132308',
                link: 'https://www.booking.com/hotel/nl/amsterdam-prince-island-by-yays.html?aid=8132308&checkin=2027-03-26&checkout=2027-03-29&no_rooms=1&group_adults=6&selected_currency=EUR&label=mcp_rid-ba179e1c427e63ec',
                pricePerPerson: 394,
                rating: '8.2/10 • 1453 rec.',
                verifiedOn: '7 dicembre 2026',
                priceNote: 'Prezzo Booking.com per 6 adulti, 3 notti, verificato il 7 dicembre 2026. Può variare: controlla sul link.',
                prices: {
                    genius: {
                        free: 2597,
                        nr: 2089
                    },
                    public: {
                        free: 2937,
                        nr: 2363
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
