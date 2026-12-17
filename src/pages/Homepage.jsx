import {
    AlertTriangle,
    Backpack,
    Camera,
    Check,
    CheckCircle2,
    Clock,
    Compass,
    Copy,
    ExternalLink,
    FileText,
    Home,
    Luggage,
    MapPin,
    Moon,
    Plane,
    ShieldCheck,
    Star,
    Sun,
    Ticket,
    Train,
    X
} from 'lucide-react';
import DateCompare from './DateCompare';
import { useEffect, useMemo, useState } from 'react';
import travelData from '../data/travelData';
import { CITY_CENTERS, SELECTION_CRITERIA, evaluateStay } from '../data/selection';
import MadridItinerarySection from './MadridItinerarySection';

function SelectionCriteriaBox({ cityId }) {
    const c = SELECTION_CRITERIA;
    const center = cityId ? CITY_CENTERS[cityId]?.name : null;
    const items = [
        `Voto Booking ≥ ${c.minReviewScore.toFixed(1)}/10`,
        `Almeno ${c.minReviewCount} recensioni (sotto, il voto è poco affidabile)`,
        `Entro ${c.maxDistanceKm} km in linea d'aria da ${center ?? 'il centro'}`,
        'Prezzo e disponibilità verificati per 6 adulti nelle date esatte • niente ostelli'
    ];
    return (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
            <div className="font-extrabold flex items-center gap-2 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Criteri di selezione alloggi (devono essere tutti rispettati)
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1 text-xs font-medium">
                {items.map((t) => (
                    <li key={t} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 mt-0.5 text-emerald-700 shrink-0" />
                        <span>{t}</span>
                    </li>
                ))}
            </ul>
            <p className="mt-2 text-[11px] text-emerald-800/80">
                Affidabilità = voto corretto per numero di recensioni (media bayesiana): un 9.5 con 20 recensioni
                vale meno di un 8.8 con 1.000.
            </p>
        </div>
    );
}

