// Generatore completo degli itinerari di Madrid (Ven 26 – Lun 29 Marzo 2027, 6 persone)
// Copre tutte le 36 combinazioni: 3 voli di andata × 4 opzioni di ritorno × 3 alloggi.

const GROUP_INDEX = {
    'mad-w6__mad-copla-liria': 1,
    'mad-w6__mad-plenora': 2,
    'mad-w6__mad-jardin-angel': 3,
    'mad-fr__mad-copla-liria': 4,
    'mad-fr__mad-plenora': 5,
    'mad-fr__mad-jardin-angel': 6,
    'mad-ib__mad-copla-liria': 7,
    'mad-ib__mad-plenora': 8,
    'mad-ib__mad-jardin-angel': 9
};

const RETURN_LETTER = ['A', 'B', 'C', 'D'];

export const STAY_LOGISTICS = {
    'mad-copla-liria': {
        shortName: 'Copla Liria',
        address: 'Calle de la Princesa 22 (Plaza de España / Argüelles)',
        metro: 'Ventura Rodríguez (Linea 3 gialla, 2 min a piedi) e Plaza de España (Linee 3 e 10, 6 min a piedi)',
        lockerSpot: 'Locker automatici in zona Plaza de España / Calle de la Princesa (~5€ al giorno)',
        strengths:
            'A piedi da Gran Vía (6 min), Tempio di Debod (6 min), Malasaña (8 min) e Palazzo Reale (12 min); fuori dai blocchi stradali delle processioni di Sol.',
        fromAirportT1:
            '2 Taxi ufficiali bianchi (3 persone per auto, tariffa fissa centro 33€×2 = 11€ a testa, 25 min fino al portone senza blocchi stradali), oppure Metro L8 → Nuevos Ministerios → L10 fino a Plaza de España (~5€).',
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
        lockerSpot: 'Locker automatici alla Stazione di Atocha o Puerta del Sol (~5€, così lunedì non tornate a sud)',
        strengths:
            'Treno Cercanías C1/C10 diretto senza cambi da/per il T4; Linea 5 verde in 4 min a La Latina, 6 min a Ópera e 8 min a Gran Vía; domenica salita a piedi diretta a El Rastro.',
        fromAirportT1:
            '2 Taxi ufficiali a tariffa fissa 33€×2 = 11€ a testa (vale anche qui perché siete dentro l’anello M-30!): 22 min via M-30 Sud evitando tutto il traffico del centro.',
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
        metro: 'Sol (Linee 1, 2, 3 + Cercanías C3/C4, 5 min a piedi), Sevilla (L2, 4 min) e Antón Martín (L1, 5 min)',
        lockerSpot: 'Locker automatici H24 tra Plaza Santa Ana, Calle Huertas e Puerta del Sol (a 100 m dal portone)',
        strengths:
            '100% a piedi per tutto il weekend: Plaza Santa Ana a 80 metri, Sol a 5 min, Plaza Mayor a 8 min, Museo del Prado a 10 min e Retiro a 15 min.',
        fromAirportT1:
            'Attenzione Venerdì Santo (19:00–23:30) alle vie chiuse attorno a Sol: con 2 Taxi fissi (33€×2 = 11€ a testa) fatevi lasciare a Plaza Cánovas del Castillo (Neptuno) / lato Prado + 4 min a piedi, oppure Bus Express 203 fino a Cibeles + 8 min a piedi.',
        fromAirportT4:
            'Treno Cercanías C3 o C4 DIRETTO da Aeropuerto T4 a Puerta del Sol senza cambi in 25 minuti (~2,60€ a testa) + 5 min a piedi!',
        toAirportT1:
            '2 Taxi da Plaza Santa Ana / Calle Sevilla diretti al Terminal 1 (33€×2 = 11€ a testa, 25 min) oppure Bus Express 203 H24 da Plaza de Cibeles (8 min a piedi, 5€).',
        toAirportT4:
            'Camminate 5 min fino alla stazione di Puerta del Sol e prendete il treno Cercanías C3 o C4 DIRETTO fino ad Aeropuerto T4 senza cambi in 25 minuti (~2,60€ a testa)!'
    }
};

