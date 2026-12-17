// Generatore completo degli itinerari di Madrid per tutte le combinazioni e tutti e 4 i periodi:
// - '05-08' : Ven 5 – Lun 8 Marzo 2027 (Weekend ordinario • nessuna festa)
// - '19-22' : Ven 19 – Lun 22 Marzo 2027 (Pre-Pasqua • Festa di San José & Domenica delle Palme)
// - '26-29' : Ven 26 – Lun 29 Marzo 2027 (Pasqua Classica • Venerdì Santo → Pasquetta)
// - '27-30' : Sab 27 – Mar 30 Marzo 2027 (Pasqua Sab→Mar • Sabato Santo → Martedì)

const RETURN_LETTER = ['A', 'B', 'C', 'D'];

export const STAY_LOGISTICS = {
    'mad-copla-liria': {
        shortName: 'Copla Liria',
        address: 'Calle de la Princesa 22 (Plaza de España / Argüelles)',
        metro: 'Ventura Rodríguez (Linea 3 gialla, 2 min a piedi) e Plaza de España (Linee 3 e 10, 6 min a piedi)',
        lockerSpot: 'Locker automatici in zona Plaza de España / Calle de la Princesa (~5€ al giorno)',
        strengths:
            'A piedi da Terrazza Riu Plaza España (5 min), Gran Vía (6 min), Tempio di Debod (6 min), Malasaña (8 min) e Palazzo Reale (12 min); Metro L10 diretta per il Bernabéu in 10 min.',
        fromAirportT1:
            '2 Taxi ufficiali bianchi (3 persone per auto, tariffa fissa centro 33€×2 = 11€ a testa, 25 min fino al portone), oppure Metro L8 → Nuevos Ministerios → L10 fino a Plaza de España (~5€).',
        fromAirportT4:
            '2 Taxi ufficiali (33€×2 = 11€ a testa, 25 min) oppure Metro L8 da T4 → Nuevos Ministerios → L10 fino a Plaza de España (~5€, 35 min).',
        toAirportT1:
            '2 Taxi da Calle de la Princesa (33€×2 = 11€ a testa, 25 min diretti al Terminal 1) oppure Metro L10 da Plaza de España → Nuevos Ministerios + L8 fino ad Aeropuerto T1-T2-T3.',
        toAirportT4:
            '2 Taxi da Calle de la Princesa (33€×2 = 11€ a testa, 25 min diretti al Terminal 4) oppure Metro L10 da Plaza de España → Nuevos Ministerios + L8 fino ad Aeropuerto T4.'
    },
    'mad-plenora': {
        shortName: 'Plenora Alejandro Dumas',
        address: 'Calle de Alejandro Dumas 30 (Arganzuela / Madrid Río)',
        metro: 'Pirámides (Linea 5 verde + Cercanías C1/C10, 8 min a piedi) e Marqués de Vadillo (Linea 5, 7 min)',
        lockerSpot: 'Locker automatici alla Stazione di Atocha o Puerta del Sol (~5€, così l’ultimo giorno non tornate a sud)',
        strengths:
            'Treno Cercanías C1/C10 diretto senza cambi da/per il T4; Linea 5 verde in 4 min a La Latina, 6 min a Ópera e 8 min a Gran Vía; domenica salita a piedi diretta a El Rastro.',
        fromAirportT1:
            '2 Taxi ufficiali a tariffa fissa 33€×2 = 11€ a testa (siete dentro l’anello M-30!): 22 min via M-30 Sud evitando tutto il traffico del centro.',
        fromAirportT4:
            'Treno Cercanías C1 o C10 DIRETTO da Aeropuerto T4 fino a Pirámides senza cambi (34 min, ~2,60€ a testa) + 8 min a piedi, oppure 2 Taxi fissi (33€×2).',
        toAirportT1:
            'Se lasciate i bagagli a Sol/Atocha: Bus Express 203 diretto al T1 (5€) o 2 Taxi (33€×2). Partendo da casa: 2 Taxi via M-30 (22 min diretti al Terminal 1).',
        toAirportT4:
            'Dalla stazione Pirámides (8 min a piedi, o da Atocha se avete usato i locker): treno Cercanías C1 / C10 DIRETTO fino ad Aeropuerto T4 senza cambi (25–34 min, ~2,60€)!'
    },
    'mad-jardin-angel': {
        shortName: 'El Jardín del Ángel Sauce',
        address: 'Calle Núñez de Arce 14 (Huertas / Plaza Santa Ana / Sol)',
        metro: 'Sol (Linee 1, 2, 3 + Cercanías C3/C4, 4 min a piedi), Sevilla (L2, 4 min) e Antón Martín (L1, 5 min)',
        lockerSpot: 'Locker automatici H24 tra Plaza Santa Ana, Calle Huertas e Puerta del Sol (a 100 m dal portone)',
        strengths:
            '260 metri da Puerta del Sol! Tutto a piedi: Plaza Santa Ana a 80 m, Sol a 4 min, Plaza Mayor a 6 min, Prado a 10 min e Teatro Kapital a 12 min a piedi.',
        fromAirportT1:
            '2 Taxi fissi (33€×2 = 11€ a testa; il Venerdì Santo sera fatevi lasciare a Plaza Neptuno / lato Prado + 4 min a piedi per evitare le vie pedonali delle processioni), oppure Bus Express 203 fino a Cibeles + 8 min a piedi.',
        fromAirportT4:
            'Treno Cercanías C3 o C4 DIRETTO da Aeropuerto T4 a Puerta del Sol senza cambi in 25 minuti (~2,60€ a testa) + 4 min a piedi!',
        toAirportT1:
            '2 Taxi da Plaza Santa Ana / Calle Sevilla diretti al Terminal 1 (33€×2 = 11€ a testa, 25 min) oppure Bus Express 203 H24 da Plaza de Cibeles (8 min a piedi, 5€).',
        toAirportT4:
            'Camminate 4 min fino alla stazione di Puerta del Sol e prendete il treno Cercanías C3 o C4 DIRETTO fino ad Aeropuerto T4 senza cambi in 25 minuti (~2,60€ a testa)!'
    },
    'mad-central-suites': {
        shortName: 'Apartment in the Centre',
        address: 'Calle Apodaca 5 (Malasaña / Bilbao, 50 m da Calle Fuencarral)',
        metro: 'Bilbao (Linee 1 e 4, 2 min a piedi) e Tribunal (Linee 1 e 10, 2 min a piedi)',
        lockerSpot: 'Locker automatici in zona Fuencarral / Gran Vía (~5€ al giorno)',
        strengths:
            'Nel cuore di Malasaña e a 5 min da Chueca: Metro L1 diretta per Sol (5 min), L10 da Tribunal diretta per Plaza de España e per il Bernabéu (10 min); Gran Vía a 10 min a piedi.',
        fromAirportT1:
            '2 Taxi ufficiali a tariffa fissa centro (33€×2 = 11€ a testa, 25 min fino al portone), oppure Metro L8 → Nuevos Ministerios → L10 fino a Tribunal (~5€, 35 min).',
        fromAirportT4:
            '2 Taxi fissi (33€×2 = 11€ a testa, 25 min) oppure Metro L8 da T4 → Nuevos Ministerios → L10 fino a Tribunal (~5€, 40 min).',
        toAirportT1:
            '2 Taxi da Calle Apodaca (33€×2 = 11€ a testa, 25 min) oppure Metro L10 da Tribunal → Nuevos Ministerios + L8 fino ad Aeropuerto T1-T2-T3.',
        toAirportT4:
            '2 Taxi da Calle Apodaca (33€×2 = 11€ a testa, 25 min) oppure Metro L10 da Tribunal → Nuevos Ministerios + L8 fino ad Aeropuerto T4.'
    },
    'mad-eric-vokel-atocha': {
        shortName: 'Eric Vökel Atocha Suites',
        address: 'Calle Vizcaya 9 (Atocha / Arganzuela)',
        metro: 'Palos de la Frontera (Linea 3, 5 min a piedi) e stazione di Atocha (Linea 1 + Cercanías, 10 min a piedi)',
        lockerSpot: 'Deposito bagagli gratuito alla reception dell’aparthotel',
        strengths:
            'Deposito bagagli gratuito e reception; Metro L3 diretta per Sol in 7 min, Prado e Reina Sofía a 15 min a piedi, Lavapiés a 10 min; Cercanías da Atocha diretto per il Terminal 4.',
        fromAirportT1:
            '2 Taxi ufficiali a tariffa fissa (33€×2 = 11€ a testa, 25 min), oppure Bus Express 203 fino ad Atocha (5€) + 10 min a piedi.',
        fromAirportT4:
            'Treno Cercanías C1 o C10 DIRETTO da Aeropuerto T4 fino ad Atocha senza cambi (~25 min, ~2,60€ a testa) + 10 min a piedi, oppure 2 Taxi fissi (33€×2).',
        toAirportT1:
            'Bus Express 203 da Atocha (10 min a piedi, 5€) diretto al Terminal 1, oppure 2 Taxi (33€×2 = 11€ a testa, 25 min).',
        toAirportT4:
            'Da Atocha (10 min a piedi) treno Cercanías C1 o C10 DIRETTO fino ad Aeropuerto T4 senza cambi (~25 min, ~2,60€ a testa).'
    }
};