export default function Homepage() {
    // 'backpack' = Solo zainetto | 'trolley' = Zainetto + Trolley 10 kg
    const [baggageMode, setBaggageMode] = useState('backpack');
    const [selectedFlightId, setSelectedFlightId] = useState(null);
    const [selectedStayId, setSelectedStayId] = useState(null);
    const [customReturnByFlight, setCustomReturnByFlight] = useState({});
    const [selectedImage, setSelectedImage] = useState(null);
    const [optionsOpen, setOptionsOpen] = useState(false);
    const [copiedQuote, setCopiedQuote] = useState(false);
    const [itineraryOpen, setItineraryOpen] = useState(false);

    const { meta } = travelData;
    // 'genius' = prezzi con account Booking Genius 2 | 'public' = stessa tariffa senza sconto Genius
    const [priceMode, setPriceMode] = useState('genius');
    // null = nessuna scelta (si usa la tariffa più economica) | 'free' = cancellazione gratuita | 'nr' = non rimborsabile
    const [cancelMode, setCancelMode] = useState(null);

    useEffect(() => {
        if (window.location.hash.startsWith('#/')) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }

        const onPopState = () => {
            if (!window.history.state?.lightbox) {
                setSelectedImage(null);
            }
        };

        window.addEventListener('popstate', onPopState);
        return () => window.removeEventListener('popstate', onPopState);
    }, []);

    // Il lightbox delle foto è una voce di cronologia: "Indietro" lo chiude
    const openImage = (img) => {
        window.history.pushState({ lightbox: true }, '');
        setSelectedImage(img);
    };

    const closeImage = () => {
        if (window.history.state?.lightbox) window.history.back();
        else setSelectedImage(null);
    };

    useEffect(() => {
        if (!selectedImage) return undefined;
        const onKey = (e) => {
            if (e.key !== 'Escape') return;
            if (window.history.state?.lightbox) window.history.back();
            else setSelectedImage(null);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [selectedImage]);

    const selectedCity = useMemo(() => {
        const d = travelData.destinations[0];
        return {
            ...d,
            flights: d.flights.map((f) => {
                const options = f.returnOptions || [];
                const ret = options.find((r) => r.id === customReturnByFlight[f.id]) || options[0];
                if (!ret) return f;
                return {
                    ...f,
                    returnChoice: ret,
                    returnTime: ret.time,
                    returnLabel: `${ret.time} • ${ret.airline} • ${ret.route}`,
                    priceBackpack: ret.priceBackpack,
                    priceTrolley: ret.priceTrolley
                };
            }),
            accommodations: d.accommodations.map((s) => {
                if (!s.prices) return s;
                const p = s.prices[priceMode];
                const cheapest = p.free != null && (p.nr == null || p.free <= p.nr) ? 'free' : 'nr';
                const other = cancelMode === 'free' ? 'nr' : 'free';
                const usedCancel = !cancelMode ? cheapest : p[cancelMode] != null ? cancelMode : other;
                const total = p[usedCancel];
                return {
                    ...s,
                    priceTotal: total,
                    pricePerPerson: Math.round(total / meta.guests),
                    usedCancel,
                    cancelFallback: Boolean(cancelMode) && usedCancel !== cancelMode,
                    altPrices: p,
                    publicSameRate: priceMode === 'genius' ? s.prices.public[usedCancel] : null
                };
            })
        };
    }, [priceMode, cancelMode, customReturnByFlight, meta.guests]);

    const targetBudget = meta.targetBudgetPerPerson || 400;
    const maxBudget = meta.budgetPerPerson || 500;

    const getFlightPrice = (flight) =>
        baggageMode === 'trolley' ? flight.priceTrolley : flight.priceBackpack;

    const active = useMemo(() => {
        const cheapestFlight = [...selectedCity.flights].sort(
            (a, b) =>
                (baggageMode === 'trolley' ? a.priceTrolley : a.priceBackpack) -
                (baggageMode === 'trolley' ? b.priceTrolley : b.priceBackpack)
        )[0];
        const recommendedFlight = selectedCity.flights.find((f) => f.recommended) || cheapestFlight;

        const cheapestStay = [...selectedCity.accommodations].sort(
            (a, b) => a.pricePerPerson - b.pricePerPerson
        )[0];
        const recommendedStay = selectedCity.accommodations.find((s) => s.recommended) || cheapestStay;

        const flight =
            selectedCity.flights.find((f) => f.id === selectedFlightId) || recommendedFlight;
        const stay =
            selectedCity.accommodations.find((s) => s.id === selectedStayId) || recommendedStay;
        const flightPrice = baggageMode === 'trolley' ? flight.priceTrolley : flight.priceBackpack;
        const totalPerPerson = flightPrice + stay.pricePerPerson;
        const totalGroup = totalPerPerson * meta.guests;
        const transferPP = selectedCity.transferEstimatePerPerson || 10;
        const totalWithTransferPP = totalPerPerson + transferPP;

        return {
            flight,
            stay,
            flightPrice,
            totalPerPerson,
            totalGroup,
            transferPP,
            totalWithTransferPP,
            withinTarget: totalPerPerson <= targetBudget,
            withinMax: totalPerPerson <= maxBudget
        };
    }, [selectedCity, selectedFlightId, selectedStayId, baggageMode, meta.guests, targetBudget, maxBudget]);

    const handleSelectMadridCombo = (flightId, returnId, stayId) => {
        if (flightId) {
            setSelectedFlightId(flightId);
        }
        if (flightId && returnId) {
            setCustomReturnByFlight((prev) => ({ ...prev, [flightId]: returnId }));
        }
        if (stayId) {
            setSelectedStayId(stayId);
        }
    };

    const copyQuoteToClipboard = () => {
        const bagLabel = baggageMode === 'trolley' ? 'Zainetto + Trolley 10kg' : 'Solo Zainetto';
        const text = [
            `📋 PREVENTIVO ${selectedCity.flag} ${selectedCity.name.toUpperCase()} (${meta.period})`,
            `👥 Gruppo: ${meta.guests} persone • Partenza da ${meta.departureAirport}`,
            ``,
            `✈️ VOLO: ${active.flight.airline} (${active.flight.stopsLabel})`,
            `• Andata ${active.flight.departureDate}: ${active.flight.departureTime}`,
            `• Ritorno ${active.flight.returnDate}: ${active.flight.returnLabel || active.flight.returnTime}`,
            `• Bagaglio: ${bagLabel} → ${active.flightPrice}€ / persona (${active.flightPrice * meta.guests}€ tot.)`,
            ``,
            `🏠 ALLOGGIO (3 notti • ${active.stay.platform}):`,
            `• ${active.stay.name} (${active.stay.type})`,
            `• Posizione: ${active.stay.distanceFromCenter}`,
            `• Quota: ${active.stay.pricePerPerson}€ / persona (${active.stay.priceTotal}€ tot. per ${meta.guests})`,
            `• Tariffa: ${active.stay.usedCancel === 'nr' ? 'non rimborsabile' : 'cancellazione gratuita'} • ${priceMode === 'genius' ? 'prezzo Genius 2' : 'prezzo pubblico'}`,
            `• Link: ${active.stay.link}`,
            ``,
            `💰 TOTALE VOLO + ALLOGGIO: ${active.totalPerPerson}€ a persona (${active.totalGroup}€ per ${meta.guests} persone)`,
            `🚇 Transfer aeroporto A/R stimato: ~${active.transferPP}€ a persona`
        ].join('\n');

        navigator.clipboard.writeText(text);
        setCopiedQuote(true);
        setTimeout(() => setCopiedQuote(false), 2500);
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

    const renderSegmented = (options, value, onChange, title, activeClass) => (
        <div
            className="inline-flex items-center p-1.5 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-white/15 shadow-xl"
            title={title}
        >
            {options.map(([mode, label]) => (
                <button
                    key={mode}
                    type="button"
                    onClick={() => onChange(mode)}
                    className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        value === mode ? `${activeClass} shadow-md` : 'text-slate-200 hover:text-white'
                    }`}
                >
                    {label}
                </button>
            ))}
        </div>
    );

    const renderPriceModeToggle = () =>
        renderSegmented(
            [
                ['genius', 'Prezzi Genius 2'],
                ['public', 'Prezzi pubblici']
            ],
            priceMode,
            setPriceMode,
            meta.geniusNote,
            'bg-linear-to-r from-blue-500 to-indigo-500 text-white'
        );

    const renderCancelToggle = () =>
        renderSegmented(
            [
                ['free', 'Cancellazione gratuita'],
                ['nr', 'Non rimborsabile']
            ],
            cancelMode,
            (mode) => setCancelMode((prev) => (prev === mode ? null : mode)),
            `${meta.cancellationNote} Senza scelta si usa la tariffa più economica; clicca di nuovo per togliere la scelta.`,
            'bg-linear-to-r from-emerald-400 to-teal-500 text-slate-950'
        );

    return (
        <div id="top" className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50/50 to-indigo-50 text-slate-900 pb-20">
            {/* Header fisso Madrid con navigazione rapida tra sezioni e opzioni */}
            <header className="sticky top-0 z-40 bg-slate-950 text-white shadow-lg border-b border-white/10">
                <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
                    <a
                        href="#top"
                        className="flex items-center gap-2 min-w-0"
                    >
                        <Plane className="w-5 h-5 text-cyan-300 shrink-0" />
                        <span className="font-extrabold text-sm sm:text-base truncate">
                            {selectedCity.flag} {selectedCity.name} • 26–29 Mar 2027
                        </span>
                        <span className="hidden md:inline text-xs text-blue-200">
                            • {meta.guests} pers. da {meta.departureAirport.split(' ')[0]}
                        </span>
                    </a>

                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <a
                            href="#voli"
                            className="hidden lg:inline-flex items-center px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-xs font-bold text-slate-200 transition"
                        >
                            Voli
                        </a>
                        <a
                            href="#alloggi"
                            className="hidden lg:inline-flex items-center px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-xs font-bold text-slate-200 transition"
                        >
                            Alloggi
                        </a>
                        <a
                            href="#final-quote-section"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-xs font-extrabold text-emerald-200 transition"
                        >
                            <span>📋 Preventivo ({active.totalPerPerson}€)</span>
                        </a>
                        <a
                            href="#madrid-itinerary-dropdown"
                            onClick={() => setItineraryOpen(true)}
                            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/30 text-xs font-extrabold text-amber-200 transition"
                        >
                            <span>🗓️ Itinerario</span>
                        </a>
                        <button
                            type="button"
                            onClick={() => setOptionsOpen((o) => !o)}
                            aria-expanded={optionsOpen}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                optionsOpen ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 hover:bg-white/20 text-white'
                            }`}
                        >
                            {baggageMode === 'trolley' ? (
                                <Luggage className="w-4 h-4" />
                            ) : (
                                <Backpack className="w-4 h-4" />
                            )}
                            <span>Opzioni</span>
                        </button>
                    </div>
                </div>

                {optionsOpen && (
                    <div className="border-t border-white/10 bg-slate-900">
                        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center gap-2">
                            {renderBaggageToggle()}
                            {renderPriceModeToggle()}
                            {renderCancelToggle()}
                        </div>
                    </div>
                )}
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
                {/* Hero Madrid */}
                <section className="space-y-3">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                        <img
                            src={selectedCity.heroImage}
                            alt={selectedCity.name}
                            className="w-full h-72 sm:h-84 object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20" />
                        <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end">
                            <div className="max-w-2xl space-y-2.5">
                                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold bg-white text-slate-900">
                                    {selectedCity.badge}
                                </span>
                                <h1 className="text-4xl sm:text-5xl font-black text-white">
                                    {selectedCity.flag} {selectedCity.name}
                                </h1>
                                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                                    {selectedCity.description}
                                </p>
                                <div className="flex flex-wrap gap-2.5 pt-2 text-xs text-cyan-200 font-semibold">
                                    <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                                        📅 {meta.period} ({meta.nights} notti • {meta.guests} persone)
                                    </span>
                                    <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                                        🌡️ {selectedCity.weatherMarch}
                                    </span>
                                    <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                                        📍 {selectedCity.proximityScore}
                                    </span>
                                    <a
                                        href="#final-quote-section"
                                        className="px-3.5 py-1 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold shadow transition"
                                    >
                                        📋 Vai al Preventivo & Itinerario ({active.totalPerPerson}€) ↓
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <details className="rounded-2xl bg-white border border-amber-200/90 px-4 py-3 text-xs sm:text-sm text-slate-700 shadow-sm">
                        <summary className="cursor-pointer font-extrabold text-amber-900">
                            ⚠️ Pasqua (Semana Santa): prezzi alti • come calcoliamo i prezzi ({meta.lastUpdated})
                        </summary>
                        <ul className="mt-2 space-y-1 list-disc pl-5 text-slate-600">
                            <li>{meta.easterNote}</li>
                            {meta.flightNote && <li>{meta.flightNote}</li>}
                            {meta.selectionNote && <li>{meta.selectionNote}</li>}
                            {meta.geniusNote && <li>{meta.geniusNote}</li>}
                            {meta.cancellationNote && <li>{meta.cancellationNote}</li>}
                            {meta.priceSources && <li>{meta.priceSources}</li>}
                        </ul>
                    </details>
                </section>

                <DateCompare />

                {/* SEZIONE ATTRAZIONI PIÙ BELLE E PIÙ CONOSCIUTE */}
                <section id="cosa-vedere" className="space-y-5 scroll-mt-20">
                    <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                        <Camera className="w-6 h-6 text-indigo-600" />
                        Cosa vedere a Madrid
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {selectedCity.attractions.map((att, idx) => (
                            <div
                                key={idx}
                                className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-slate-200/80 overflow-hidden flex flex-col justify-between transition-all duration-300 group"
                            >
                                <div>
                                    <div
                                        onClick={() => openImage(att.image)}
                                        className="relative h-48 overflow-hidden bg-slate-200 cursor-pointer"
                                    >
                                        <img
                                            src={att.image}
                                            alt={att.name}
                                            onError={(e) => {
                                                e.currentTarget.src = selectedCity.heroImage;
                                            }}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-extrabold bg-white/95 text-indigo-900 shadow">
                                            {att.category}
                                        </span>
                                    </div>

                                    <div className="p-5 space-y-2.5">
                                        <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                                            {att.name}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                                            {att.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 space-y-1.5 text-xs">
                                    <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                                        <Ticket className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                        <span>{att.ticket}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                        <span>{att.duration}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* SEZIONE 1: OPZIONI VOLO DA NAPOLI */}
                <section id="voli" className="space-y-4 scroll-mt-20">
                    <div>
                        <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                            <Plane className="w-6 h-6 text-blue-600" />
                            1. Scegli il Volo da Napoli (NAP ⇄ {selectedCity.airportCode})
                        </h2>
                        <p className="text-sm text-slate-600">
                            Prezzo A/R a persona con l’orario di ritorno selezionato. Ogni scelta aggiorna sia l’itinerario sia il preventivo finale.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {selectedCity.flights.map((flight) => {
                            const isSelected = active.flight.id === flight.id;
                            const price = getFlightPrice(flight);

                            return (
                                <div
                                    key={flight.id}
                                    onClick={() => setSelectedFlightId(flight.id)}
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
                                                    ✓ Nel preventivo
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-baseline justify-between mb-4">
                                            <div>
                                                <h3 className="text-lg font-extrabold text-slate-900">
                                                    {flight.airline}
                                                </h3>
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
                                            <div>
                                                <div className="text-slate-500 font-medium mb-1.5">
                                                    Ritorno ({flight.returnDate}) • scegli l’orario:
                                                </div>
                                                <div className="space-y-1">
                                                    {flight.returnOptions.map((r) => {
                                                        const chosen = flight.returnChoice?.id === r.id;
                                                        const base = flight.returnOptions[0].priceBackpack;
                                                        const diff = r.priceBackpack - base;
                                                        return (
                                                            <button
                                                                key={r.id}
                                                                type="button"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setCustomReturnByFlight((prev) => ({
                                                                        ...prev,
                                                                        [flight.id]: r.id
                                                                    }));
                                                                    setSelectedFlightId(flight.id);
                                                                }}
                                                                className={`w-full text-left rounded-lg border px-2.5 py-1.5 text-xs flex items-center justify-between gap-2 cursor-pointer ${
                                                                    chosen
                                                                        ? 'border-blue-500 bg-blue-100/70'
                                                                        : 'border-slate-200 bg-white hover:border-blue-300'
                                                                }`}
                                                            >
                                                                <span>
                                                                    <span className="font-bold text-slate-900">
                                                                        {chosen ? '● ' : '○ '}
                                                                        {r.time}
                                                                    </span>{' '}
                                                                    <span className="text-slate-500">
                                                                        {r.airline} • {r.route}
                                                                        {r.separateTickets &&
                                                                            ' • biglietti separati'}
                                                                    </span>
                                                                </span>
                                                                <span className="font-extrabold text-slate-800 shrink-0">
                                                                    {diff === 0
                                                                        ? `${r.priceBackpack}€`
                                                                        : `+${diff}€`}
                                                                </span>
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>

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

                {/* SEZIONE 2: ALLOGGI PER 6 PERSONE */}
                <section id="alloggi" className="space-y-4 scroll-mt-20">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div>
                            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                                <Home className="w-6 h-6 text-purple-600" />
                                2. Scegli l’alloggio a Madrid
                            </h2>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                            <a
                                href={selectedCity.bookingSearchUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold shadow-md transition"
                            >
                                <span>Altri su Booking (voto 8+, {meta.guests} ospiti)</span>
                                <ExternalLink className="w-4 h-4" />
                            </a>
                            <a
                                href={selectedCity.airbnbSearchUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-md transition"
                            >
                                <span>Altri su Airbnb ({meta.guests} ospiti)</span>
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <SelectionCriteriaBox cityId={selectedCity.id} />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {selectedCity.accommodations.map((stay) => {
                            const isSelected = active.stay.id === stay.id;
                            const evaluation = evaluateStay(stay, selectedCity.id);

                            return (
                                <div
                                    key={stay.id}
                                    onClick={() => setSelectedStayId(stay.id)}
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
                                            {stay.centerBadge && (
                                                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-600/95 text-white shadow-lg flex items-center gap-1.5">
                                                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                                                    <span>{stay.centerBadge}</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-5 space-y-3">
                                            <div>
                                                <div className="flex items-start justify-between gap-2">
                                                    <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                                                        {stay.name}
                                                    </h3>
                                                    {isSelected && (
                                                        <span className="shrink-0 text-xs font-extrabold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md">
                                                            ✓ Nel preventivo
                                                        </span>
                                                    )}
                                                </div>
                                                {stay.zone && (
                                                    <div className="text-xs text-slate-500 font-semibold mt-0.5">
                                                        {stay.zone}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="text-xs bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl space-y-0.5">
                                                <div className="font-extrabold text-emerald-800 flex items-center gap-1.5">
                                                    <MapPin className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                                                    <span>
                                                        Distanza dal centro: {stay.centerBadge || stay.distanceFromCenter}
                                                    </span>
                                                </div>
                                                {stay.walkingToCenter && (
                                                    <div className="text-[11px] font-medium text-emerald-900/80 pl-5">
                                                        🚶 {stay.walkingToCenter}
                                                    </div>
                                                )}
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

                                            <div
                                                className={`rounded-xl border px-3 py-2 text-[11px] ${
                                                    evaluation.passes
                                                        ? 'border-emerald-200 bg-emerald-50/60'
                                                        : 'border-red-200 bg-red-50'
                                                }`}
                                            >
                                                <div className="flex items-center justify-between font-extrabold mb-1">
                                                    <span
                                                        className={
                                                            evaluation.passes
                                                                ? 'text-emerald-800'
                                                                : 'text-red-700'
                                                        }
                                                    >
                                                        {evaluation.passes
                                                            ? '✓ Supera tutti i criteri'
                                                            : '✗ Non supera i criteri'}
                                                    </span>
                                                    {evaluation.adjustedScore != null && (
                                                        <span
                                                            className="text-slate-700"
                                                            title="Voto corretto per il numero di recensioni"
                                                        >
                                                            Affidabilità{' '}
                                                            {evaluation.adjustedScore
                                                                .toFixed(1)
                                                                .replace('.', ',')}
                                                        </span>
                                                    )}
                                                </div>
                                                <ul className="space-y-0.5">
                                                    {evaluation.checks.map((ch) => (
                                                        <li
                                                            key={ch.id}
                                                            className="flex items-center justify-between gap-2"
                                                        >
                                                            <span
                                                                className={
                                                                    ch.ok ? 'text-slate-600' : 'text-red-700'
                                                                }
                                                            >
                                                                {ch.ok ? '✓' : '✗'} {ch.label}
                                                            </span>
                                                            <span className="font-bold text-slate-800 text-right">
                                                                {ch.value}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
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
                                                {stay.publicSameRate && stay.publicSameRate !== stay.priceTotal && (
                                                    <div className="text-[11px] text-slate-400 line-through">
                                                        senza Genius {stay.publicSameRate}€
                                                    </div>
                                                )}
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

                                        {stay.altPrices && (
                                            <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                                                {[
                                                    ['free', 'Cancellazione gratuita'],
                                                    ['nr', 'Non rimborsabile']
                                                ].map(([key, label]) => {
                                                    const total = stay.altPrices[key];
                                                    const isUsed = Boolean(cancelMode) && stay.usedCancel === key;
                                                    return (
                                                        <div
                                                            key={key}
                                                            className={`rounded-lg border px-2 py-1.5 ${
                                                                isUsed
                                                                    ? 'border-teal-400 bg-teal-50'
                                                                    : 'border-slate-200 bg-slate-50'
                                                            }`}
                                                        >
                                                            <div className="text-slate-500 font-semibold">
                                                                {label}
                                                            </div>
                                                            {total != null ? (
                                                                <div className="font-extrabold text-slate-800">
                                                                    {total}€{' '}
                                                                    <span className="font-medium text-slate-500">
                                                                        ({Math.round(total / meta.guests)}€ a testa)
                                                                    </span>
                                                                </div>
                                                            ) : (
                                                                <div className="font-bold text-slate-400">
                                                                    Non disponibile per {meta.guests}
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                                {stay.altPrices.free != null && stay.altPrices.nr != null && (
                                                    <div className="col-span-2 text-slate-600">
                                                        La cancellazione gratuita costa{' '}
                                                        <strong>
                                                            +{stay.altPrices.free - stay.altPrices.nr}€
                                                        </strong>{' '}
                                                        (+
                                                        {Math.round(
                                                            (stay.altPrices.free - stay.altPrices.nr) /
                                                                meta.guests
                                                        )}
                                                        € a testa)
                                                    </div>
                                                )}
                                                {stay.cancelFallback && (
                                                    <div className="col-span-2 font-bold text-amber-700">
                                                        ⚠️ Tariffa{' '}
                                                        {cancelMode === 'free'
                                                            ? 'con cancellazione gratuita'
                                                            : 'non rimborsabile'}{' '}
                                                        non disponibile: nel preventivo usiamo l’altra.
                                                    </div>
                                                )}
                                                {stay.bookingUnits && (
                                                    <div className="col-span-2 text-slate-600">
                                                        Da prenotare: {stay.bookingUnits}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {stay.priceNote && (
                                            <p className="text-[11px] text-slate-500 leading-snug">
                                                {stay.priceNote}
                                            </p>
                                        )}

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

                {/* INFO PRATICHE GRUPPO & GALLERIA */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                        <div className="flex items-center gap-2.5 mb-3">
                            <Train className="w-6 h-6 text-indigo-600" />
                            <h3 className="text-lg font-extrabold text-slate-900">
                                Aeroporto → Centro (×{meta.guests})
                            </h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            {selectedCity.airportTransfer}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                        <div className="flex items-center gap-2.5 mb-3">
                            <Moon className="w-6 h-6 text-pink-600" />
                            <h3 className="text-lg font-extrabold text-slate-900">
                                Vita Notturna: {selectedCity.nightlife.rating}
                            </h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            {selectedCity.nightlife.description}
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                        <div className="flex items-center gap-2.5 mb-3">
                            <Compass className="w-6 h-6 text-emerald-600" />
                            <h3 className="text-lg font-extrabold text-slate-900">
                                Quartieri Consigliati
                            </h3>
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
                    <h3 className="text-lg font-extrabold text-slate-900 mb-4 flex items-center gap-2">
                        <Sun className="w-5 h-5 text-amber-500" />
                        Galleria Fotografica {selectedCity.name}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {selectedCity.images.map((img, i) => (
                            <div
                                key={i}
                                onClick={() => openImage(img)}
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

                {/* ULTIMA SEZIONE UNIFICATA: PROSPETTO PREVENTIVO + DROPDOWN ITINERARIO SU MISURA */}
                <section
                    id="final-quote-section"
                    className="bg-white rounded-3xl shadow-2xl border-2 border-indigo-600/30 overflow-hidden scroll-mt-20"
                >
                    {/* Intestazione Preventivo */}
                    <div className="bg-linear-to-r from-slate-950 via-indigo-950 to-blue-950 text-white p-6 sm:p-8">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div>
                                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-300 mb-1.5">
                                    <FileText className="w-4 h-4" />
                                    Preventivo & Itinerario su Misura • Riepilogo Finale
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-black">
                                    Preventivo {selectedCity.flag} {selectedCity.name} — {meta.guests} Persone
                                </h2>
                                <p className="text-xs sm:text-sm text-blue-200 mt-1">
                                    {meta.period} ({meta.nights} notti) • da {meta.departureAirport}
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5">
                                <button
                                    type="button"
                                    onClick={copyQuoteToClipboard}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg transition cursor-pointer"
                                >
                                    {copiedQuote ? (
                                        <>
                                            <Check className="w-4 h-4 stroke-[3]" />
                                            <span>Preventivo copiato per WhatsApp!</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-4 h-4" />
                                            <span>Copia Preventivo per WhatsApp</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Tabella Voci del Preventivo */}
                    <div className="p-6 sm:p-8 space-y-6">
                        {/* Componi il preventivo: scelte libere di volo, ritorno, alloggio e opzioni */}
                        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4">
                            <div className="text-sm font-extrabold text-indigo-900 mb-3">
                                Componi il tuo preventivo
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                                <label className="flex flex-col gap-1 font-semibold text-slate-600">
                                    Volo di andata (ven 26)
                                    <select
                                        value={active.flight.id}
                                        onChange={(e) => setSelectedFlightId(e.target.value)}
                                        className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
                                    >
                                        {selectedCity.flights.map((f) => (
                                            <option key={f.id} value={f.id}>
                                                {f.departureTime} • {f.airline} •{' '}
                                                {f.direct ? 'diretto' : 'scalo'}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <label className="flex flex-col gap-1 font-semibold text-slate-600">
                                    Ritorno (lun 29) • prezzo A/R
                                    <select
                                        value={active.flight.returnChoice?.id ?? ''}
                                        onChange={(e) =>
                                            setCustomReturnByFlight((prev) => ({
                                                ...prev,
                                                [active.flight.id]: e.target.value
                                            }))
                                        }
                                        className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
                                    >
                                        {(active.flight.returnOptions || []).map((r) => (
                                            <option key={r.id} value={r.id}>
                                                {r.time} • {r.airline} •{' '}
                                                {baggageMode === 'trolley'
                                                    ? r.priceTrolley
                                                    : r.priceBackpack}
                                                €
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <label className="flex flex-col gap-1 font-semibold text-slate-600">
                                    Alloggio
                                    <select
                                        value={active.stay.id}
                                        onChange={(e) => setSelectedStayId(e.target.value)}
                                        className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
                                    >
                                        {selectedCity.accommodations.map((st) => (
                                            <option key={st.id} value={st.id}>
                                                {st.name} • {st.centerBadge} • {st.pricePerPerson}€ a testa
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <label className="flex flex-col gap-1 font-semibold text-slate-600">
                                    Bagaglio
                                    <select
                                        value={baggageMode}
                                        onChange={(e) => setBaggageMode(e.target.value)}
                                        className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
                                    >
                                        <option value="backpack">Solo zainetto</option>
                                        <option value="trolley">Zainetto + trolley 10 kg</option>
                                    </select>
                                </label>
                                <label className="flex flex-col gap-1 font-semibold text-slate-600">
                                    Tariffa alloggio
                                    <select
                                        value={cancelMode ?? ''}
                                        onChange={(e) => setCancelMode(e.target.value || null)}
                                        className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
                                    >
                                        <option value="">La più economica</option>
                                        <option value="free">Cancellazione gratuita</option>
                                        <option value="nr">Non rimborsabile</option>
                                    </select>
                                </label>
                                <label className="flex flex-col gap-1 font-semibold text-slate-600">
                                    Prezzi
                                    <select
                                        value={priceMode}
                                        onChange={(e) => setPriceMode(e.target.value)}
                                        className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
                                    >
                                        <option value="genius">Genius 2 (se prenota chi ha Genius)</option>
                                        <option value="public">Pubblici</option>
                                    </select>
                                </label>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b-2 border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                                        <th className="py-3 pr-4">Voce del Preventivo</th>
                                        <th className="py-3 px-4">Dettagli & Condizioni</th>
                                        <th className="py-3 px-4 text-right">Quota / Persona</th>
                                        <th className="py-3 pl-4 text-right">Totale ({meta.guests} Persone)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 text-sm">
                                    {/* Riga 1: Volo */}
                                    <tr>
                                        <td className="py-4 pr-4 align-top">
                                            <div className="font-extrabold text-slate-900 flex items-center gap-2">
                                                <Plane className="w-4 h-4 text-blue-600 shrink-0" />
                                                <span>Volo A/R {active.flight.airline}</span>
                                            </div>
                                            <div className="text-xs text-slate-500 mt-0.5">
                                                {active.flight.flightCode} • {active.flight.stopsLabel}
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 align-top text-xs sm:text-sm text-slate-700 space-y-1">
                                            <div>
                                                <strong>Andata:</strong> {active.flight.departureDate} ({active.flight.departureTime}) •{' '}
                                                <strong>Ritorno:</strong> {active.flight.returnDate} ({active.flight.returnLabel || active.flight.returnTime})
                                            </div>
                                            <div className="text-xs text-blue-700 font-semibold">
                                                Bagaglio scelto ({baggageMode === 'trolley' ? 'Zainetto + Trolley 10kg' : 'Solo Zainetto'}):{' '}
                                                {baggageMode === 'trolley'
                                                    ? active.flight.baggageNoteTrolley
                                                    : active.flight.baggageNoteBackpack}
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 align-top text-right font-extrabold text-slate-900 text-base">
                                            {active.flightPrice}€
                                        </td>
                                        <td className="py-4 pl-4 align-top text-right font-bold text-slate-700">
                                            {(active.flightPrice * meta.guests).toLocaleString('it-IT')}€
                                        </td>
                                    </tr>

                                    {/* Riga 2: Alloggio */}
                                    <tr>
                                        <td className="py-4 pr-4 align-top">
                                            <div className="font-extrabold text-slate-900 flex items-center gap-2">
                                                <Home className="w-4 h-4 text-purple-600 shrink-0" />
                                                <span>{active.stay.name}</span>
                                            </div>
                                            <div className="text-xs text-purple-700 font-bold mt-0.5">
                                                {active.stay.type} • {active.stay.platform}
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 align-top text-xs sm:text-sm text-slate-700 space-y-1">
                                            <div>
                                                <strong>3 notti</strong> (Check-in Ven 26/03 – Check-out Lun 29/03)
                                                {active.stay.zone ? ` • ${active.stay.zone}` : ''}
                                            </div>
                                            <div className="text-emerald-700 font-bold flex items-center gap-1">
                                                <MapPin className="w-3.5 h-3.5 shrink-0" />
                                                <span>Distanza dal centro: {active.stay.distanceFromCenter}</span>
                                            </div>
                                            <div className="text-xs text-slate-500">
                                                {active.stay.roomsConfig}
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 align-top text-right font-extrabold text-slate-900 text-base">
                                            {active.stay.pricePerPerson}€
                                        </td>
                                        <td className="py-4 pl-4 align-top text-right font-bold text-slate-700">
                                            {active.stay.priceTotal.toLocaleString('it-IT')}€
                                        </td>
                                    </tr>

                                    {/* Riga Totale Principale Volo + Alloggio */}
                                    <tr className="bg-indigo-50/70 font-bold">
                                        <td className="py-5 pr-4 pl-3 rounded-l-xl text-slate-900 font-black text-base">
                                            TOTALE PREVENTIVO (Volo + Alloggio)
                                        </td>
                                        <td className="py-5 px-4">
                                            {renderBudgetPill(active.totalPerPerson)}
                                        </td>
                                        <td className="py-5 px-4 text-right text-2xl sm:text-3xl font-black text-indigo-700">
                                            {active.totalPerPerson}€
                                        </td>
                                        <td className="py-5 pl-4 pr-3 rounded-r-xl text-right text-xl font-black text-slate-900">
                                            {active.totalGroup.toLocaleString('it-IT')}€
                                        </td>
                                    </tr>

                                    {/* Riga Informativa Transfer Aeroporto A/R */}
                                    <tr className="text-slate-500 text-xs">
                                        <td className="py-3 pr-4 font-semibold">
                                            + Stima Transfer Aeroporto ⇄ Centro A/R (in loco)
                                        </td>
                                        <td className="py-3 px-4">{selectedCity.airportTransfer}</td>
                                        <td className="py-3 px-4 text-right font-semibold">
                                            ~{active.transferPP}€
                                        </td>
                                        <td className="py-3 pl-4 text-right font-semibold">
                                            ~{active.transferPP * meta.guests}€ (tot. stimato con transfer:{' '}
                                            {active.totalWithTransferPP}€/testa)
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        {/* Azioni Dirette Prenotazione dal Preventivo */}
                        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                            <div className="text-xs text-slate-500">
                                💡 Cambia volo, ritorno o alloggio qui sopra per aggiornare sia il preventivo sia
                                l’itinerario espandibile qui sotto.
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                                <a
                                    href={active.flight.bookingUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold shadow-md transition"
                                >
                                    <Plane className="w-4 h-4" />
                                    <span>Prenota Volo ({active.flightPrice}€)</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                                <a
                                    href={active.stay.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition"
                                >
                                    <Home className="w-4 h-4" />
                                    <span>
                                        Prenota su {active.stay.platform} ({active.stay.pricePerPerson}€)
                                    </span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* DROPDOWN ESPANDIBILE: ITINERARIO SU MISURA PER LA COMBINAZIONE SELEZIONATA */}
                    <MadridItinerarySection
                        city={selectedCity}
                        active={active}
                        baggageMode={baggageMode}
                        guests={meta.guests}
                        targetBudget={targetBudget}
                        maxBudget={maxBudget}
                        isOpen={itineraryOpen}
                        onToggle={() => setItineraryOpen((o) => !o)}
                        onSelectCombination={handleSelectMadridCombo}
                    />
                </section>
            </main>

            {/* Footer */}
            <footer className="mt-16 bg-slate-950 text-slate-400 py-8 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
                    <div>
                        {selectedCity.flag} <strong>Madrid</strong> • Gruppo {meta.guests} Persone •{' '}
                        <strong>Ven 26 – Lun 29 Marzo 2027</strong> • Partenza da Napoli (NAP)
                    </div>
                    <div>
                        Link ufficiali diretti su <strong>Booking.com</strong>, <strong>Google Voli</strong> e{' '}
                        <strong>Airbnb</strong> (No Ostelli)
                    </div>
                </div>
            </footer>

            {/* Modale Immagine */}
            {selectedImage && (
                <div
                    onClick={closeImage}
                    className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                >
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            closeImage();
                        }}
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