function classifyReturn(returnOption) {
    const time = returnOption?.time || '';
    const airline = (returnOption?.airline || '').toLowerCase();
    const isT4 = airline.includes('iberia');
    const terminal = isT4 ? 'Terminal 4 (T4)' : 'Terminal 1 (T1)';

    if (time.startsWith('11:30')) {
        return { kind: 'early_t4', terminal: 'Terminal 4 (T4)', depTime: '11:30', arrTime: '14:05' };
    }
    if (time.startsWith('12:50')) {
        return { kind: 'noon_t1', terminal: 'Terminal 1 (T1)', depTime: '12:50', arrTime: '15:25' };
    }
    if (time.startsWith('20:15')) {
        return { kind: 'eve_t4', terminal: 'Terminal 4 (T4)', depTime: '20:15', arrTime: '22:45' };
    }
    return { kind: 'eve_t1', terminal, depTime: '20:00', arrTime: '22:35' };
}

function buildFriday(flightId, stayId) {
    const stay = STAY_LOGISTICS[stayId];

    if (flightId === 'mad-ib') {
        // Iberia 06:00 - 08:45 (T4) -> Venerdì intero!
        const morningStart =
            stayId === 'mad-jardin-angel'
                ? 'Treno Cercanías C3/C4 diretto dal T4 a Sol in 25 min (~2,60€): lasciate le valigie in un locker tra Sol e Plaza Santa Ana (a 100 m da casa) e fate colazione con churros da San Ginés.'
                : stayId === 'mad-plenora'
                  ? 'Treno Cercanías C1/C10 diretto dal T4 ad Atocha o Pirámides (~2,60€): lasciate i bagagli nei locker di Atocha/Ópera così siete già in centro e fate colazione.'
                  : 'Dal T4 prendete 2 Taxi (11€ a testa) o Metro L8+L10 fino a Plaza de España: lasciate i bagagli nei locker di Plaza de España / Calle Princesa e fate colazione.';

        const eveningMove =
            stayId === 'mad-copla-liria'
                ? 'Uscite riposati da Copla Liria: a 6 min a piedi avete il Tempio di Debod per il tramonto delle 19:35, poi scendete lungo Gran Vía fino a Sol/Plaza Mayor per vedere le processioni del Venerdì Santo e cenate a Malasaña (rientro a piedi in 8 min).'
                : stayId === 'mad-plenora'
                  ? 'Da Pirámides prendete la Linea 5 fino a Plaza de España/Ópera per il tramonto delle 19:35 al Tempio di Debod, poi assistete alle processioni del Venerdì Santo tra Calle Mayor e Sol e cenate con tapas a La Latina (a 2 fermate L5 da casa).'
                  : 'Passeggiata (o 2 fermate L3 da Sol) fino al Tempio di Debod per il tramonto delle 19:35, poi rientrate a piedi tra Plaza Mayor, Sol e Huertas per vedere le processioni del Venerdì Santo e cenare sotto casa in Plaza Santa Ana.';

        return {
            dayTitle: 'Venerdì 26 Marzo • Venerdì Santo (Giornata Piena fin dal Mattino!)',
            badge: 'Bonus Giorno Intero',
            steps: [
                {
                    time: '04:15 – 08:45',
                    title: 'Volo Iberia NAP → MAD (Arrivo Terminal 4)',
                    detail: 'Decollo alle 06:00 da Napoli Capodichino e atterraggio alle 08:45 al Terminal 4 di Madrid Barajas.'
                },
                {
                    time: '09:10 – 10:30',
                    title: 'Trasferimento dal T4, Locker Bagagli & Colazione',
                    detail: morningStart
                },
                {
                    time: '10:45 – 13:15',
                    title: 'Palazzo Reale, Cattedrale dell’Almudena & Giardini di Sabatini',
                    detail: 'Visitate subito il Palazzo Reale (14€, prenotando online lo slot 10:45/11:00) e l’Almudena, alleggerendo tutto il programma del sabato.'
                },
                {
                    time: '13:30 – 15:00',
                    title: 'Pranzo di Tapas a La Latina',
                    detail: 'Scendete a piedi lungo Calle Bailén fino a Calle Cava Baja per huevos rotos, tortilla e croquetas.'
                },
                {
                    time: '15:15 – 18:15',
                    title: `Check-in a ${stay.shortName} & Siesta Strategica`,
                    detail: `Entrate in appartamento (${stay.address}) e riposate 2 ore per recuperare la sveglia all’alba.`
                },
                {
                    time: '18:30 – 00:30',
                    title: 'Tramonto al Tempio di Debod + Processioni del Venerdì Santo & Cena',
                    detail: eveningMove
                }
            ]
        };
    }

    if (flightId === 'mad-w6') {
        // Wizz Air 16:25 - 19:15 (T1)
        const nightPlan =
            stayId === 'mad-copla-liria'
                ? 'Uscite a piedi da Calle de la Princesa 22: in 8 min siete a Conde Duque / Malasaña per cenare da Pez Tortilla (tortilla cremosa, croquetas e birre), oppure scendete lungo Gran Vía fino a Sol per intercettare le processioni del Venerdì Santo. Dopocena in Plaza del Dos de Mayo e rientro a piedi in 8 min.'
                : stayId === 'mad-plenora'
                  ? 'Camminate 7 min fino alla metro Pirámides/Marqués de Vadillo (Linea 5 verde, fate la tessera Multi 10 corse ~6,10€) e in 4 minuti siete a La Latina! Cena nelle taverne storiche di Calle Cava Baja, salita a piedi (6 min) a Plaza Mayor per le processioni del Venerdì Santo e rientro in Metro L5 o 2 Uber (~3€ a testa).'
                  : 'Siete già nel cuore di Madrid! A 80 metri dal portone avete Plaza Santa Ana e Calle Echegaray, e a 5 min Puerta del Sol dove sfilano le processioni del Venerdì Santo. Tapas tra Cervecería Alemana / Fatigas del Querer, cocktail da Salmón Gurú e rientro a casa in 2 min a piedi.';

        return {
            dayTitle: 'Venerdì 26 Marzo • Venerdì Santo (Arrivo in Serata & Prima Movida)',
            badge: 'Arrivo Serale Comodo',
            steps: [
                {
                    time: '14:30 – 19:15',
                    title: 'Volo Wizz Air NAP → MAD (Arrivo Terminal 1)',
                    detail: 'Partenza da Napoli alle 16:25 e atterraggio al Terminal 1 di Madrid alle 19:15.'
                },
                {
                    time: '19:35 – 20:45',
                    title: `Trasferimento diretto e Check-in a ${stay.shortName}`,
                    detail: stay.fromAirportT1
                },
                {
                    time: '21:05 – 01:30',
                    title: 'Cena di Tapas, Processioni del Venerdì Santo & Prima Serata',
                    detail: nightPlan
                }
            ]
        };
    }

    // Ryanair 20:25 - 23:10 (T1)
    const lateArrivalNote =
        stayId === 'mad-copla-liria'
            ? 'Dopo il check-in a Calle de la Princesa 22 (avvisate prima l’host su Booking per l’arrivo dopo le 00:00!), se volete brindare avete i locali di Malasaña / Plaza de España a 6–8 min a piedi aperti fino alle 02:30.'
            : stayId === 'mad-plenora'
              ? 'Con 2 taxi via M-30 siete a Calle de Alejandro Dumas 30 già verso mezzanotte (avvisate prima l’host su Booking per i codici self check-in!): riposo immediato per partire carichi sabato alle 09:00.'
              : 'Dopo le 23:45 le processioni sono finite e i 2 taxi vi portano vicinissimo a Plaza Santa Ana (avvisate prima l’host per il check-in dopo le 00:00!). Appena scendete sotto casa, Calle Huertas e Plaza Santa Ana sono nel pieno della serata fino alle 02:30!';

    return {
        dayTitle: 'Venerdì 26 Marzo • Arrivo Notturno & Check-in Rapido',
        badge: 'Volo Più Economico',
        steps: [
            {
                time: '18:30 – 23:10',
                title: 'Volo Ryanair NAP → MAD (Arrivo Terminal 1)',
                detail: 'Cenate a Napoli o in aeroporto prima dell’imbarco; decollo 20:25 e arrivo al Terminal 1 alle 23:10.'
            },
            {
                time: '23:30 – 00:10',
                title: `2 Taxi diretti a ${stay.shortName} (11€ a testa)`,
                detail: 'A quest’ora evitate la metro coi cambi: con 2 taxi ufficiali a tariffa fissa centro (33€×2) arrivate in ~22–25 minuti direttamente all’alloggio.'
            },
            {
                time: '00:15 – 01:45',
                title: 'Self Check-in & Brindisi di Benvenuto (o Riposo)',
                detail: lateArrivalNote
            }
        ]
    };
}

