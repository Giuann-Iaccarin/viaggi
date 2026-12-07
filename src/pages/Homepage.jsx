import {
    AlertTriangle,
    Award,
    Backpack,
    Building2,
    Calendar,
    CheckCircle2,
    ChevronLeft,
    Compass,
    ExternalLink,
    Home,
    Luggage,
    MapPin,
    Moon,
    Plane,
    Sparkles,
    Star,
    Sun,
    Train,
    Users,
    X
} from 'lucide-react';
import { useState } from 'react';
import travelData from '../data/travelData';

export default function Homepage() {
    // 'backpack' = Solo zainetto | 'trolley' = Zainetto + Trolley 10 kg
    const [baggageMode, setBaggageMode] = useState('backpack');
    const [stayFilter, setStayFilter] = useState('all'); // 'all' | 'house' | 'hotel'
    const [onlyDirectFlights, setOnlyDirectFlights] = useState(false);
    const [sortBy, setSortBy] = useState('rank'); // 'rank' | 'price'
    const [selectedCityId, setSelectedCityId] = useState(null);
    const [customFlightByCity, setCustomFlightByCity] = useState({});
    const [customStayByCity, setCustomStayByCity] = useState({});
    const [selectedImage, setSelectedImage] = useState(null);

    const { meta, destinations } = travelData;
    const targetBudget = meta.targetBudgetPerPerson || 400;
    const maxBudget = meta.budgetPerPerson || 500;

    const getFlightPrice = (flight) =>
        baggageMode === 'trolley' ? flight.priceTrolley : flight.priceBackpack;

    const getFilteredFlights = (city) => {
        const list = onlyDirectFlights ? city.flights.filter((f) => f.direct) : city.flights;
        return list.length > 0 ? list : city.flights;
    };

    const getFilteredStays = (city) => {
        if (stayFilter === 'all') return city.accommodations;
        const list = city.accommodations.filter((a) => a.category === stayFilter);
        return list.length > 0 ? list : city.accommodations;
    };

    const getBestComboForCity = (city) => {
        const flights = getFilteredFlights(city);
        const stays = getFilteredStays(city);

        const cheapestFlight = [...flights].sort((a, b) => getFlightPrice(a) - getFlightPrice(b))[0];
        const recommendedFlight =
            flights.find((f) => f.recommended) || cheapestFlight;

        const cheapestStay = [...stays].sort((a, b) => a.pricePerPerson - b.pricePerPerson)[0];
        const recommendedStay =
            stays.find((s) => s.recommended) || cheapestStay;

        const minTotalPerPerson = getFlightPrice(cheapestFlight) + cheapestStay.pricePerPerson;
        const recTotalPerPerson = getFlightPrice(recommendedFlight) + recommendedStay.pricePerPerson;

        return {
            cheapestFlight,
            cheapestStay,
            recommendedFlight,
            recommendedStay,
            minTotalPerPerson,
            recTotalPerPerson
        };
    };

    const sortedDestinations = [...destinations].sort((a, b) => {
        if (sortBy === 'price') {
            return getBestComboForCity(a).recTotalPerPerson - getBestComboForCity(b).recTotalPerPerson;
        }
        return a.rank - b.rank;
    });

    const selectedCity = destinations.find((d) => d.id === selectedCityId) || null;

    const getActiveCitySelection = (city) => {
        const combo = getBestComboForCity(city);
        const flight =
            city.flights.find((f) => f.id === customFlightByCity[city.id]) || combo.recommendedFlight;
        const stay =
            city.accommodations.find((s) => s.id === customStayByCity[city.id]) || combo.recommendedStay;
        const flightPrice = getFlightPrice(flight);
        const totalPerPerson = flightPrice + stay.pricePerPerson;
        const totalGroup = totalPerPerson * meta.guests;

        return {
            flight,
            stay,
            flightPrice,
            totalPerPerson,
            totalGroup,
            withinTarget: totalPerPerson <= targetBudget,
            withinMax: totalPerPerson <= maxBudget
        };
    };

    const renderBudgetPill = (totalPP) => {
        if (totalPP <= targetBudget) {
            return (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Entro {targetBudget}€ (-{targetBudget - totalPP}€)
                </span>
            );
        }
        if (totalPP <= maxBudget) {
            return (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Entro {maxBudget}€ (+{totalPP - targetBudget}€ su {targetBudget}€)
                </span>
            );
        }
        return (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800">
                <AlertTriangle className="w-3.5 h-3.5" />
                +{totalPP - maxBudget}€ oltre {maxBudget}€
            </span>
        );
    };

    const renderBaggageToggle = () => (
        <div className="inline-flex items-center p-1.5 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-white/15 shadow-xl">
            <button
                type="button"
                onClick={() => setBaggageMode('backpack')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    baggageMode === 'backpack'
                        ? 'bg-linear-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-md'
                        : 'text-slate-200 hover:text-white'
                }`}
            >
                <Backpack className="w-4 h-4" />
                <span>Solo Zainetto</span>
            </button>
            <button
                type="button"
                onClick={() => setBaggageMode('trolley')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    baggageMode === 'trolley'
                        ? 'bg-linear-to-r from-amber-400 to-orange-500 text-slate-950 shadow-md'
                        : 'text-slate-200 hover:text-white'
                }`}
            >
                <Luggage className="w-4 h-4" />
                <span>Zainetto + Trolley 10kg</span>
            </button>
        </div>
    );

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50/50 to-indigo-50 text-slate-900">
            {/* Sticky Header con Toggle Bagaglio sempre accessibile */}
            <header className="sticky top-0 z-40 bg-linear-to-r from-slate-950 via-indigo-950 to-blue-950 text-white shadow-xl border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                        <div className="flex items-center justify-between gap-3">
                            <div
                                onClick={() => setSelectedCityId(null)}
                                className="flex items-center gap-3 cursor-pointer group"
                            >
                                <div className="p-2.5 bg-white/10 rounded-xl group-hover:bg-white/20 transition">
                                    <Plane className="w-6 h-6 text-cyan-300" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">
                                            Viaggio Marzo 2027
                                        </h1>
                                        <span className="hidden sm:inline-block px-2.5 py-0.5 text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full">
                                            Target {targetBudget}€ (Max {maxBudget}€)
                                        </span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-blue-200">
                                        {meta.period} • Da {meta.departureAirport} • {meta.guests} Persone
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
                            <div className="text-xs text-blue-200 hidden xl:block">
                                Bagaglio selezionato:
                            </div>
                            {renderBaggageToggle()}
                        </div>
                    </div>
                </div>
            </header>

            {/* VISTA PRINCIPALE: CONFRONTO 5 METE */}
            {!selectedCity && (
                <>
                    {/* Hero Section */}
                    <section className="relative overflow-hidden bg-linear-to-b from-indigo-950 via-blue-900 to-slate-900 text-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
                            <div className="max-w-4xl">
                                <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm text-cyan-200 mb-4">
                                    <Sparkles className="w-4 h-4 text-amber-300" />
                                    <span>Preventivi aggiornati per 6 Persone • Obiettivo ≤ 400€ (Max 500€)</span>
                                </div>
                                <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
                                    5 Mete a Confronto per il Gruppo da{' '}
                                    <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-300 to-amber-300">
                                        {meta.guests} Persone
                                    </span>
                                </h2>
                                <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed mb-6">
                                    Confronto per <strong>Venerdì 26 – Lunedì 29 Marzo 2027 (3 notti)</strong>{' '}
                                    con partenza da <strong>Napoli (NAP)</strong>. Tutte le strutture sono state
                                    trovate tramite Cozycozy e collegate direttamente a{' '}
                                    <strong>Booking.com</strong> e <strong>Airbnb</strong> (solo appartamenti interi
                                    per 6 ospiti o hotel/aparthotel centrali con 2–3 camere private, zero ostelli).
                                </p>

                                {/* Pill Info */}
                                <div className="flex flex-wrap gap-3 text-xs sm:text-sm">
                                    <div className="flex items-center gap-2 px-3.5 py-2 bg-white/10 rounded-xl border border-white/10">
                                        <Calendar className="w-4 h-4 text-cyan-300" />
                                        <span>Ven 26 – Lun 29 Mar 2027 (3 notti)</span>
                                    </div>
                                    <div className="flex items-center gap-2 px-3.5 py-2 bg-white/10 rounded-xl border border-white/10">
                                        <Users className="w-4 h-4 text-cyan-300" />
                                        <span>{meta.guests} Adulti (prezzi a persona e ×{meta.guests})</span>
                                    </div>
                                    <div className="flex items-center gap-2 px-3.5 py-2 bg-emerald-500/20 text-emerald-200 rounded-xl border border-emerald-400/30 font-semibold">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                                        <span>Target ≤ {targetBudget}€ • Tetto max {maxBudget}€</span>
                                    </div>
                                </div>
                            </div>

                            {/* Nota Pasqua / Vantaggio 6 persone */}
                            <div className="mt-6 p-4 rounded-2xl bg-amber-500/15 border border-amber-300/30 flex items-start gap-3 max-w-4xl">
                                <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                                <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
                                    <strong>Nota importante:</strong> {meta.easterNote}
                                </p>
                            </div>
                        </div>
                    </section>

                    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
                        {/* Tabella Comparativa Rapida */}
                        <section className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
                            <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                <div>
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                                        <Award className="w-6 h-6 text-indigo-600" />
                                        Classifica Rapida Qualità / Prezzo ({meta.guests} Persone)
                                    </h3>
                                    <p className="text-sm text-slate-600 mt-1">
                                        Prezzi calcolati in modalità{' '}
                                        <strong className="text-indigo-700">
                                            {baggageMode === 'trolley'
                                                ? 'Zainetto + Trolley 10 kg'
                                                : 'Solo Zainetto'}
                                        </strong>{' '}
                                        • Verde = entro {targetBudget}€ • Giallo = tra {targetBudget}€ e {maxBudget}€
                                    </p>
                                </div>

                                {/* Filtri Rapidi */}
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <select
                                        value={stayFilter}
                                        onChange={(e) => setStayFilter(e.target.value)}
                                        className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold border border-slate-200 focus:outline-none"
                                    >
                                        <option value="all">Tutti gli alloggi (Case + Hotel)</option>
                                        <option value="house">Solo Case / Appartamenti interi</option>
                                        <option value="hotel">Solo Hotel / Suite (camere private)</option>
                                    </select>

                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold border border-slate-200 focus:outline-none"
                                    >
                                        <option value="rank">Ordina: Qualità/Prezzo</option>
                                        <option value="price">Ordina: Prezzo più basso</option>
                                    </select>

                                    <button
                                        type="button"
                                        onClick={() => setOnlyDirectFlights((v) => !v)}
                                        className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                                            onlyDirectFlights
                                                ? 'bg-indigo-600 text-white border-indigo-600'
                                                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                                        }`}
                                    >
                                        ✈️ Solo Voli Diretti
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                                            <th className="py-3.5 px-5">Meta</th>
                                            <th className="py-3.5 px-4">Volo A/R ({baggageMode === 'trolley' ? 'con Trolley' : 'Zainetto'})</th>
                                            <th className="py-3.5 px-4">Casa/Hotel (3 notti ÷ {meta.guests})</th>
                                            <th className="py-3.5 px-4">Posizione Centro</th>
                                            <th className="py-3.5 px-4">Totale / Persona</th>
                                            <th className="py-3.5 px-4">Totale {meta.guests} Persone</th>
                                            <th className="py-3.5 px-5 text-right">Target {targetBudget}€ / Max {maxBudget}€</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-sm">
                                        {sortedDestinations.map((city) => {
                                            const combo = getBestComboForCity(city);
                                            const flightPrice = getFlightPrice(combo.recommendedFlight);
                                            const stayPrice = combo.recommendedStay.pricePerPerson;
                                            const totalPP = combo.recTotalPerPerson;

                                            return (
                                                <tr
                                                    key={city.id}
                                                    onClick={() => setSelectedCityId(city.id)}
                                                    className="hover:bg-indigo-50/60 transition cursor-pointer"
                                                >
                                                    <td className="py-4 px-5">
                                                        <div className="flex items-center gap-3">
                                                            <span className="text-2xl">{city.flag}</span>
                                                            <div>
                                                                <div className="font-bold text-slate-900 text-base">
                                                                    {city.name}
                                                                </div>
                                                                <div className="text-xs text-indigo-600 font-semibold">
                                                                    Voto Q/P: {city.valueScore}/10
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <div className="font-bold text-slate-900">{flightPrice}€</div>
                                                        <div className="text-xs text-slate-500">
                                                            {combo.recommendedFlight.airline} •{' '}
                                                            {combo.recommendedFlight.direct ? 'Diretto' : '1 scalo'}
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <div className="font-bold text-slate-900">{stayPrice}€</div>
                                                        <div className="text-xs text-slate-500 truncate max-w-52">
                                                            {combo.recommendedStay.platform} ({combo.recommendedStay.priceTotal}€÷{meta.guests})
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                                                            <MapPin className="w-3.5 h-3.5" />
                                                            {combo.recommendedStay.distanceFromCenter.split('•')[0]}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <span className="text-lg font-black text-indigo-700">
                                                            {totalPP}€
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 font-semibold text-slate-700">
                                                        {(totalPP * meta.guests).toLocaleString('it-IT')}€
                                                    </td>
                                                    <td className="py-4 px-5 text-right">
                                                        {renderBudgetPill(totalPP)}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* Griglia Card Dettagliate delle 5 Città */}
                        <section className="space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                                <div>
                                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                                        Schede Preventivo per Destinazione
                                    </h3>
                                    <p className="text-slate-600 text-sm sm:text-base">
                                        Clicca su una meta per simulare le combinazioni di volo + casa/hotel per {meta.guests} persone
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {sortedDestinations.map((city) => {
                                    const combo = getBestComboForCity(city);
                                    const flight = combo.recommendedFlight;
                                    const stay = combo.recommendedStay;
                                    const flightPrice = getFlightPrice(flight);
                                    const totalPP = combo.recTotalPerPerson;
                                    const budgetPct = Math.min(100, Math.round((totalPP / maxBudget) * 100));
                                    const withinTarget = totalPP <= targetBudget;
                                    const withinMax = totalPP <= maxBudget;

                                    return (
                                        <div
                                            key={city.id}
                                            onClick={() => setSelectedCityId(city.id)}
                                            className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl border border-slate-200/80 overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
                                        >
                                            <div>
                                                {/* Header Immagine */}
                                                <div className="relative h-56 overflow-hidden">
                                                    <img
                                                        src={city.heroImage}
                                                        alt={city.name}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                    />
                                                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-900/35 to-transparent" />

                                                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                                                        <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-white/95 text-slate-900 shadow-md">
                                                            {city.badge}
                                                        </span>
                                                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-white backdrop-blur-sm border border-white/15">
                                                            Q/P {city.valueScore}/10
                                                        </span>
                                                    </div>

                                                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                                                        <div>
                                                            <div className="flex items-center gap-2 text-white/90 text-xs font-semibold mb-1">
                                                                <span>{city.flag}</span>
                                                                <span>{city.country}</span>
                                                                <span>•</span>
                                                                <span>NAP ⇄ {city.airportCode}</span>
                                                            </div>
                                                            <h4 className="text-3xl font-black text-white">
                                                                {city.name}
                                                            </h4>
                                                        </div>

                                                        <div className="text-right bg-slate-950/75 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15">
                                                            <div className="text-[11px] uppercase tracking-wider text-cyan-300 font-bold">
                                                                Totale / persona
                                                            </div>
                                                            <div className="text-3xl font-black text-white">
                                                                {totalPP}€
                                                            </div>
                                                            <div className="text-[11px] text-slate-300">
                                                                {(totalPP * meta.guests).toLocaleString('it-IT')}€ per {meta.guests}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Corpo Card */}
                                                <div className="p-6 space-y-5">
                                                    <p className="text-sm text-slate-600 leading-relaxed">
                                                        {city.whyChoose}
                                                    </p>

                                                    {/* Barra Budget Target 400€ / Max 500€ */}
                                                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                                                        <div className="flex items-center justify-between text-xs font-bold mb-2">
                                                            <span className="text-slate-700">
                                                                Target {targetBudget}€ (Max {maxBudget}€)
                                                            </span>
                                                            <span
                                                                className={
                                                                    withinTarget
                                                                        ? 'text-emerald-700'
                                                                        : withinMax
                                                                          ? 'text-amber-700'
                                                                          : 'text-red-600'
                                                                }
                                                            >
                                                                {withinTarget
                                                                    ? `✅ Entro i ${targetBudget}€ (-${targetBudget - totalPP}€)`
                                                                    : withinMax
                                                                      ? `👍 Tra ${targetBudget}€ e ${maxBudget}€ (-${maxBudget - totalPP}€ dal max)`
                                                                      : `⚠️ Sfora i ${maxBudget}€ di ${totalPP - maxBudget}€`}
                                                            </span>
                                                        </div>
                                                        <div className="relative w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                                                            {/* Tacca visiva dei 400€ (80% di 500€) */}
                                                            <div
                                                                className="absolute top-0 bottom-0 w-0.5 bg-slate-900/40 z-10"
                                                                style={{ left: '80%' }}
                                                                title="Soglia 400€"
                                                            />
                                                            <div
                                                                className={`h-full rounded-full transition-all duration-500 ${
                                                                    !withinMax
                                                                        ? 'bg-red-500'
                                                                        : !withinTarget
                                                                          ? 'bg-amber-500'
                                                                          : 'bg-linear-to-r from-emerald-500 to-cyan-500'
                                                                }`}
                                                                style={{ width: `${budgetPct}%` }}
                                                            />
                                                        </div>
                                                    </div>

                                                    {/* Box Combinazione Consigliata: Volo + Alloggio */}
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                                        <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/70">
                                                            <div className="flex items-center justify-between mb-1.5">
                                                                <span className="text-xs font-bold uppercase text-blue-700 flex items-center gap-1.5">
                                                                    <Plane className="w-3.5 h-3.5" />
                                                                    Volo A/R
                                                                </span>
                                                                <span className="text-base font-black text-blue-900">
                                                                    {flightPrice}€
                                                                </span>
                                                            </div>
                                                            <div className="text-sm font-bold text-slate-900">
                                                                {flight.airline}
                                                            </div>
                                                            <div className="text-xs text-slate-600 mt-0.5">
                                                                Ven {flight.departureTime}
                                                            </div>
                                                            <div className="text-xs text-slate-600">
                                                                Lun {flight.returnTime}
                                                            </div>
                                                            <div className="mt-2 inline-block px-2 py-0.5 rounded-md text-[11px] font-bold bg-white text-blue-800 border border-blue-200">
                                                                {flight.stopsLabel}
                                                            </div>
                                                        </div>

                                                        <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200/70">
                                                            <div className="flex items-center justify-between mb-1.5">
                                                                <span className="text-xs font-bold uppercase text-purple-700 flex items-center gap-1.5">
                                                                    <Building2 className="w-3.5 h-3.5" />
                                                                    Alloggio (3 notti)
                                                                </span>
                                                                <span className="text-base font-black text-purple-900">
                                                                    {stay.pricePerPerson}€
                                                                </span>
                                                            </div>
                                                            <div className="text-sm font-bold text-slate-900 line-clamp-1">
                                                                {stay.name}
                                                            </div>
                                                            <div className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                                                                {stay.distanceFromCenter}
                                                            </div>
                                                            <div className="text-xs text-slate-500 mt-0.5">
                                                                Tot. {meta.guests} ospiti: {stay.priceTotal}€ • {stay.platform}
                                                            </div>
                                                            <div className="mt-2 inline-block px-2 py-0.5 rounded-md text-[11px] font-bold bg-white text-purple-800 border border-purple-200">
                                                                {stay.type}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Footer Card */}
                                            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                                                <div className="text-xs text-slate-600 font-medium">
                                                    {city.flights.length} opzioni volo • {city.accommodations.length}{' '}
                                                    alloggi diretti
                                                </div>
                                                <span className="text-sm font-extrabold text-indigo-600 group-hover:translate-x-1 transition-transform">
                                                    Apri preventivo completo →
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    </main>
                </>
            )}

            {/* VISTA DETTAGLIO CITTÀ + SIMULATORE PREVENTIVO INTERATTIVO */}
            {selectedCity && (() => {
                const active = getActiveCitySelection(selectedCity);

                return (
                    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
                        {/* Top Bar Navigazione */}
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <button
                                type="button"
                                onClick={() => setSelectedCityId(null)}
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl shadow-md hover:shadow-lg border border-slate-200 font-bold text-slate-700 hover:text-slate-950 transition cursor-pointer"
                            >
                                <ChevronLeft className="w-5 h-5" />
                                <span>Torna al confronto delle 5 mete</span>
                            </button>

                            <div className="flex flex-wrap gap-2">
                                {destinations.map((d) => (
                                    <button
                                        key={d.id}
                                        type="button"
                                        onClick={() => setSelectedCityId(d.id)}
                                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                                            d.id === selectedCity.id
                                                ? 'bg-indigo-600 text-white shadow-md'
                                                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                                        }`}
                                    >
                                        {d.flag} {d.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Hero Città */}
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src={selectedCity.heroImage}
                                alt={selectedCity.name}
                                className="w-full h-64 sm:h-80 object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-slate-950/60 to-transparent" />
                            <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end">
                                <div className="max-w-2xl space-y-2">
                                    <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold bg-white text-slate-900">
                                        {selectedCity.badge}
                                    </span>
                                    <h2 className="text-4xl sm:text-5xl font-black text-white">
                                        {selectedCity.flag} {selectedCity.name}
                                    </h2>
                                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                                        {selectedCity.description}
                                    </p>
                                    <div className="flex flex-wrap gap-3 pt-2 text-xs text-cyan-200 font-semibold">
                                        <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                                            🌡️ {selectedCity.weatherMarch}
                                        </span>
                                        <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                                            📍 {selectedCity.proximityScore}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SIMULATORE PREVENTIVO LIVE PER 6 PERSONE */}
                        <section className="bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-indigo-500/30">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                                <div className="space-y-2">
                                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                                        <Sparkles className="w-4 h-4" />
                                        Preventivo Selezionato ({meta.guests} Persone) • Clicca su un volo o alloggio sotto per cambiarlo
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-black">
                                        {active.flight.airline} + {active.stay.name}
                                    </h3>
                                    <div className="text-sm text-blue-200 flex flex-wrap gap-x-4 gap-y-1">
                                        <span>
                                            ✈️ Volo ({baggageMode === 'trolley' ? 'Zainetto + Trolley 10kg' : 'Solo Zainetto'}):{' '}
                                            <strong className="text-white">{active.flightPrice}€ / persona</strong>
                                        </span>
                                        <span>•</span>
                                        <span>
                                            🏠 Alloggio ({active.stay.platform} • 3 notti):{' '}
                                            <strong className="text-white">
                                                {active.stay.pricePerPerson}€ / persona
                                            </strong>{' '}
                                            ({active.stay.priceTotal}€ tot. per {meta.guests})
                                        </span>
                                    </div>
                                </div>

                                <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15">
                                    <div>
                                        <div className="text-xs uppercase text-cyan-200 font-bold">
                                            Totale a persona
                                        </div>
                                        <div className="text-4xl font-black text-white">
                                            {active.totalPerPerson}€
                                        </div>
                                        <div className="text-xs text-blue-200 mt-0.5">
                                            Gruppo {meta.guests} persone:{' '}
                                            <strong>{active.totalGroup.toLocaleString('it-IT')}€</strong>
                                        </div>
                                    </div>

                                    <div className="pl-4 border-l border-white/15">
                                        {active.withinTarget ? (
                                            <div className="px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold">
                                                ✅ Sotto i {targetBudget}€!
                                                <div className="text-sm font-black text-white mt-0.5">
                                                    -{targetBudget - active.totalPerPerson}€ / testa
                                                </div>
                                            </div>
                                        ) : active.withinMax ? (
                                            <div className="px-3.5 py-2 rounded-xl bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-bold">
                                                👍 Entro i {maxBudget}€
                                                <div className="text-sm font-black text-white mt-0.5">
                                                    -{maxBudget - active.totalPerPerson}€ dal max
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="px-3.5 py-2 rounded-xl bg-red-500/25 border border-red-400/40 text-red-200 text-xs font-bold">
                                                ⚠️ Oltre {maxBudget}€
                                                <div className="text-sm font-black text-white mt-0.5">
                                                    +{active.totalPerPerson - maxBudget}€ / testa
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* SEZIONE 1: OPZIONI VOLO DA NAPOLI */}
                        <section className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                    <h3 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                                        <Plane className="w-6 h-6 text-blue-600" />
                                        1. Scegli il Volo da Napoli (NAP ⇄ {selectedCity.airportCode})
                                    </h3>
                                    <p className="text-sm text-slate-600">
                                        Ven 26 Marzo – Lun 29 Marzo 2027 • Usa il toggle in alto per confrontare{' '}
                                        <strong>Solo Zainetto</strong> vs <strong>Zainetto + Trolley 10 kg</strong>
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {selectedCity.flights.map((flight) => {
                                    const isSelected = active.flight.id === flight.id;
                                    const price = getFlightPrice(flight);

                                    return (
                                        <div
                                            key={flight.id}
                                            onClick={() =>
                                                setCustomFlightByCity((prev) => ({
                                                    ...prev,
                                                    [selectedCity.id]: flight.id
                                                }))
                                            }
                                            className={`rounded-2xl p-6 transition-all cursor-pointer border-2 flex flex-col justify-between ${
                                                isSelected
                                                    ? 'bg-blue-50/60 border-blue-600 shadow-xl'
                                                    : 'bg-white border-slate-200 hover:border-blue-300 shadow-md'
                                            }`}
                                        >
                                            <div>
                                                <div className="flex items-center justify-between gap-2 mb-3">
                                                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                                                        {flight.tag}
                                                    </span>
                                                    {isSelected && (
                                                        <span className="text-xs font-extrabold text-blue-700">
                                                            ✓ Selezionato
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="flex items-baseline justify-between mb-4">
                                                    <div>
                                                        <h4 className="text-lg font-extrabold text-slate-900">
                                                            {flight.airline}
                                                        </h4>
                                                        <div className="text-xs text-slate-500">
                                                            {flight.flightCode} • {flight.stopsLabel}
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-3xl font-black text-blue-700">
                                                            {price}€
                                                        </div>
                                                        <div className="text-[11px] text-slate-500">
                                                            A/R a persona
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-2.5 py-3 border-t border-b border-slate-200/80 text-sm">
                                                    <div className="flex justify-between">
                                                        <span className="text-slate-500 font-medium">
                                                            Andata ({flight.departureDate}):
                                                        </span>
                                                        <span className="font-bold text-slate-900">
                                                            {flight.departureTime}
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-slate-500 font-medium">
                                                            Ritorno ({flight.returnDate}):
                                                        </span>
                                                        <span className="font-bold text-slate-900">
                                                            {flight.returnTime}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Confronto Zainetto vs Trolley sulla singola card */}
                                                <div className="mt-3 flex items-center justify-between text-xs bg-slate-100 px-3 py-2 rounded-xl">
                                                    <span
                                                        className={
                                                            baggageMode === 'backpack'
                                                                ? 'font-extrabold text-blue-700'
                                                                : 'text-slate-500'
                                                        }
                                                    >
                                                        🎒 Zainetto: {flight.priceBackpack}€
                                                    </span>
                                                    <span
                                                        className={
                                                            baggageMode === 'trolley'
                                                                ? 'font-extrabold text-orange-700'
                                                                : 'text-slate-500'
                                                        }
                                                    >
                                                        🧳 +Trolley: {flight.priceTrolley}€
                                                    </span>
                                                </div>

                                                <p className="mt-2.5 text-xs text-slate-600">
                                                    {baggageMode === 'trolley'
                                                        ? flight.baggageNoteTrolley
                                                        : flight.baggageNoteBackpack}
                                                </p>
                                            </div>

                                            <a
                                                href={flight.bookingUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={(e) => e.stopPropagation()}
                                                className="mt-5 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                                            >
                                                <span>Verifica volo per {meta.guests} persone</span>
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* SEZIONE 2: ALLOGGI PER 6 PERSONE (LINK DIRETTI PIATTAFORME UFFICIALI) */}
                        <section className="space-y-4">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                                <div>
                                    <h3 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                                        <Home className="w-6 h-6 text-purple-600" />
                                        2. Scegli Casa o Hotel ({meta.guests} Persone • Zero Ostelli)
                                    </h3>
                                    <p className="text-sm text-slate-600">
                                        3 notti (26–29 Marzo 2027) • Trovate con Cozycozy e collegate direttamente a
                                        Booking.com e Airbnb per {meta.guests} ospiti
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2.5">
                                    <a
                                        href={selectedCity.bookingSearchUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold shadow-md transition"
                                    >
                                        <span>Cerca tutti su Booking.com ({meta.guests} ospiti)</span>
                                        <ExternalLink className="w-4 h-4" />
                                    </a>
                                    <a
                                        href={selectedCity.airbnbSearchUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-md transition"
                                    >
                                        <span>Cerca tutti su Airbnb ({meta.guests} ospiti)</span>
                                        <ExternalLink className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {selectedCity.accommodations.map((stay) => {
                                    const isSelected = active.stay.id === stay.id;

                                    return (
                                        <div
                                            key={stay.id}
                                            onClick={() =>
                                                setCustomStayByCity((prev) => ({
                                                    ...prev,
                                                    [selectedCity.id]: stay.id
                                                }))
                                            }
                                            className={`rounded-2xl overflow-hidden transition-all cursor-pointer border-2 flex flex-col justify-between ${
                                                isSelected
                                                    ? 'bg-purple-50/40 border-purple-600 shadow-xl'
                                                    : 'bg-white border-slate-200 hover:border-purple-300 shadow-md'
                                            }`}
                                        >
                                            <div>
                                                <div className="relative h-48 overflow-hidden bg-slate-200">
                                                    <img
                                                        src={stay.image}
                                                        alt={stay.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                                                        <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-white/95 text-purple-900 shadow">
                                                            {stay.type}
                                                        </span>
                                                        <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-indigo-600 text-white shadow">
                                                            {stay.platform}
                                                        </span>
                                                    </div>
                                                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-900/85 text-amber-300 flex items-center gap-1">
                                                        <Star className="w-3.5 h-3.5 fill-current" />
                                                        {stay.rating}
                                                    </div>
                                                </div>

                                                <div className="p-5 space-y-3">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <h4 className="text-lg font-extrabold text-slate-900 leading-snug">
                                                            {stay.name}
                                                        </h4>
                                                        {isSelected && (
                                                            <span className="shrink-0 text-xs font-extrabold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md">
                                                                ✓ Scelto
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                                                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                                                        <span>{stay.distanceFromCenter}</span>
                                                    </div>

                                                    <p className="text-xs text-slate-600 font-medium">
                                                        {stay.roomsConfig}
                                                    </p>

                                                    <ul className="space-y-1 text-xs text-slate-700 pt-1">
                                                        {stay.highlights.map((h, i) => (
                                                            <li key={i} className="flex items-start gap-1.5">
                                                                <span className="text-purple-600 font-bold">•</span>
                                                                <span>{h}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>

                                            <div className="p-5 pt-3 border-t border-slate-100 space-y-3">
                                                <div className="flex items-baseline justify-between">
                                                    <div>
                                                        <div className="text-xs text-slate-500">
                                                            Totale 3 notti ({meta.guests} ospiti)
                                                        </div>
                                                        <div className="text-base font-extrabold text-slate-800">
                                                            {stay.priceTotal}€ totali
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-2xl font-black text-purple-700">
                                                            {stay.pricePerPerson}€
                                                        </div>
                                                        <div className="text-[11px] text-slate-500">
                                                            a persona (3 notti)
                                                        </div>
                                                    </div>
                                                </div>

                                                <a
                                                    href={stay.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold transition"
                                                >
                                                    <span>Vai su {stay.platform} (26–29 Mar)</span>
                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                </a>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* SEZIONE 3: INFO PRATICHE GRUPPO (TRASPORTI, ZONE, MOVIDA & FOTO) */}
                        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <Train className="w-6 h-6 text-indigo-600" />
                                    <h4 className="text-lg font-extrabold text-slate-900">
                                        Aeroporto → Centro (×{meta.guests})
                                    </h4>
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {selectedCity.airportTransfer}
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <Moon className="w-6 h-6 text-pink-600" />
                                    <h4 className="text-lg font-extrabold text-slate-900">
                                        Vita Notturna: {selectedCity.nightlife.rating}
                                    </h4>
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {selectedCity.nightlife.description}
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                                <div className="flex items-center gap-2.5 mb-3">
                                    <Compass className="w-6 h-6 text-emerald-600" />
                                    <h4 className="text-lg font-extrabold text-slate-900">
                                        Zone Imperdibili
                                    </h4>
                                </div>
                                <ul className="space-y-1.5 text-sm text-slate-600">
                                    {selectedCity.highlights.map((h, idx) => (
                                        <li key={idx}>
                                            <strong className="text-slate-800">{h.name}:</strong> {h.description}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>

                        {/* Galleria Foto */}
                        <section className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                            <h4 className="text-lg font-extrabold text-slate-900 mb-4 flex items-center gap-2">
                                <Sun className="w-5 h-5 text-amber-500" />
                                Galleria {selectedCity.name}
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {selectedCity.images.map((img, i) => (
                                    <div
                                        key={i}
                                        onClick={() => setSelectedImage(img)}
                                        className="relative h-48 rounded-xl overflow-hidden cursor-pointer group"
                                    >
                                        <img
                                            src={img}
                                            alt={`${selectedCity.name} ${i + 1}`}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                ))}
                            </div>
                        </section>
                    </main>
                );
            })()}

            {/* Footer */}
            <footer className="mt-16 bg-slate-950 text-slate-400 py-8 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
                    <div>
                        Preventivi Gruppo {meta.guests} Persone • <strong>Ven 26 – Lun 29 Marzo 2027</strong> • Partenza da Napoli (NAP)
                    </div>
                    <div>
                        Link ufficiali diretti su <strong>Booking.com</strong> e <strong>Airbnb</strong> (Solo Case/Appartamenti e Hotel • No Ostelli)
                    </div>
                </div>
            </footer>

            {/* Modale Immagine */}
            {selectedImage && (
                <div
                    onClick={() => setSelectedImage(null)}
                    className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                >
                    <button
                        type="button"
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-6 right-6 text-white hover:text-slate-300 cursor-pointer"
                    >
                        <X className="w-8 h-8" />
                    </button>
                    <img
                        src={selectedImage}
                        alt="Anteprima"
                        className="max-w-full max-h-[90vh] object-contain rounded-xl"
                    />
                </div>
            )}
        </div>
    );
}
