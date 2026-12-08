import {
    AlertTriangle,
    Award,
    Backpack,
    Building2,
    Calendar,
    Camera,
    Check,
    CheckCircle2,
    ChevronLeft,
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
    Scale,
    ShieldCheck,
    Sparkles,
    Star,
    Sun,
    Ticket,
    Train,
    Users,
    X
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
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

// Routing via hash (#/madrid) così funzionano le frecce Avanti/Indietro del browser
// anche su GitHub Pages, senza configurare il server.
const VALID_CITY_IDS = new Set(travelData.destinations.map((d) => d.id));
const readCityFromHash = () => {
    const match = window.location.hash.match(/^#\/([\w-]+)/);
    const id = match ? match[1] : null;
    return id && VALID_CITY_IDS.has(id) ? id : null;
};

export default function Homepage() {
    // 'backpack' = Solo zainetto | 'trolley' = Zainetto + Trolley 10 kg
    const [baggageMode, setBaggageMode] = useState('backpack');
    const [stayFilter, setStayFilter] = useState('all'); // 'all' | 'house' | 'hotel'
    const [onlyDirectFlights, setOnlyDirectFlights] = useState(false);
    const [sortBy, setSortBy] = useState('rank'); // 'rank' | 'price'
    const [selectedCityId, setSelectedCityIdState] = useState(readCityFromHash);
    const [customFlightByCity, setCustomFlightByCity] = useState({});
    const [customStayByCity, setCustomStayByCity] = useState({});
    const [customReturnByFlight, setCustomReturnByFlight] = useState({});
    const [selectedImage, setSelectedImage] = useState(null);

    // Posizione di scroll per ogni pagina, ripristinata quando si torna indietro
    const scrollByPage = useRef({});
    const restoreScrollOnNextRender = useRef(false);

    useEffect(() => {
        if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

        const syncFromHistory = () => {
            const cityId = readCityFromHash();
            setSelectedCityIdState((prev) => {
                if (prev !== cityId) restoreScrollOnNextRender.current = true;
                return cityId;
            });
            if (!window.history.state?.lightbox) setSelectedImage(null);
        };

        window.addEventListener('popstate', syncFromHistory);
        window.addEventListener('hashchange', syncFromHistory);
        return () => {
            window.removeEventListener('popstate', syncFromHistory);
            window.removeEventListener('hashchange', syncFromHistory);
        };
    }, []);

    useEffect(() => {
        const key = selectedCityId || 'home';
        if (restoreScrollOnNextRender.current) {
            restoreScrollOnNextRender.current = false;
            window.scrollTo({ top: scrollByPage.current[key] || 0 });
        } else {
            window.scrollTo({ top: 0 });
        }
    }, [selectedCityId]);

    // Apre una città (o la home con null) aggiungendo una voce alla cronologia del browser
    const setSelectedCityId = (cityId) => {
        scrollByPage.current[selectedCityId || 'home'] = window.scrollY;
        const target = cityId ? `#/${cityId}` : '#/';
        if (cityId === selectedCityId) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        setSelectedCityIdState(cityId);
        window.history.pushState(null, '', target);
    };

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

    // Stato Confronto Automatico (max 3 città)
    const [compareIds, setCompareIds] = useState([]);
    const [optionsOpen, setOptionsOpen] = useState(false);
    const [compareNotice, setCompareNotice] = useState('');
    const [copiedCityId, setCopiedCityId] = useState(null);

    const { meta } = travelData;
    // 'genius' = prezzi con account Booking Genius 2 | 'public' = stessa tariffa senza sconto Genius
    const [priceMode, setPriceMode] = useState('genius');
    // null = nessuna scelta (si usa la tariffa più economica) | 'free' = cancellazione gratuita | 'nr' = non rimborsabile
    const [cancelMode, setCancelMode] = useState(null);
    const destinations = useMemo(
        () =>
            travelData.destinations.map((d) => ({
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
            })),
        [priceMode, cancelMode, customReturnByFlight, meta.guests]
    );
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
        const recommendedFlight = flights.find((f) => f.recommended) || cheapestFlight;

        const cheapestStay = [...stays].sort((a, b) => a.pricePerPerson - b.pricePerPerson)[0];
        const recommendedStay = stays.find((s) => s.recommended) || cheapestStay;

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

    const getActiveCitySelection = (city) => {
        const combo = getBestComboForCity(city);
        const flight =
            city.flights.find((f) => f.id === customFlightByCity[city.id]) || combo.recommendedFlight;
        const stay =
            city.accommodations.find((s) => s.id === customStayByCity[city.id]) || combo.recommendedStay;
        const flightPrice = getFlightPrice(flight);
        const totalPerPerson = flightPrice + stay.pricePerPerson;
        const totalGroup = totalPerPerson * meta.guests;
        const transferPP = city.transferEstimatePerPerson || 10;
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
    };

    const toggleCompareCity = (cityId, e) => {
        if (e) e.stopPropagation();
        setCompareNotice('');
        setCompareIds((prev) => {
            if (prev.includes(cityId)) {
                return prev.filter((id) => id !== cityId);
            }
            if (prev.length >= 3) {
                setCompareNotice('Puoi confrontare massimo 3 città alla volta: deselezionane una per aggiungerne un’altra.');
                return prev;
            }
            return [...prev, cityId];
        });
    };

    const jumpToComparison = () => {
        setSelectedCityId(null);
        setTimeout(() => {
            const el = document.getElementById('auto-compare-section');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
    };

    const jumpToMadridItinerary = () => {
        if (selectedCityId !== 'madrid') {
            setSelectedCityId('madrid');
        }
        setTimeout(() => {
            const el = document.getElementById('madrid-itinerary-section');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
    };

    const handleSelectMadridCombo = (flightId, returnId, stayId) => {
        if (flightId) {
            setCustomFlightByCity((prev) => ({ ...prev, madrid: flightId }));
        }
        if (flightId && returnId) {
            setCustomReturnByFlight((prev) => ({ ...prev, [flightId]: returnId }));
        }
        if (stayId) {
            setCustomStayByCity((prev) => ({ ...prev, madrid: stayId }));
        }
    };

    const copyQuoteToClipboard = (city, active) => {
        const bagLabel = baggageMode === 'trolley' ? 'Zainetto + Trolley 10kg' : 'Solo Zainetto';
        const text = [
            `📋 PREVENTIVO ${city.flag} ${city.name.toUpperCase()} (${meta.period})`,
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
        setCopiedCityId(city.id);
        setTimeout(() => setCopiedCityId(null), 2500);
    };

    const sortedDestinations = [...destinations].sort((a, b) => {
        if (sortBy === 'price') {
            return getBestComboForCity(a).recTotalPerPerson - getBestComboForCity(b).recTotalPerPerson;
        }
        return a.rank - b.rank;
    });

    const selectedCity = destinations.find((d) => d.id === selectedCityId) || null;
    const comparedCities = compareIds
        .map((id) => destinations.find((d) => d.id === id))
        .filter(Boolean);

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
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50/50 to-indigo-50 text-slate-900 pb-20">
            {/* Header compatto: una riga, opzioni in un pannello apribile */}
            <header className="sticky top-0 z-40 bg-slate-950 text-white shadow-lg border-b border-white/10">
                <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
                    <button
                        type="button"
                        onClick={() => setSelectedCityId(null)}
                        className="flex items-center gap-2 min-w-0 cursor-pointer"
                    >
                        <Plane className="w-5 h-5 text-cyan-300 shrink-0" />
                        <span className="font-extrabold text-sm sm:text-base truncate">26–29 Mar 2027</span>
                        <span className="hidden sm:inline text-xs text-blue-200">
                            • {meta.guests} pers. da {meta.departureAirport.split(' ')[0]}
                        </span>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={jumpToMadridItinerary}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-xs font-extrabold text-emerald-200 cursor-pointer"
                        >
                            <span>🇪🇸 Itinerari Madrid</span>
                        </button>
                        <button
                            type="button"
                            onClick={jumpToComparison}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-cyan-200 cursor-pointer"
                        >
                            <Scale className="w-4 h-4" />
                            <span>{compareIds.length > 0 ? `${compareIds.length}/3` : 'Paragona'}</span>
                        </button>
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

            {/* VISTA PRINCIPALE: CONFRONTO 5 METE */}
            {!selectedCity && (
                <>
                    {/* Hero compatto */}
                    <section className="bg-linear-to-b from-indigo-950 to-slate-900 text-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
                            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                                5 mete per {meta.guests}, da Napoli
                            </h2>
                            <p className="mt-2 text-sm sm:text-base text-blue-100/90">
                                Ven 26 – Lun 29 marzo 2027 (3 notti) • volo A/R + alloggio, prezzi a persona • obiettivo
                                ≤ {targetBudget}€ (max {maxBudget}
                                €)
                            </p>
                            <div className="mt-4">
                                <button
                                    type="button"
                                    onClick={jumpToMadridItinerary}
                                    className="inline-flex flex-wrap items-center gap-2 px-4 py-2.5 rounded-2xl bg-linear-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-slate-950 text-xs sm:text-sm font-black shadow-lg transition cursor-pointer"
                                >
                                    <span>🇪🇸 Meta scelta: Madrid — Apri gli Itinerari per tutte le 36 combinazioni →</span>
                                </button>
                            </div>
                            <details className="mt-3 text-xs sm:text-sm text-blue-100/80">
                                <summary className="cursor-pointer font-semibold text-amber-200">
                                    ⚠️ Pasqua: prezzi alti • come calcoliamo i prezzi
                                </summary>
                                <ul className="mt-2 space-y-1 list-disc pl-5">
                                    <li>{meta.easterNote}</li>
                                    {meta.flightNote && <li>{meta.flightNote}</li>}
                                    {meta.selectionNote && <li>{meta.selectionNote}</li>}
                                    {meta.geniusNote && <li>{meta.geniusNote}</li>}
                                    {meta.cancellationNote && <li>{meta.cancellationNote}</li>}
                                    {meta.priceSources && <li>{meta.priceSources}</li>}
                                </ul>
                            </details>
                        </div>
                    </section>

                    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
                        {/* SEZIONE PARAGONE AUTOMATICO TRA 2 O 3 CITTÀ */}
                        <section
                            id="auto-compare-section"
                            className="bg-white rounded-3xl shadow-xl border-2 border-indigo-200/80 overflow-hidden scroll-mt-24"
                        >
                            <div className="p-6 sm:p-8 bg-linear-to-r from-indigo-950 via-blue-950 to-slate-900 text-white">
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                    <div>
                                        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-300 mb-1.5">
                                            <Scale className="w-4 h-4" />
                                            Paragone
                                        </div>
                                        <h3 className="text-xl sm:text-2xl font-black">Scegli 2 o 3 mete da confrontare</h3>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setCompareNotice('');
                                                setCompareIds(['madrid', 'lisbona', 'valencia']);
                                            }}
                                            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-cyan-200 transition cursor-pointer"
                                        >
                                            ⚡ Top 3 (Madrid • Lisbona • Valencia)
                                        </button>
                                        {compareIds.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setCompareNotice('');
                                                    setCompareIds([]);
                                                }}
                                                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-red-500/30 border border-white/15 text-xs font-bold text-slate-200 transition cursor-pointer"
                                            >
                                                Svuota
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Selettore Chip delle 5 Città */}
                                <div className="mt-5 flex flex-wrap gap-2.5">
                                    {destinations.map((city) => {
                                        const isSelected = compareIds.includes(city.id);
                                        const sel = getActiveCitySelection(city);

                                        return (
                                            <button
                                                key={city.id}
                                                type="button"
                                                onClick={(e) => toggleCompareCity(city.id, e)}
                                                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-sm font-extrabold transition-all cursor-pointer border ${
                                                    isSelected
                                                        ? 'bg-linear-to-r from-cyan-400 to-blue-500 text-slate-950 border-cyan-300 shadow-lg scale-[1.02]'
                                                        : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
                                                }`}
                                            >
                                                <span>{city.flag}</span>
                                                <span>{city.name}</span>
                                                <span
                                                    className={`px-2 py-0.5 rounded-full text-xs font-black ${
                                                        isSelected
                                                            ? 'bg-slate-950/20 text-slate-950'
                                                            : 'bg-white/15 text-cyan-200'
                                                    }`}
                                                >
                                                    {sel.totalPerPerson}€
                                                </span>
                                                {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                                            </button>
                                        );
                                    })}
                                </div>

                                {compareNotice && (
                                    <div className="mt-3 text-xs font-bold text-amber-300 bg-amber-500/15 border border-amber-400/30 px-3.5 py-2 rounded-xl inline-block">
                                        ⚠️ {compareNotice}
                                    </div>
                                )}
                            </div>

                            {/* Corpo Paragone Automatico */}
                            {comparedCities.length < 2 ? (
                                <div className="p-8 text-center text-slate-600 bg-slate-50/70">
                                    <Scale className="w-10 h-10 text-indigo-400 mx-auto mb-2" />
                                    <p className="font-bold text-slate-800">
                                        Scegli almeno 2 città.
                                    </p>
                                </div>
                            ) : (() => {
                                const selections = comparedCities.map((c) => ({
                                    city: c,
                                    active: getActiveCitySelection(c)
                                }));
                                const cheapest = [...selections].sort(
                                    (a, b) => a.active.totalPerPerson - b.active.totalPerPerson
                                )[0];
                                const mostExpensive = [...selections].sort(
                                    (a, b) => b.active.totalPerPerson - a.active.totalPerPerson
                                )[0];
                                const bestValue = [...selections].sort(
                                    (a, b) => b.city.valueScore - a.city.valueScore
                                )[0];
                                const priceSpread =
                                    mostExpensive.active.totalPerPerson - cheapest.active.totalPerPerson;

                                return (
                                    <div className="p-6 sm:p-8 space-y-6">
                                        {/* Verdetto Automatico Intelligente */}
                                        <div className="p-4 sm:p-5 rounded-2xl bg-linear-to-r from-emerald-50 via-cyan-50 to-indigo-50 border border-emerald-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div className="space-y-1">
                                                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                                                    <Sparkles className="w-4 h-4 text-emerald-600" />
                                                    Verdetto Automatico tra{' '}
                                                    {selections.map((s) => s.city.name).join(', ')}
                                                </div>
                                                <p className="text-sm text-slate-800 leading-relaxed">
                                                    <strong>
                                                        {cheapest.city.flag} {cheapest.city.name}
                                                    </strong>{' '}
                                                    è la scelta più economica a{' '}
                                                    <strong>{cheapest.active.totalPerPerson}€/persona</strong>
                                                    {priceSpread > 0 && (
                                                        <>
                                                            {' '}
                                                            (risparmi <strong>{priceSpread}€ a testa</strong> •{' '}
                                                            <strong>{priceSpread * meta.guests}€ sul gruppo</strong>{' '}
                                                            rispetto a {mostExpensive.city.name})
                                                        </>
                                                    )}
                                                    . Miglior indice Qualità/Prezzo & Posizione:{' '}
                                                    <strong>
                                                        {bestValue.city.flag} {bestValue.city.name} (
                                                        {bestValue.city.valueScore}/10)
                                                    </strong>
                                                    .
                                                </p>
                                            </div>
                                        </div>

                                        {/* Colonne Fianco a Fianco (2 o 3 città) */}
                                        <div
                                            className={`grid grid-cols-1 gap-6 ${
                                                selections.length === 2 ? 'md:grid-cols-2' : 'lg:grid-cols-3'
                                            }`}
                                        >
                                            {selections.map(({ city, active }) => {
                                                const isCheapest = city.id === cheapest.city.id;
                                                const isBestValue = city.id === bestValue.city.id;

                                                return (
                                                    <div
                                                        key={city.id}
                                                        className={`rounded-2xl border-2 overflow-hidden flex flex-col justify-between transition-all ${
                                                            isCheapest
                                                                ? 'border-emerald-500 bg-emerald-50/20 shadow-lg'
                                                                : 'border-slate-200 bg-white shadow-md'
                                                        }`}
                                                    >
                                                        <div>
                                                            {/* Header Colonna */}
                                                            <div className="relative h-36 overflow-hidden">
                                                                <img
                                                                    src={city.heroImage}
                                                                    alt={city.name}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                                <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-900/40 to-transparent" />
                                                                <button
                                                                    type="button"
                                                                    onClick={(e) => toggleCompareCity(city.id, e)}
                                                                    title="Rimuovi dal confronto"
                                                                    className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white cursor-pointer"
                                                                >
                                                                    <X className="w-4 h-4" />
                                                                </button>
                                                                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                                                                    {isCheapest && (
                                                                        <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-400 text-slate-950 shadow">
                                                                            💰 Più Economica
                                                                        </span>
                                                                    )}
                                                                    {isBestValue && (
                                                                        <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-300 text-slate-950 shadow">
                                                                            🏆 Top Q/P ({city.valueScore})
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                                                                    <div className="text-2xl font-black">
                                                                        {city.flag} {city.name}
                                                                    </div>
                                                                    <div className="text-right">
                                                                        <div className="text-2xl font-black text-cyan-300">
                                                                            {active.totalPerPerson}€
                                                                        </div>
                                                                        <div className="text-[11px] text-slate-300">
                                                                            {active.totalGroup}€ (×{meta.guests})
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Righe Confronto */}
                                                            <div className="p-5 space-y-3.5 text-sm divide-y divide-slate-100">
                                                                <div className="flex items-center justify-between pb-1">
                                                                    <span className="text-xs font-bold text-slate-500 uppercase">
                                                                        Stato Budget
                                                                    </span>
                                                                    {renderBudgetPill(active.totalPerPerson)}
                                                                </div>

                                                                <div className="pt-3">
                                                                    <div className="flex items-center justify-between mb-1">
                                                                        <span className="text-xs font-bold text-blue-700 uppercase flex items-center gap-1">
                                                                            <Plane className="w-3.5 h-3.5" /> Volo A/R
                                                                        </span>
                                                                        <span className="font-black text-slate-900">
                                                                            {active.flightPrice}€
                                                                        </span>
                                                                    </div>
                                                                    <div className="font-bold text-slate-800 text-xs">
                                                                        {active.flight.airline} •{' '}
                                                                        <span
                                                                            className={
                                                                                active.flight.direct
                                                                                    ? 'text-emerald-700'
                                                                                    : 'text-amber-700'
                                                                            }
                                                                        >
                                                                            {active.flight.stopsLabel}
                                                                        </span>
                                                                    </div>
                                                                    <div className="text-xs text-slate-500 mt-0.5">
                                                                        Ven {active.flight.departureTime} • Lun{' '}
                                                                        {active.flight.returnTime}
                                                                    </div>
                                                                </div>

                                                                <div className="pt-3">
                                                                    <div className="flex items-center justify-between mb-1">
                                                                        <span className="text-xs font-bold text-purple-700 uppercase flex items-center gap-1">
                                                                            <Home className="w-3.5 h-3.5" /> Alloggio 3
                                                                            Notti
                                                                        </span>
                                                                        <span className="font-black text-slate-900">
                                                                            {active.stay.pricePerPerson}€
                                                                        </span>
                                                                    </div>
                                                                    <div className="font-bold text-slate-800 text-xs line-clamp-1">
                                                                        {active.stay.name}
                                                                    </div>
                                                                    <div className="text-xs text-emerald-700 font-semibold mt-0.5">
                                                                        📍 {active.stay.distanceFromCenter}
                                                                    </div>
                                                                    <div className="text-[11px] text-slate-500 mt-0.5">
                                                                        {active.stay.type} • {active.stay.platform} (
                                                                        {active.stay.priceTotal}€÷{meta.guests})
                                                                    </div>
                                                                </div>

                                                                <div className="pt-3 grid grid-cols-2 gap-2 text-xs">
                                                                    <div className="bg-slate-50 p-2.5 rounded-xl">
                                                                        <div className="text-slate-400 font-bold uppercase text-[10px]">
                                                                            Clima Marzo
                                                                        </div>
                                                                        <div className="font-bold text-slate-800 mt-0.5">
                                                                            {city.weatherMarch.split('•')[0]}
                                                                        </div>
                                                                    </div>
                                                                    <div className="bg-slate-50 p-2.5 rounded-xl">
                                                                        <div className="text-slate-400 font-bold uppercase text-[10px]">
                                                                            Movida
                                                                        </div>
                                                                        <div className="font-bold text-slate-800 mt-0.5">
                                                                            {city.nightlife.rating}
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="pt-3">
                                                                    <div className="text-xs font-bold text-slate-500 uppercase mb-1.5">
                                                                        🏛️ Attrazioni Iconiche
                                                                    </div>
                                                                    <div className="flex flex-wrap gap-1.5">
                                                                        {city.attractions.slice(0, 4).map((att, i) => (
                                                                            <span
                                                                                key={i}
                                                                                className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 text-[11px] font-semibold border border-indigo-100"
                                                                            >
                                                                                {att.name.split('&')[0].trim()}
                                                                            </span>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="p-4 bg-slate-50 border-t border-slate-100">
                                                            <button
                                                                type="button"
                                                                onClick={() => setSelectedCityId(city.id)}
                                                                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition cursor-pointer"
                                                            >
                                                                Apri scheda & preventivo {city.name} →
                                                            </button>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })()}
                        </section>

                        {/* Tabella Comparativa Rapida */}
                        <section className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
                            <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                <div>
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                                        <Award className="w-6 h-6 text-indigo-600" />
                                        Classifica
                                    </h3>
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
                                            <th className="py-3.5 px-4">Paragona</th>
                                            <th className="py-3.5 px-4">Meta</th>
                                            <th className="py-3.5 px-4">Volo A/R</th>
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
                                            const inCompare = compareIds.includes(city.id);

                                            return (
                                                <tr
                                                    key={city.id}
                                                    onClick={() => setSelectedCityId(city.id)}
                                                    className="hover:bg-indigo-50/60 transition cursor-pointer"
                                                >
                                                    <td
                                                        className="py-4 px-4"
                                                        onClick={(e) => toggleCompareCity(city.id, e)}
                                                    >
                                                        <button
                                                            type="button"
                                                            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                                                                inCompare
                                                                    ? 'bg-indigo-600 text-white border-indigo-600'
                                                                    : 'bg-white text-slate-700 border-slate-300 hover:border-indigo-400'
                                                            }`}
                                                        >
                                                            {inCompare ? '✓ Scelta' : '+ Confronta'}
                                                        </button>
                                                    </td>
                                                    <td className="py-4 px-4">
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
                            <div>
                                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                                    Le 5 mete
                                </h3>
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
                                    const inCompare = compareIds.includes(city.id);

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
                                                        <button
                                                            type="button"
                                                            onClick={(e) => toggleCompareCity(city.id, e)}
                                                            className={`px-3 py-1.5 rounded-full text-xs font-extrabold backdrop-blur-md border transition cursor-pointer ${
                                                                inCompare
                                                                    ? 'bg-cyan-400 text-slate-950 border-cyan-300 shadow-md'
                                                                    : 'bg-slate-900/80 text-white border-white/20 hover:bg-slate-900'
                                                            }`}
                                                        >
                                                            {inCompare ? '✓ Nel paragone' : '⚖️ + Confronta'}
                                                        </button>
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
                                                    {city.flights.length} voli • {city.accommodations.length} alloggi
                                                </div>
                                                <span className="text-sm font-extrabold text-indigo-600 group-hover:translate-x-1 transition-transform">
                                                    Apri →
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

            {/* VISTA DETTAGLIO CITTÀ */}
            {selectedCity && (() => {
                const active = getActiveCitySelection(selectedCity);
                const inCompare = compareIds.includes(selectedCity.id);

                return (
                    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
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

                            <div className="flex flex-wrap items-center gap-2">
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
                            <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-between">
                                <div className="flex justify-end">
                                    <button
                                        type="button"
                                        onClick={(e) => toggleCompareCity(selectedCity.id, e)}
                                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold backdrop-blur-md border transition cursor-pointer ${
                                            inCompare
                                                ? 'bg-cyan-400 text-slate-950 border-cyan-300 shadow-lg'
                                                : 'bg-slate-900/75 text-white border-white/20 hover:bg-slate-900'
                                        }`}
                                    >
                                        {inCompare
                                            ? `✓ Nel paragone (${compareIds.length}/3)`
                                            : `⚖️ Aggiungi al paragone (${compareIds.length}/3)`}
                                    </button>
                                </div>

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
                                        {selectedCity.id === 'madrid' && (
                                            <a
                                                href="#madrid-itinerary-section"
                                                className="px-3 py-1 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold shadow transition"
                                            >
                                                🗓️ Vai agli Itinerari (36 combinazioni) ↓
                                            </a>
                                        )}
                                        <a
                                            href="#final-quote-section"
                                            className="px-3 py-1 rounded-full bg-emerald-500/30 hover:bg-emerald-500/40 text-emerald-100 border border-emerald-300/30 backdrop-blur-sm transition"
                                        >
                                            📋 Vai al Preventivo Finale ({active.totalPerPerson}€) ↓
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SEZIONE ATTRAZIONI PIÙ BELLE E PIÙ CONOSCIUTE */}
                        <section className="space-y-5">
                            <h3 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                                <Camera className="w-6 h-6 text-indigo-600" />
                                Cosa vedere
                            </h3>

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
                                                <h4 className="text-lg font-extrabold text-slate-900 leading-snug">
                                                    {att.name}
                                                </h4>
                                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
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
                        <section className="space-y-4">
                            <div>
                                <h3 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                                    <Plane className="w-6 h-6 text-blue-600" />
                                    1. Scegli il Volo da Napoli (NAP ⇄ {selectedCity.airportCode})
                                </h3>
                                <p className="text-sm text-slate-600">
                                    Prezzo A/R a persona con l’orario di ritorno selezionato.
                                </p>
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
                                                            ✓ Nel preventivo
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
                                                                            setCustomFlightByCity((prev) => ({
                                                                                ...prev,
                                                                                [selectedCity.id]: flight.id
                                                                            }));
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
                        <section className="space-y-4">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                                <div>
                                    <h3 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                                        <Home className="w-6 h-6 text-purple-600" />
                                        2. Scegli l’alloggio
                                    </h3>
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
                                                                ✓ Nel preventivo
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
                                                                                ({Math.round(total / meta.guests)}€ a
                                                                                testa)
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
                                        Quartieri Consigliati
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
                                Galleria Fotografica {selectedCity.name}
                            </h4>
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

                        {/* ITINERARIO COMPLETO PER MADRID (TUTTE LE 36 COMBINAZIONI VOLO + RITORNO + ALLOGGIO) */}
                        {selectedCity.id === 'madrid' && (
                            <MadridItinerarySection
                                city={selectedCity}
                                active={active}
                                baggageMode={baggageMode}
                                guests={meta.guests}
                                targetBudget={targetBudget}
                                maxBudget={maxBudget}
                                onSelectCombination={handleSelectMadridCombo}
                            />
                        )}

                        {/* ULTIMA SEZIONE DELLA META: PROSPETTO PREVENTIVO COMPLETO (STILE PREVENTIVO AGENZIA) */}
                        <section
                            id="final-quote-section"
                            className="bg-white rounded-3xl shadow-2xl border-2 border-indigo-600/30 overflow-hidden scroll-mt-24"
                        >
                            {/* Intestazione Preventivo */}
                            <div className="bg-linear-to-r from-slate-950 via-indigo-950 to-blue-950 text-white p-6 sm:p-8">
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                    <div>
                                        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-300 mb-1.5">
                                            <FileText className="w-4 h-4" />
                                            Prospetto Preventivo Completo • Riepilogo Finale
                                        </div>
                                        <h3 className="text-2xl sm:text-3xl font-black">
                                            Preventivo {selectedCity.flag} {selectedCity.name} — {meta.guests} Persone
                                        </h3>
                                        <p className="text-xs sm:text-sm text-blue-200 mt-1">
                                            {meta.period} ({meta.nights} notti) • da {meta.departureAirport}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <button
                                            type="button"
                                            onClick={() => copyQuoteToClipboard(selectedCity, active)}
                                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg transition cursor-pointer"
                                        >
                                            {copiedCityId === selectedCity.id ? (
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

                                        <button
                                            type="button"
                                            onClick={(e) => toggleCompareCity(selectedCity.id, e)}
                                            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                                                inCompare
                                                    ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                                                    : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                                            }`}
                                        >
                                            <Scale className="w-4 h-4" />
                                            <span>{inCompare ? 'Nel paragone' : 'Aggiungi al paragone'}</span>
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
                                                onChange={(e) =>
                                                    setCustomFlightByCity((prev) => ({
                                                        ...prev,
                                                        [selectedCity.id]: e.target.value
                                                    }))
                                                }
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
                                                onChange={(e) =>
                                                    setCustomStayByCity((prev) => ({
                                                        ...prev,
                                                        [selectedCity.id]: e.target.value
                                                    }))
                                                }
                                                className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
                                            >
                                                {selectedCity.accommodations.map((st) => (
                                                    <option key={st.id} value={st.id}>
                                                        {st.name} • {st.pricePerPerson}€ a testa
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
                                                        <strong>3 notti</strong> (Check-in Ven 26/03 – Check-out Lun 29/03) •{' '}
                                                        <span className="text-emerald-700 font-semibold">
                                                            {active.stay.distanceFromCenter}
                                                        </span>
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
                                        💡 Puoi cambiare bagaglio col toggle in alto oppure selezionare un altro volo o
                                        alloggio qui sopra per ricalcolare questo prospetto.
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
                        </section>
                    </main>
                );
            })()}

            {/* Barra Flottante Confronto Rapido quando si naviga */}
            {compareIds.length > 0 && selectedCity && (
                <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-slate-950/95 text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/15 backdrop-blur-md flex items-center gap-4">
                    <div className="text-xs sm:text-sm font-bold flex items-center gap-2">
                        <Scale className="w-4 h-4 text-cyan-300" />
                        <span>
                            Paragone: {comparedCities.map((c) => `${c.flag} ${c.name}`).join(' vs ')} (
                            {compareIds.length}/3)
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={jumpToComparison}
                        className="px-3.5 py-1.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-extrabold transition cursor-pointer"
                    >
                        Vai al confronto →
                    </button>
                </div>
            )}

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