function buildSaturday(flightId, stayId) {
    const alreadyDidPalace = flightId === 'mad-ib';

    const morningMove =
        stayId === 'mad-copla-liria'
            ? alreadyDidPalace
                ? 'Scendete a piedi lungo Gran Vía (o 2 fermate L3 da Ventura Rodríguez a Sol): churros da San Ginés, Puerta del Sol (Km 0), Plaza Mayor, Mercado de San Miguel e passeggiata letteraria nel Barrio de las Letras.'
                : 'Partite a piedi da Copla Liria passando per i Giardini di Sabatini (10 min): visita interna del Palazzo Reale (slot 09:45 prenotato online, 14€) e Almudena, poi Calle Mayor fino a Mercado de San Miguel, Plaza Mayor e Puerta del Sol.'
            : stayId === 'mad-plenora'
              ? alreadyDidPalace
                  ? 'Metro Linea 5 da Pirámides a Ópera/Callao (6–8 min): churros da San Ginés, Puerta del Sol (Km 0), Plaza Mayor, Mercado de San Miguel e giro tra Plaza Santa Ana e Calle Huertas.'
                  : 'Metro Linea 5 da Pirámides a Ópera (6 min): visita interna del Palazzo Reale (slot 09:45, 14€) e Almudena, poi a piedi a Mercado de San Miguel, Plaza Mayor (bocadillo de calamares) e Puerta del Sol.'
              : alreadyDidPalace
                ? 'Uscite a piedi da Calle Núñez de Arce: Puerta del Sol (5 min), churros da San Ginés, Plaza Mayor, Mercado de San Miguel e passeggiata rilassata tra Barrio de las Letras e Chueca.'
                : 'Tutto a piedi da casa vostra: Puerta del Sol (5 min) → Plaza Mayor → Mercado de San Miguel → Cattedrale dell’Almudena e visita interna del Palazzo Reale (slot 10:30, 14€).';

    const afternoonReturn =
        stayId === 'mad-copla-liria'
            ? 'Rientro rapido con Metro L3 a Ventura Rodríguez (2 min da casa) per doccia; cena e pre-serata tra Malasaña/Chueca, poi serata clou al Teatro Kapital (7 piani di musica in Calle de Atocha 125: Metro L3 diretta o 2 taxi ~4€ a testa; prevendita online ~22–25€ con drink entro le 01:00).'
            : stayId === 'mad-plenora'
              ? 'Da Atocha (8 min dal Prado) treno Cercanías fino a Pirámides in 5 minuti per doccia a Plenora; cena a La Latina/Huertas e serata clou al Teatro Kapital (7 piani di musica in Calle de Atocha 125, a 5 min di Uber da casa ~3,50€ a testa; prevendita online ~22–25€ con drink).'
              : 'Dal Prado tornate a piedi a casa in soli 10 minuti attraversando Huertas! Doccia, cena tra Plaza Santa Ana e Huertas e serata clou al Teatro Kapital (7 piani di musica in Calle de Atocha 125, raggiungibile in 12 min a piedi da casa; prevendita online ~22–25€ con drink).';

    return {
        dayTitle: 'Sabato 27 Marzo • Palazzo Reale, Sol, Plaza Mayor, San Miguel, Retiro, Prado & Teatro Kapital',
        badge: 'Giornata Clou + Kapital',
        steps: [
            {
                time: '09:30 – 12:45',
                title: alreadyDidPalace
                    ? 'Puerta del Sol (Km 0), Plaza Mayor, Mercado de San Miguel & San Ginés'
                    : 'Palazzo Reale, Almudena, Mercado de San Miguel, Plaza Mayor & Puerta del Sol',
                detail: morningMove
            },
            {
                time: '13:00 – 14:30',
                title: 'Pranzo Tipico tra Plaza Mayor e Mercado de San Miguel',
                detail: 'Bocadillo de calamares da La Campana (Plaza Mayor), tapas gourmet al Mercado de San Miguel oppure Takos al Pastor / El Tigre.'
            },
            {
                time: '15:00 – 17:45',
                title: 'Plaza de Cibeles, Puerta de Alcalá & Parco del Retiro',
                detail: 'Noleggiate 2 barche a remi sul lago grande del Retiro (~8€ a barca, 3 amici per barca) e visitate lo scenografico Palacio de Cristal.'
            },
            {
                time: '18:00 – 20:00',
                title: 'Museo del Prado (Fascia Gratuita 18:00–20:00 o Salta-Fila)',
                detail: 'Ingresso gratuito serale mettendosi in coda alle 17:35 (oppure biglietto online 15€ senza attesa per Velázquez, Goya e Bosch).'
            },
            {
                time: '21:00 – Notte',
                title: 'Cena, Pre-Serata & Notte al Teatro Kapital (7 Piani! • Stanotte scatta l’ora legale)',
                detail: afternoonReturn
            }
        ]
    };
}