const parseHour = (timeRange) => {
    const m = (timeRange || '').match(/(\d{2}):(\d{2})/);
    if (!m) return 12;
    return Number(m[1]) + Number(m[2]) / 60;
};

const parseEndHour = (timeRange) => {
    const parts = (timeRange || '').split('–').map((s) => s.trim());
    return parseHour(parts[1] || parts[0]);
};

function classifyOutbound(flight) {
    const airline = (flight?.airline || '').toLowerCase();
    const isT4 = airline.includes('iberia');
    const terminal = isT4 ? 'Terminal 4 (T4)' : 'Terminal 1 (T1)';
    const depH = parseHour(flight?.departureTime);
    const arrH = parseEndHour(flight?.departureTime);

    if (depH < 7.5) return { kind: 'dawn', terminal, arrH }; // 06:00 -> 08:45
    if (depH < 13) return { kind: 'morning', terminal, arrH }; // 08:45 / 09:05 -> 11:30 / 11:50
    if (depH < 18.5) return { kind: 'afternoon', terminal, arrH }; // 16:15 / 16:25 -> 19:00 / 19:15
    return { kind: 'night', terminal, arrH }; // 20:25 -> 23:10
}

function classifyReturn(returnOption) {
    const time = returnOption?.time || '';
    const airline = (returnOption?.airline || '').toLowerCase();
    const isT4 = airline.includes('iberia');
    const terminal = isT4 ? 'Terminal 4 (T4)' : 'Terminal 1 (T1)';
    const depH = parseHour(time);
    const [depTime = '20:00', arrTime = '22:35'] = time.split('–').map((s) => s.trim());

    if (depH < 12.2) return { kind: 'early', terminal, isT4, depH, depTime, arrTime }; // 11:30 / 11:45
    if (depH < 15.0) return { kind: 'midday', terminal, isT4, depH, depTime, arrTime }; // 12:50 / 14:00
    if (depH < 18.5) return { kind: 'late_aft', terminal, isT4, depH, depTime, arrTime }; // 17:25 (Mon 22 Mar!)
    return { kind: 'evening', terminal, isT4, depH, depTime, arrTime }; // 19:55 / 20:00 / 20:15
}

