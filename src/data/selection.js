// Criteri di selezione degli alloggi: ogni struttura mostrata deve superarli tutti.
// Le soglie sono qui in un unico punto, così si possono cambiare facilmente.

export const SELECTION_CRITERIA = {
    minReviewScore: 8.0, // voto medio Booking.com (su 10)
    minReviewCount: 100, // sotto questa soglia il voto è poco affidabile
    maxDistanceKm: 3, // distanza in linea d'aria dal centro della città
    // Voto "corretto" (media bayesiana): con poche recensioni il voto viene
    // avvicinato a un valore prudente, così 9.5 con 20 recensioni non batte
    // 8.8 con 1.000 recensioni.
    priorScore: 7.5,
    priorWeight: 100
};

// Punto di riferimento "centro" per ogni città
export const CITY_CENTERS = {
    madrid: { name: 'Puerta del Sol', lat: 40.4169, lon: -3.7035 },
    lisbona: { name: 'Rossio', lat: 38.7139, lon: -9.1394 },
    valencia: { name: 'Plaça de l’Ajuntament', lat: 39.4697, lon: -0.3763 },
    amsterdam: { name: 'Piazza Dam', lat: 52.3731, lon: 4.8926 },
    siviglia: { name: 'Cattedrale', lat: 37.3858, lon: -5.9931 }
};

export const distanceKm = (a, b) => {
    const R = 6371;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const h =
        Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
};

export const adjustedScore = (score, count) => {
    const { priorScore, priorWeight } = SELECTION_CRITERIA;
    if (!score || !count) return null;
    return (count * score + priorWeight * priorScore) / (count + priorWeight);
};

const fmtNum = (n) => n.toLocaleString('it-IT');

// Valuta un alloggio rispetto ai criteri. Restituisce i singoli controlli e l'esito.
export const evaluateStay = (stay, cityId) => {
    const c = SELECTION_CRITERIA;
    const center = CITY_CENTERS[cityId];
    const dist = center && stay.lat != null ? distanceKm(center, stay) : null;
    const hasScore = typeof stay.reviewScore === 'number';
    const hasCount = typeof stay.reviewCount === 'number';

    const checks = [
        {
            id: 'score',
            label: `Voto ≥ ${c.minReviewScore.toFixed(1)}`,
            value: hasScore ? `${stay.reviewScore.toFixed(1)}/10` : 'n.d.',
            ok: hasScore && stay.reviewScore >= c.minReviewScore
        },
        {
            id: 'count',
            label: `≥ ${c.minReviewCount} recensioni`,
            value: hasCount ? fmtNum(stay.reviewCount) : 'nessuna',
            ok: hasCount && stay.reviewCount >= c.minReviewCount
        },
        {
            id: 'distance',
            label: `≤ ${c.maxDistanceKm} km da ${center?.name ?? 'centro'}`,
            value: dist != null ? `${dist.toFixed(1).replace('.', ',')} km` : 'n.d.',
            ok: dist != null && dist <= c.maxDistanceKm
        },
        {
            id: 'verified',
            label: 'Prezzo e disponibilità verificati per 6',
            value: stay.verifiedOn ?? 'no',
            ok: Boolean(stay.verifiedOn)
        }
    ];

    return {
        checks,
        passes: checks.every((ch) => ch.ok),
        distanceKm: dist,
        adjustedScore: hasScore && hasCount ? adjustedScore(stay.reviewScore, stay.reviewCount) : null
    };
};