function buildSunday(flightId, stayId) {
    const alreadyDidDebod = flightId === 'mad-ib';

    const rastroStart =
        stayId === 'mad-plenora'
            ? 'Plus della vostra zona: uscite a piedi da Plenora attraversando Madrid Río e Puerta de Toledo (15 min) ed entrate direttamente nel mercato domenicale El Rastro risalendolo verso La Latina!'
            : stayId === 'mad-copla-liria'
              ? 'Metro Linea 3 da Ventura Rodríguez a Lavapiés/Embajadores (8 min) per immergervi tra le centinaia di bancarelle storiche di El Rastro.'
              : 'Camminate 10–12 min da casa passando per Tirso de Molina ed entrate nel cuore del mercato domenicale El Rastro.';

    const sunsetStep = alreadyDidDebod
        ? 'Dal Bernabéu prendete la Metro Linea 10 diretta in 8 min fino a Plaza de España e salite alla Terrazza 360° dell’Hotel Riu Plaza España (27° piano con passerella di vetro sospesa a 100 m, ingresso ~10€) per aperitivo e tramonto delle 20:36 su tutta la Gran Vía!'
        : stayId === 'mad-copla-liria'
          ? 'Dal Bernabéu prendete la Metro Linea 10 diretta in 8 min a Plaza de España (a 400 m da casa!): salite alla Terrazza 360° dell’Hotel Riu Plaza España (27° piano con passerella in vetro sospesa, ~10€) e poi camminate 5 min fino al Tempio di Debod per il tramonto delle 20:36.'
          : 'Dal Bernabéu prendete la Metro Linea 10 diretta in 8 min a Plaza de España: salite alla Terrazza 360° dell’Hotel Riu Plaza España (27° piano con passerella in vetro sospesa, ~10€), ammirate il tramonto delle 20:36 al vicino Tempio di Debod (5 min a piedi) e scendete lungo la Gran Vía illuminata.';

    return {
        dayTitle: 'Domenica 28 Marzo (Pasqua) • El Rastro, Plaza Mayor, Bernabéu, Terrazza Riu & Tempio di Debod',
        badge: 'Pasqua + Bernabéu & Riu',
        steps: [
            {
                time: '10:00 – 11:45',
                title: 'Mercato Domenicale di El Rastro',
                detail: rastroStart
            },
            {
                time: '12:00 – 12:45',
                title: 'Evento Speciale di Pasqua: Tamborrada in Plaza Mayor',
                detail: 'A mezzogiorno in punto in Plaza Mayor sfilano le confraternite coi tamburi per la spettacolare Tamborrada de Resurrección (gratis!).'
            },
            {
                time: '13:00 – 15:15',
                title: 'Vermut & Tapas Crawl in Calle Cava Baja (La Latina)',
                detail: 'Il rito domenicale madrileno: giro di taverne tra Casa Lucas, Txirimiri, Juana La Loca ed El Viajero (e passaggio al Mercado de la Cebada).'
            },
            {
                time: '15:45 – 18:15',
                title: 'Tour Stadio Santiago Bernabéu & Museo del Real Madrid',
                detail:
                    stayId === 'mad-copla-liria'
                        ? 'Metro Linea 10 diretta da Plaza de España / Tribunales in 10 min fino a Santiago Bernabéu: visita al Museo del Real Madrid (le 15 Champions League e i Palloni d’Oro), vista panoramica sul nuovo stadio retrattile e Mega-Store ufficiale (~35€ online su realmadrid.com).'
                        : 'Metro L10 (da Alonso Martínez/Tribunales) o Cercanías da Sol/Pirámides a Nuevos Ministerios in 12 min fino a Santiago Bernabéu: visita al Museo del Real Madrid con le 15 Champions League, vista panoramica sul nuovo stadio e Mega-Store (~35€ online su realmadrid.com).'
            },
            {
                time: '18:30 – 00:30',
                title: alreadyDidDebod
                    ? 'Terrazza 360° Hotel Riu Plaza España, Gran Vía & Ultima Cena di Gruppo'
                    : 'Terrazza 360° Hotel Riu Plaza España, Tramonto al Tempio di Debod & Ultima Cena',
                detail: `${sunsetStep} Poi cena finale prenotata per 6 tra Gran Vía, Puerta del Sol e Huertas (es. Rosi La Loca, Inclán Brutal Bar o Arrocería Marina Ventura).`
            }
        ]
    };
}