// Cena della prima sera vicino a ciascun alloggio
const FIRST_NIGHT_DINNER = {
    'mad-copla-liria':
        'A 8 min a piedi da casa cenate da Pez Tortilla a Malasaña e scendete lungo Gran Vía fino a Puerta del Sol e Plaza Mayor.',
    'mad-plenora':
        'Metro L5 da Pirámides/Marqués de Vadillo e in 4 min siete nelle taverne storiche di Calle Cava Baja (La Latina) e a Plaza Mayor!',
    'mad-jardin-angel':
        'A 4 min a piedi da casa siete a Puerta del Sol e a 80 m in Plaza Santa Ana: tapas e cocktail sotto casa senza prendere mezzi!',
    'mad-central-suites':
        'Siete già a Malasaña: tapas tra Plaza del Dos de Mayo e Calle Fuencarral (2 min da casa), poi giù a piedi lungo Gran Vía fino a Sol.',
    'mad-eric-vokel-atocha':
        'A piedi in 10 min siete a Lavapiés e Calle Argumosa per le tapas, oppure Metro L3 da Palos de la Frontera a Sol in 7 min.'
};

// ============================================================================
// ITINERARIO VEN–LUN (5–8 MARZO, 19–22 MARZO PRE-PASQUA & 26–29 MARZO PASQUA)
// ============================================================================
// Etichette giorni e tramonto reale a Madrid (ora solare CET fino al 28/03, poi ora legale)
const FRI_MON_CALENDAR = {
    '05-08': {
        fri: 'Venerdì 5 Marzo',
        sat: 'Sabato 6 Marzo',
        sun: 'Domenica 7 Marzo',
        mon: 'Lunedì 8 Marzo',
        sunsetFri: '19:09',
        sunsetSun: '19:12',
        festive: null
    },
    '19-22': {
        fri: 'Venerdì 19 Marzo • Festa di San José',
        sat: 'Sabato 20 Marzo',
        sun: 'Domenica 21 Marzo (Domenica delle Palme)',
        mon: 'Lunedì 22 Marzo',
        sunsetFri: '19:27',
        sunsetSun: '19:29',
        festive: 'San José'
    },
    '26-29': {
        fri: 'Venerdì 26 Marzo • Venerdì Santo',
        sat: 'Sabato 27 Marzo',
        sun: 'Domenica 28 Marzo (Pasqua)',
        mon: 'Lunedì 29 Marzo',
        sunsetFri: '19:34',
        sunsetSun: '20:36 (nuova ora legale!)',
        festive: null
    }
};