function buildMonday(returnOption, stayId) {
    const stay = STAY_LOGISTICS[stayId];
    const ret = classifyReturn(returnOption);

    if (ret.kind === 'early_t4') {
        return {
            dayTitle: `Lunedì 29 Marzo • Ritorno Mattina ${returnOption.airline} (${ret.depTime} – ${ret.arrTime} • ${ret.terminal})`,
            badge: 'Rientro Mattutino T4',
            steps: [
                {
                    time: '07:50 – 08:40',
                    title: `Sveglia, Colazione Veloce & Check-out da ${stay.shortName}`,
                    detail: 'Chiusura bagagli, caffè e cornetto sotto casa e consegna chiavi entro le 08:40.'
                },
                {
                    time: '08:45 – 09:25',
                    title: `Trasferimento diretto al ${ret.terminal}`,
                    detail: stay.toAirportT4
                },
                {
                    time: '11:30 – 14:05',
                    title: `Volo ${returnOption.airline} MAD (T4) → Napoli (NAP)`,
                    detail: 'Controlli di sicurezza al T4 entro le 09:40, decollo 11:30 e arrivo a Napoli alle 14:05.'
                }
            ]
        };
    }

    if (ret.kind === 'noon_t1') {
        const morningChurros =
            stayId === 'mad-plenora'
                ? 'Check-out alle 08:35 e colazione rilassata con vista sul parco Madrid Río (oppure salita rapida in taxi/L5 a Ópera per i churros di San Ginés).'
                : 'Check-out alle 08:35 portando con voi i bagagli e colazione storica con churros con chocolate da Chocolatería San Ginés + ultimi souvenir a Sol.';

        return {
            dayTitle: `Lunedì 29 Marzo • Ritorno Pranzo ${returnOption.airline} (${ret.depTime} – ${ret.arrTime} • ${ret.terminal})`,
            badge: 'Mattinata Leggera T1',
            steps: [
                {
                    time: '08:35 – 09:55',
                    title: 'Check-out & Colazione con Churros',
                    detail: morningChurros
                },
                {
                    time: '10:00 – 10:35',
                    title: `Trasferimento al ${ret.terminal}`,
                    detail: stay.toAirportT1
                },
                {
                    time: '12:50 – 15:25',
                    title: `Volo ${returnOption.airline} MAD (T1) → Napoli (NAP)`,
                    detail: 'Controlli al T1 entro le 10:50, imbarco e arrivo a Napoli Capodichino alle 15:25.'
                }
            ]
        };
    }

    // Ritorno serale (20:00 T1 Wizz Air oppure 20:15 T4 Iberia)
    const isT4 = ret.kind === 'eve_t4';
    return {
        dayTitle: `Lunedì 29 Marzo • Lunedì Intero a Madrid + Ritorno Sera ${returnOption.airline} (${ret.depTime} – ${ret.arrTime} • ${ret.terminal})`,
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
                detail: 'A Madrid il Lunedì di Pasquetta è feriale (negozi tutti aperti!): Guernica di Picasso al Reina Sofía (12€) o ingresso gratuito del lunedì al Thyssen (12:00–16:00), più shopping su Gran Vía e Calle Fuencarral.'
            },
            {
                time: '13:45 – 16:45',
                title: 'Ultimo Pranzo al Mercado de San Miguel & Churros a Puerta del Sol',
                detail: 'Ultime tapas al Mercado de San Miguel / Plaza Mayor, churros con chocolate da San Ginés e foto finale a Puerta del Sol prima di ritirare i bagagli dal locker entro le 17:00.'
            },
            {
                time: '17:15 – 18:00',
                title: `Partenza per Barajas ${ret.terminal}`,
                detail: isT4 ? stay.toAirportT4 : stay.toAirportT1
            },
            {
                time: `${ret.depTime} – ${ret.arrTime}`,
                title: `Volo ${returnOption.airline} MAD (${isT4 ? 'T4' : 'T1'}) → Napoli (NAP)`,
                detail: `Attenzione al terminal: questo volo parte dal ${ret.terminal}! Rientro a Napoli in serata.`
            }
        ]
    };
}