function buildFriMonDays(periodId, flight, outClass, retClass, returnOption, stayId) {
    const isEaster = periodId === '26-29';
    const stay = STAY_LOGISTICS[stayId] || STAY_LOGISTICS['mad-copla-liria'];
    const cal = FRI_MON_CALENDAR[periodId] || FRI_MON_CALENDAR['26-29'];
    const isSanJose = cal.festive === 'San José';
    const friLabel = cal.fri;
    const satLabel = cal.sat;
    const sunLabel = cal.sun;
    const monLabel = cal.mon;
    const sunsetFri = cal.sunsetFri;
    const sunsetSun = cal.sunsetSun;

    // --- VENERDÌ ---
    let day1;
    if (outClass.kind === 'dawn' || outClass.kind === 'morning') {
        const isDawn = outClass.kind === 'dawn';
        day1 = {
            dayTitle: `${friLabel} (${isDawn ? 'Giornata Intera dalle 08:45!' : 'Arrivo Mattina 11:50 • Giornata Piena!'})`,
            badge: isDawn ? 'Venerdì Pieno (T4)' : 'Top Orario 09:05 (T1)',
            steps: [
                {
                    time: flight.departureTime,
                    title: `Volo ${flight.airline} NAP → MAD (${outClass.terminal})`,
                    detail: isDawn
                        ? 'Decollo alle 06:00 da Napoli e arrivo alle 08:45 al Terminal 4 di Madrid.'
                        : 'Partenza comodissima alle 09:05 da Napoli (senza sveglia all’alba!) e arrivo al Terminal 1 alle 11:50.'
                },
                {
                    time: isDawn ? '09:15 – 13:15' : '12:15 – 14:45',
                    title: isDawn
                        ? 'Locker Bagagli, Colazione & Palazzo Reale + Almudena'
                        : 'Trasferimento in Centro, Locker Bagagli & Pranzo di Tapas',
                    detail: isDawn
                        ? `Lasciate i bagagli nei locker (${stay.lockerSpot}), churros da San Ginés e visita subito del Palazzo Reale (14€, slot 11:00) e Cattedrale dell’Almudena.`
                        : `${outClass.terminal.includes('T4') ? stay.fromAirportT4 : stay.fromAirportT1} Lasciate gli zaini nei locker o all’alloggio e pranzate tra Mercado de San Miguel e Plaza Mayor!`
                },
                {
                    time: '15:00 – 17:45',
                    title: `Check-in a ${stay.shortName} & ${isDawn ? 'Siesta Strategica' : 'Palazzo Reale & Giardini di Sabatini'}`,
                    detail: isDawn
                        ? `Entrate in appartamento (${stay.address}) e riposate un paio d’ore per ricaricarvi prima della serata.`
                        : `Check-in a ${stay.address} e pomeriggio al Palazzo Reale (14€, slot 16:00 prenotato online) + Cattedrale dell’Almudena.`
                },
                {
                    time: '18:30 – 00:30',
                    title: isEaster
                        ? 'Tramonto al Tempio di Debod, Processioni del Venerdì Santo & Cena'
                        : isSanJose
                          ? 'Tramonto al Tempio di Debod, Festa di San José & Cena di Tapas'
                          : 'Tramonto al Tempio di Debod & Cena di Tapas',
                    detail: isEaster
                        ? `Tramonto delle ${sunsetFri} al Tempio di Debod, poi discesa tra Plaza Mayor e Puerta del Sol per vedere le suggestive processioni del Venerdì Santo e cena tra La Latina / Malasaña.`
                        : `Tramonto delle ${sunsetFri} al Tempio di Debod, aperitivo in centro${isSanJose ? ' nel clima festivo di San José' : ''} e cena di tapas tra La Latina, Plaza Santa Ana e Malasaña.`
                }
            ]
        };
    } else if (outClass.kind === 'afternoon') {
        day1 = {
            dayTitle: `${friLabel} (Arrivo in Serata & Prima Movida)`,
            badge: 'Arrivo Serale Comodo',
            steps: [
                {
                    time: flight.departureTime,
                    title: `Volo ${flight.airline} NAP → MAD (${outClass.terminal})`,
                    detail: 'Partenza nel pomeriggio da Napoli e atterraggio a Madrid Barajas alle 19:15.'
                },
                {
                    time: '19:35 – 20:45',
                    title: `Trasferimento diretto e Check-in a ${stay.shortName}`,
                    detail: stay.fromAirportT1
                },
                {
                    time: '21:05 – 01:30',
                    title: isEaster
                        ? 'Cena di Tapas, Processioni a Sol/Plaza Mayor & Prima Serata'
                        : `Cena di Tapas${isSanJose ? ' per San José' : ''} & Prima Movida Madrilena`,
                    detail: FIRST_NIGHT_DINNER[stayId] || FIRST_NIGHT_DINNER['mad-copla-liria']
                }
            ]
        };
    } else {
        day1 = {
            dayTitle: `${friLabel} (Arrivo Notturno • Zero Ferie Venerdì!)`,
            badge: 'Volo Serale Economico',
            steps: [
                {
                    time: flight.departureTime,
                    title: `Volo ${flight.airline} NAP → MAD (${outClass.terminal})`,
                    detail: 'Partite dopo il lavoro senza consumare il venerdì di ferie! Arrivo al Terminal 1 alle 23:10.'
                },
                {
                    time: '23:30 – 00:10',
                    title: `2 Taxi diretti a ${stay.shortName} (11€ a testa)`,
                    detail: 'Con 2 taxi ufficiali a tariffa fissa centro (33€×2) arrivate in ~22–25 minuti direttamente al portone.'
                },
                {
                    time: '00:15 – 01:45',
                    title: 'Self Check-in & Brindisi Sotto Casa (o Riposo)',
                    detail: `Avvisate prima l’host su Booking per il check-in dopo mezzanotte (${stay.address}); se avete ancora energie, Huertas e Malasaña sono vive fino alle 02:30.`
                }
            ]
        };
    }

    // --- SABATO ---
    const alreadyDidPalace = outClass.kind === 'dawn' || outClass.kind === 'morning';
    const day2 = {
        dayTitle: `${satLabel} • ${alreadyDidPalace ? 'Sol, Plaza Mayor, San Miguel' : 'Palazzo Reale, Sol, Plaza Mayor'}, Retiro, Prado & Teatro Kapital`,
        badge: 'Giornata Clou + Kapital',
        steps: [
            {
                time: '09:30 – 12:45',
                title: alreadyDidPalace
                    ? 'Puerta del Sol (Km 0), Plaza Mayor, Mercado de San Miguel & San Ginés'
                    : 'Palazzo Reale, Almudena, Mercado de San Miguel, Plaza Mayor & Puerta del Sol',
                detail: alreadyDidPalace
                    ? 'Colazione con churros da San Ginés, foto al Km 0 e all’Orso in Puerta del Sol, Plaza Mayor, assaggi al Mercado de San Miguel e Barrio de las Letras.'
                    : 'Visita interna del Palazzo Reale (slot 09:45/10:15 prenotato online, 14€) e Almudena, poi Calle Mayor fino a Mercado de San Miguel, Plaza Mayor e Puerta del Sol.'
            },
            {
                time: '13:00 – 14:30',
                title: 'Pranzo Tipico tra Plaza Mayor e Mercado de San Miguel',
                detail: 'Bocadillo de calamares da La Campana (Plaza Mayor), tapas al Mercado de San Miguel o Takos al Pastor.'
            },
            {
                time: '15:00 – 17:45',
                title: 'Plaza de Cibeles, Puerta de Alcalá & Parco del Retiro',
                detail: 'Noleggiate 2 barche a remi sul lago del Retiro (~8€ a barca) e visitate il Palacio de Cristal.'
            },
            {
                time: '18:00 – 20:00',
                title: 'Museo del Prado (Fascia Gratuita 18:00–20:00 o Salta-Fila)',
                detail: 'Ingresso gratuito serale mettendosi in coda alle 17:35 (oppure biglietto online 15€ senza attesa per Velázquez, Goya e Bosch).'
            },
            {
                time: '21:00 – Notte',
                title: `Cena & Notte al Teatro Kapital (7 Piani!${isEaster ? ' • Stanotte scatta l’ora legale' : ' • Niente cambio ora!'})`,
                detail:
                    stayId === 'mad-jardin-angel'
                        ? 'Cena tra Plaza Santa Ana e Huertas e poi 12 min a piedi fino al Teatro Kapital (Calle de Atocha 125, prevendita online ~22–25€ con drink entro le 01:00).'
                        : 'Doccia a casa, cena tra Malasaña / La Latina e serata iconica ai 7 piani del Teatro Kapital (Calle de Atocha 125, prevendita online ~22–25€ con drink entro le 01:00).'
            }
        ]
    };

    // --- DOMENICA ---
    const alreadyDidDebod = outClass.kind === 'dawn' || outClass.kind === 'morning';
    const day3Steps = [
        {
            time: '10:00 – 11:50',
            title: 'Mercato Domenicale di El Rastro',
            detail:
                stayId === 'mad-plenora'
                    ? 'Uscite a piedi da Plenora attraversando Puerta de Toledo (15 min) ed entrate direttamente tra le bancarelle storiche di El Rastro!'
                    : 'Immergetevi nel celebre mercato domenicale all’aperto di El Rastro tra Ribera de Curtidores e La Latina.'
        }
    ];
    if (isEaster) {
        day3Steps.push({
            time: '12:00 – 12:45',
            title: 'Evento Speciale di Pasqua: Tamborrada in Plaza Mayor',
            detail: 'A mezzogiorno in Plaza Mayor sfilano tamburi e confraternite per la spettacolare Tamborrada de Resurrección (gratis!).'
        });
    }
    day3Steps.push(
        {
            time: isEaster ? '13:00 – 15:15' : '12:15 – 15:00',
            title: 'Vermut & Tapas Crawl in Calle Cava Baja (La Latina)',
            detail: 'Il rito domenicale madrileno tra Casa Lucas, Txirimiri, Juana La Loca ed El Viajero.'
        },
        {
            time: '15:45 – 18:15',
            title: 'Tour Stadio Santiago Bernabéu & Museo del Real Madrid',
            detail:
                'Metro Linea 10 fino a Santiago Bernabéu (10–12 min): sala trofei con le 15 Champions League, museo interattivo, panoramica sul nuovo stadio retrattile e Mega-Store (~35€ su realmadrid.com).'
        },
        {
            time: '18:30 – 00:30',
            title: `Terrazza 360° Hotel Riu Plaza España${alreadyDidDebod ? ', Gran Vía' : ', Tempio di Debod'} & Ultima Cena`,
            detail: `Metro L10 diretta dal Bernabéu a Plaza de España in 8 min: salite al 27° piano della Terrazza 360° Riu Plaza España (passerella in vetro sospesa a 100 m, ~10€)${alreadyDidDebod ? '' : ` e ammirate il tramonto delle ${sunsetSun} al vicino Tempio di Debod (5 min a piedi)`}. Poi passeggiata su Gran Vía e cena finale per 6.`
        }
    );

    const day3 = {
        dayTitle: `${sunLabel} • El Rastro, ${isEaster ? 'Tamborrada, ' : ''}Bernabéu, Terrazza Riu & Debod`,
        badge: isEaster ? 'Pasqua + Bernabéu & Riu' : 'Bernabéu + Terrazza Riu',
        steps: day3Steps
    };

    // --- LUNEDÌ ---
    let day4;
    if (retClass.kind === 'early') {
        day4 = {
            dayTitle: `${monLabel} • Ritorno Mattina ${returnOption.airline} (${retClass.depTime} – ${retClass.arrTime})`,
            badge: `Rientro Mattina (${retClass.isT4 ? 'T4' : 'T1'})`,
            steps: [
                {
                    time: '07:50 – 08:45',
                    title: `Colazione Veloce & Check-out da ${stay.shortName}`,
                    detail: 'Chiusura valigie, caffè sotto casa e consegna chiavi.'
                },
                {
                    time: '08:50 – 09:35',
                    title: `Trasferimento al ${retClass.terminal}`,
                    detail: retClass.isT4 ? stay.toAirportT4 : stay.toAirportT1
                },
                {
                    time: `${retClass.depTime} – ${retClass.arrTime}`,
                    title: `Volo ${returnOption.airline} MAD → Napoli (NAP)`,
                    detail: `Partenza dal ${retClass.terminal} e rientro a Napoli a ora di pranzo.`
                }
            ]
        };
    } else if (retClass.kind === 'midday') {
        day4 = {
            dayTitle: `${monLabel} • Churros + Ritorno Pranzo ${returnOption.airline} (${retClass.depTime} – ${retClass.arrTime})`,
            badge: `Mattinata + Volo ${retClass.depTime}`,
            steps: [
                {
                    time: '08:35 – 10:00',
                    title: 'Check-out & Colazione con Churros a Sol',
                    detail: 'Check-out e ultima colazione con churros con chocolate da San Ginés + souvenir tra Sol e Plaza Mayor.'
                },
                {
                    time: '10:05 – 10:45',
                    title: `Trasferimento al ${retClass.terminal}`,
                    detail: retClass.isT4 ? stay.toAirportT4 : stay.toAirportT1
                },
                {
                    time: `${retClass.depTime} – ${retClass.arrTime}`,
                    title: `Volo ${returnOption.airline} MAD → Napoli (NAP)`,
                    detail: `Imbarco al ${retClass.terminal} e arrivo a Napoli nel primo pomeriggio.`
                }
            ]
        };
    } else if (retClass.kind === 'late_aft') {
        // Es. Lun 22 Marzo FR1306 17:25 – 20:00!
        day4 = {
            dayTitle: `${monLabel} • Mattinata + Pranzo a Madrid & Volo ${returnOption.airline} (${retClass.depTime} – ${retClass.arrTime})`,
            badge: 'Lunedì fino alle 14:45!',
            steps: [
                {
                    time: '09:30 – 10:15',
                    title: 'Check-out & Deposito Bagagli nei Locker',
                    detail: stay.lockerSpot
                },
                {
                    time: '10:30 – 13:15',
                    title: 'Museo Reina Sofía (Guernica) o Thyssen GRATIS (dalle 12:00) + Shopping',
                    detail: 'Tutti i negozi sono aperti: vedete il Guernica di Picasso al Reina Sofía (12€) o il Thyssen gratis del lunedì (dalle 12:00) e fate shopping su Gran Vía / Fuencarral.'
                },
                {
                    time: '13:20 – 14:40',
                    title: 'Ultimo Pranzo al Mercado de San Miguel & Ritiro Bagagli',
                    detail: 'Tapas veloci tra Mercado de San Miguel e Puerta del Sol e ritiro zaini dal locker entro le 14:40.'
                },
                {
                    time: '14:45 – 15:25',
                    title: `Trasferimento al ${retClass.terminal}`,
                    detail: retClass.isT4 ? stay.toAirportT4 : stay.toAirportT1
                },
                {
                    time: `${retClass.depTime} – ${retClass.arrTime}`,
                    title: `Volo ${returnOption.airline} MAD → Napoli (NAP)`,
                    detail: 'Orario comodissimo: rientro a Napoli alle 20:00 in tempo per cena a casa!'
                }
            ]
        };
    } else {
        day4 = {
            dayTitle: `${monLabel} • Lunedì Intero a Madrid + Ritorno Sera ${returnOption.airline} (${retClass.depTime} – ${retClass.arrTime})`,
            badge: 'Lunedì Pieno fino alle 17:15!',
            steps: [
                {
                    time: '09:30 – 10:15',
                    title: 'Check-out & Deposito Bagagli nei Locker',
                    detail: stay.lockerSpot
                },
                {
                    time: '10:30 – 13:30',
                    title: 'Museo Reina Sofía (Guernica), Thyssen GRATIS (12–16) & Shopping',
                    detail: 'A Madrid questo lunedì è feriale con tutti i negozi aperti: Guernica al Reina Sofía (12€) o Thyssen gratis (12:00–16:00) + shopping su Gran Vía e Calle Fuencarral.'
                },
                {
                    time: '13:45 – 16:45',
                    title: 'Ultimo Pranzo al Mercado de San Miguel & Churros a Puerta del Sol',
                    detail: 'Ultime tapas al Mercado de San Miguel / Plaza Mayor, churros da San Ginés e ritiro bagagli entro le 17:00.'
                },
                {
                    time: '17:15 – 18:00',
                    title: `Partenza per Barajas ${retClass.terminal}`,
                    detail: retClass.isT4 ? stay.toAirportT4 : stay.toAirportT1
                },
                {
                    time: `${retClass.depTime} – ${retClass.arrTime}`,
                    title: `Volo ${returnOption.airline} MAD (${retClass.isT4 ? 'T4' : 'T1'}) → Napoli (NAP)`,
                    detail: `Partenza dal ${retClass.terminal} e rientro a Napoli in serata.`
                }
            ]
        };
    }

    return [day1, day2, day3, day4];
}

// ============================================================================
// ITINERARIO SAB–MAR (27–30 MARZO 2027 • SABATO SANTO → MARTEDÌ)
// ============================================================================
function buildSatTueDays(flight, outClass, retClass, returnOption, stayId) {
    const stay = STAY_LOGISTICS[stayId];
    const isAfternoonArr = outClass.kind === 'afternoon' || outClass.kind === 'night';

    // GIORNO 1: SABATO 27 MARZO
    const day1 = isAfternoonArr
        ? {
              dayTitle: 'Sabato 27 Marzo • Arrivo Pomeridiano, Tapas & Serata al Teatro Kapital',
              badge: 'Sabato Sera + Kapital',
              steps: [
                  {
                      time: flight.departureTime,
                      title: `Volo ${flight.airline} NAP → MAD (${outClass.terminal})`,
                      detail: 'Volo diretto pomeridiano da Napoli e arrivo a Madrid alle 19:00.'
                  },
                  {
                      time: '19:20 – 20:30',
                      title: `Trasferimento e Check-in a ${stay.shortName}`,
                      detail: stay.fromAirportT1
                  },
                  {
                      time: '21:00 – Notte',
                      title: 'Cena di Tapas & Sabato Notte al Teatro Kapital (7 Piani!)',
                      detail: 'Cena tra Puerta del Sol / Huertas e serata ai 7 piani del Teatro Kapital in Calle de Atocha 125 (prevendita ~22–25€ con drink; stanotte scatta l’ora legale!).'
                  }
              ]
          }
        : {
              dayTitle: 'Sabato 27 Marzo • Arrivo Mattina, Centro Storico (Sol/Plaza Mayor/San Miguel) & Teatro Kapital',
              badge: outClass.kind === 'dawn' ? 'Sabato Intero dalle 08:45' : 'Top Orario 08:45–11:30',
              steps: [
                  {
                      time: flight.departureTime,
                      title: `Volo ${flight.airline} NAP → MAD (${outClass.terminal})`,
                      detail:
                          outClass.kind === 'dawn'
                              ? 'Decollo 06:00 e arrivo alle 08:45 al Terminal 4.'
                              : 'Decollo comodissimo alle 08:45 di sabato mattina (zero ferie venerdì!) e arrivo al Terminal 1 alle 11:30.'
                  },
                  {
                      time: outClass.kind === 'dawn' ? '09:15 – 14:45' : '12:00 – 14:45',
                      title: 'Locker Bagagli, Puerta del Sol, Plaza Mayor & Pranzo al Mercado de San Miguel',
                      detail: `${outClass.terminal.includes('T4') ? stay.fromAirportT4 : stay.fromAirportT1} Lasciate gli zaini nei locker (${stay.lockerSpot}) e godetevi subito Puerta del Sol (Km 0 e Orso), Plaza Mayor (bocadillo de calamares) e Mercado de San Miguel!`
                  },
                  {
                      time: '15:00 – 19:30',
                      title: `Check-in a ${stay.shortName}, Gran Vía & Barrio de las Letras`,
                      detail: `Entrate in appartamento (${stay.address}), breve relax e passeggiata lungo la Gran Vía, Callao e Plaza Santa Ana.`
                  },
                  {
                      time: '21:00 – Notte',
                      title: 'Cena di Gruppo & Sabato Notte al Teatro Kapital (7 Piani! • Ora legale)',
                      detail: 'Cena tra Malasaña / Huertas e serata clou al Teatro Kapital (Calle de Atocha 125, prevendita online ~22–25€ con drink entro le 01:00; stanotte 02:00→03:00 scatta l’ora legale).'
                  }
              ]
          };

    // GIORNO 2: DOMENICA 28 MARZO (PASQUA)
    const day2 = {
        dayTitle: 'Domenica 28 Marzo (Pasqua) • El Rastro, Tamborrada, Bernabéu, Terrazza Riu & Tempio di Debod',
        badge: 'Pasqua + Bernabéu & Riu',
        steps: [
            {
                time: '10:00 – 11:45',
                title: 'Mercato Domenicale di El Rastro',
                detail: 'Mattinata tra le bancarelle storiche di El Rastro a La Latina.'
            },
            {
                time: '12:00 – 12:45',
                title: 'Evento Speciale di Pasqua: Tamborrada in Plaza Mayor',
                detail: 'A mezzogiorno in Plaza Mayor sfilano le confraternite coi tamburi per la Tamborrada de Resurrección (gratis!).'
            },
            {
                time: '13:00 – 15:15',
                title: 'Vermut & Tapas in Calle Cava Baja (La Latina)',
                detail: 'Pranzo di tapas nelle taverne storiche di Calle Cava Baja e Mercado de la Cebada.'
            },
            {
                time: '15:45 – 18:15',
                title: 'Tour Stadio Santiago Bernabéu & Museo del Real Madrid',
                detail: 'Metro Linea 10 diretta fino a Santiago Bernabéu: Museo del Real Madrid con le 15 Champions League, panoramica sul nuovo stadio e Mega-Store (~35€ su realmadrid.com).'
            },
            {
                time: '18:30 – 00:30',
                title: 'Terrazza 360° Hotel Riu Plaza España, Tramonto al Tempio di Debod & Cena',
                detail: 'Metro L10 diretta in 8 min dal Bernabéu a Plaza de España: passerella in vetro al 27° piano della Terrazza 360° Riu Plaza España (~10€), tramonto delle 20:36 al Tempio di Debod (5 min a piedi) e cena.'
            }
        ]
    };

    // GIORNO 3: LUNEDÌ 29 MARZO (GIORNATA E SERATA INTERA SENZA CHECK-OUT!)
    const day3 = {
        dayTitle: 'Lunedì 29 Marzo • Palazzo Reale, Parco del Retiro, Prado & Guernica + Lunedì Sera Libero!',
        badge: 'Bonus Lunedì Intero!',
        steps: [
            {
                time: '09:45 – 12:45',
                title: 'Palazzo Reale di Madrid, Cattedrale dell’Almudena & Giardini di Sabatini',
                detail: 'Senza l’ansia di fare check-out oggi! Visita interna del Palazzo Reale (14€, oppure fascia gratuita lun–gio 17:00–19:00 per cittadini UE) e Almudena.'
            },
            {
                time: '13:00 – 14:45',
                title: 'Pranzo & Shopping (Lunedì Feriale a Madrid: Negozi Tutti Aperti!)',
                detail: 'Pranzo in centro e shopping tra Gran Vía e Calle Fuencarral (o Museo Thyssen GRATIS del lunedì 12:00–16:00).'
            },
            {
                time: '15:00 – 17:45',
                title: 'Plaza de Cibeles, Puerta de Alcalá & Parco del Retiro',
                detail: 'Noleggio di 2 barchette a remi sul lago grande del Retiro (~8€ a barca) e visita al Palacio de Cristal.'
            },
            {
                time: '18:00 – 20:30',
                title: 'Museo del Prado (Gratis 18–20) & Guernica al Reina Sofía (Gratis 19–21!)',
                detail: 'Il lunedì sera potete fare l’accoppiata perfetta: Prado gratis 18:00–20:00 o Reina Sofía gratis il lunedì 19:00–21:00 per vedere il Guernica di Picasso!'
            },
            {
                time: '21:00 – 00:30',
                title: 'Ultima Grande Cena & Serata Madrilena tra Chueca, Malasaña e Huertas',
                detail: 'Godetevi l’ultima notte a Madrid senza voli da prendere: cena prenotata per 6 e cocktail bar.'
            }
        ]
    };

    // GIORNO 4: MARTEDÌ 30 MARZO (RITORNO)
    let day4;
    if (retClass.kind === 'early') {
        // 11:45 Iberia T4
        day4 = {
            dayTitle: `Martedì 30 Marzo • Check-out & Volo ${returnOption.airline} (${retClass.depTime} – ${retClass.arrTime})`,
            badge: 'Rientro Mattina T4',
            steps: [
                {
                    time: '08:00 – 09:00',
                    title: `Colazione & Check-out da ${stay.shortName}`,
                    detail: 'Chiusura valigie e colazione sotto casa.'
                },
                {
                    time: '09:05 – 09:45',
                    title: `Trasferimento al ${retClass.terminal}`,
                    detail: stay.toAirportT4
                },
                {
                    time: `${retClass.depTime} – ${retClass.arrTime}`,
                    title: `Volo ${returnOption.airline} MAD (T4) → Napoli (NAP)`,
                    detail: 'Arrivo a Napoli alle 14:20.'
                }
            ]
        };
    } else if (retClass.kind === 'midday') {
        // 14:00 Ryanair FR1306 T1
        day4 = {
            dayTitle: `Martedì 30 Marzo • Churros da San Ginés + Volo ${returnOption.airline} (${retClass.depTime} – ${retClass.arrTime})`,
            badge: 'Mattinata Comoda (14:00)',
            steps: [
                {
                    time: '09:00 – 11:10',
                    title: 'Check-out, Churros da San Ginés & Ultimi Souvenir a Sol',
                    detail: 'Con il volo alle 14:00 vi svegliate con calma: check-out, colazione con churros con chocolate da San Ginés e ultimi acquisti tra Puerta del Sol e Plaza Mayor!'
                },
                {
                    time: '11:15 – 11:55',
                    title: `Trasferimento al ${retClass.terminal}`,
                    detail: retClass.isT4 ? stay.toAirportT4 : stay.toAirportT1
                },
                {
                    time: `${retClass.depTime} – ${retClass.arrTime}`,
                    title: `Volo ${returnOption.airline} MAD → Napoli (NAP)`,
                    detail: 'Decollo alle 14:00 e rientro a Napoli Capodichino alle 16:35.'
                }
            ]
        };
    } else {
        // 19:55 Iberia IB981 T4
        day4 = {
            dayTitle: `Martedì 30 Marzo • Martedì Pieno a Madrid + Volo Serale ${returnOption.airline} (${retClass.depTime} – ${retClass.arrTime})`,
            badge: 'Martedì Pieno (T4)',
            steps: [
                {
                    time: '09:45 – 10:15',
                    title: 'Check-out & Locker Bagagli',
                    detail: stay.lockerSpot
                },
                {
                    time: '10:30 – 16:45',
                    title: 'Quartiere Salamanca / Chueca, Ultimo Pranzo di Tapas & Churros',
                    detail: 'Giornata bonus intera per shopping, pranzo al Mercado de San Miguel / La Latina e ritiro valigie entro le 17:00.'
                },
                {
                    time: '17:10 – 17:55',
                    title: `Trasferimento al ${retClass.terminal}`,
                    detail: stay.toAirportT4
                },
                {
                    time: `${retClass.depTime} – ${retClass.arrTime}`,
                    title: `Volo ${returnOption.airline} MAD (T4) → Napoli (NAP)`,
                    detail: 'Rientro a Napoli alle 22:30.'
                }
            ]
        };
    }

    return [day1, day2, day3, day4];
}