export function buildMadridItinerary(flight, returnOption, stay) {
    if (!flight || !stay) return null;
    const ret = returnOption || flight.returnChoice || (flight.returnOptions && flight.returnOptions[0]);
    const retIndex = Math.max(
        0,
        (flight.returnOptions || []).findIndex((r) => r.id === ret?.id)
    );
    const groupNum = GROUP_INDEX[`${flight.id}__${stay.id}`] || 1;
    const code = `${groupNum}${RETURN_LETTER[retIndex] || 'A'}`;
    const stayInfo = STAY_LOGISTICS[stay.id] || STAY_LOGISTICS['mad-copla-liria'];
    const retClass = classifyReturn(ret);

    // Calcolo ore nette approssimative a Madrid
    const arrHour = flight.id === 'mad-ib' ? 8.75 : flight.id === 'mad-w6' ? 19.25 : 23.15;
    const depHour =
        retClass.kind === 'early_t4' ? 11.5 : retClass.kind === 'noon_t1' ? 12.83 : 20.0;
    const netHours = Math.round(72 - arrHour + depHour - 1); // -1 per cambio ora legale

    return {
        code,
        groupNum,
        netHours,
        stayInfo,
        retClass,
        outboundTerminal: flight.id === 'mad-ib' ? 'Terminal 4 (T4)' : 'Terminal 1 (T1)',
        inboundTerminal: retClass.terminal,
        bookingTips: [
            flight.id === 'mad-ib'
                ? 'Palazzo Reale: prenotate online per Venerdì 26 marzo ore 10:45/11:00 (14€).'
                : 'Palazzo Reale: prenotate online per Sabato 27 marzo ore 09:45–10:30 (14€).',
            'Tour Santiago Bernabéu & Museo Real Madrid: prenotate online lo slot di Domenica 28 ore 16:00 su realmadrid.com (~35€).',
            'Teatro Kapital (Sabato notte): acquistate la prevendita online con drink incluso (~22–25€, ingresso entro le 01:00) per saltare la fila di Pasqua.',
            flight.id === 'mad-fr'
                ? `Arrivo notturno (23:10): avvisate subito ${stay.name} su Booking per il self check-in dopo mezzanotte!`
                : stay.id === 'mad-jardin-angel' && flight.id === 'mad-w6'
                  ? 'Venerdì Santo sera: vie attorno a Sol chiuse alle auto 19:00–23:30, fate fermare i taxi a Plaza Neptuno / lato Prado (4 min a piedi).'
                  : retClass.kind.startsWith('eve')
                    ? 'Lunedì con volo serale: Guernica al Reina Sofía (12€) o Museo Thyssen GRATIS il lunedì 12:00–16:00!'
                    : 'Museo del Prado: sabato gratis 18:00–20:00 (in fila alle 17:35) oppure salta-fila 15€ online.'
        ],
        days: [
            buildFriday(flight.id, stay.id),
            buildSaturday(flight.id, stay.id),
            buildSunday(flight.id, stay.id),
            buildMonday(ret, stay.id)
        ]
    };
}

export function listAllMadridCombinations(madridCity, baggageMode = 'backpack') {
    if (!madridCity) return [];
    const combos = [];
    for (const rawFlight of madridCity.flights) {
        const returnOpts = rawFlight.returnOptions || [];
        for (const stay of madridCity.accommodations) {
            returnOpts.forEach((ret) => {
                const flightPrice =
                    baggageMode === 'trolley' ? ret.priceTrolley : ret.priceBackpack;
                const totalPP = flightPrice + stay.pricePerPerson;
                const plan = buildMadridItinerary(rawFlight, ret, stay);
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