export function buildMadridItinerary(flight, returnOption, stay, periodId = '26-29', periodFlights = null, periodStays = null) {
    if (!flight || !stay) return null;
    const ret = returnOption || flight.returnChoice || (flight.returnOptions && flight.returnOptions[0]);
    const retIndex = Math.max(
        0,
        (flight.returnOptions || []).findIndex((r) => r.id === ret?.id)
    );

    const fIdx = periodFlights ? Math.max(0, periodFlights.findIndex((f) => f.id === flight.id)) : 0;
    const sIdx = periodStays ? Math.max(0, periodStays.findIndex((s) => s.id === stay.id)) : 0;
    const groupNum = fIdx * 3 + sIdx + 1;
    const code = `${groupNum}${RETURN_LETTER[retIndex] || 'A'}`;

    const stayInfo = STAY_LOGISTICS[stay.id] || STAY_LOGISTICS['mad-copla-liria'];
    const outClass = classifyOutbound(flight);
    const retClass = classifyReturn(ret);

    // Ore effettive a Madrid (3 notti = 72h base; -1h cambio ora legale solo nei periodi 26-29 e 27-30)
    const dstLoss = periodId === '26-29' || periodId === '27-30' ? 1 : 0;
    const netHours = Math.max(36, Math.round(72 - outClass.arrH + retClass.depH - dstLoss));

    const days =
        periodId === '27-30'
            ? buildSatTueDays(flight, outClass, retClass, ret, stay.id)
            : buildFriMonDays(periodId, flight, outClass, retClass, ret, stay.id);

    return {
        code,
        groupNum,
        netHours,
        stayInfo,
        retClass,
        outboundTerminal: outClass.terminal,
        inboundTerminal: retClass.terminal,
        bookingTips: [
            periodId === '27-30'
                ? 'Palazzo Reale: prenotate online per Lunedì 29 marzo mattina (14€, oppure fascia gratis UE lun–gio 17:00–19:00!).'
                : outClass.kind === 'dawn' || outClass.kind === 'morning'
                  ? 'Palazzo Reale: prenotate online per Venerdì (14€), così alleggerite tutto il sabato!'
                  : 'Palazzo Reale: prenotate online per Sabato mattina ore 09:45–10:15 (14€).',
            'Tour Santiago Bernabéu & Museo Real Madrid: prenotate online lo slot di Domenica ore 15:45/16:00 su realmadrid.com (~35€).',
            'Teatro Kapital (Sabato notte): acquistate la prevendita online con drink (~22–25€, ingresso entro le 01:00) per saltare la fila.',
            'Terrazza 360° Hotel Riu Plaza España: salite ~45 min prima del tramonto (10€ all’ingresso dedicato al piano terra) per evitare coda agli ascensori.'
        ],
        days
    };
}

export function listAllMadridCombinations(periodObj, baggageMode = 'backpack') {
    if (!periodObj) return [];
    const combos = [];
    for (const rawFlight of periodObj.flights) {
        const returnOpts = rawFlight.returnOptions || [];
        for (const stay of periodObj.accommodations) {
            returnOpts.forEach((ret) => {
                const flightPrice = baggageMode === 'trolley' ? ret.priceTrolley : ret.priceBackpack;
                const totalPP = flightPrice + stay.pricePerPerson;
                const plan = buildMadridItinerary(
                    rawFlight,
                    ret,
                    stay,
                    periodObj.id,
                    periodObj.flights,
                    periodObj.accommodations
                );
                combos.push({
                    code: plan.code,
                    groupNum: plan.groupNum,
                    flight: rawFlight,
                    returnOption: ret,
                    stay,
                    flightPrice,
                    totalPP,
                    netHours: plan.netHours,
                    outboundTerminal: plan.outboundTerminal,
                    inboundTerminal: plan.inboundTerminal
                });
            });
        }
    }
    return combos.sort((a, b) => a.groupNum - b.groupNum || a.code.localeCompare(b.code));
}
