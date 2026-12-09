import {
    AlertTriangle,
    Backpack,
    Briefcase,
    Calendar,
    Camera,
    Check,
    CheckCircle2,
    Clock,
    Compass,
    Copy,
    Edit3,
    ExternalLink,
    FileText,
    Home,
    Luggage,
    MapPin,
    Moon,
    Plane,
    RotateCcw,
    Scale,
    ShieldCheck,
    Star,
    Sun,
    Ticket,
    Train,
    TrendingDown,
    X
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import travelData from '../data/travelData';
import { buildMadridItinerary } from '../data/madridItineraries';
import { CITY_CENTERS, SELECTION_CRITERIA, evaluateStay } from '../data/selection';
import MadridItinerarySection from './MadridItinerarySection';

const CUSTOM_PRICES_STORAGE_KEY = 'madrid_custom_stay_prices_v2';
const VALID_PERIOD_IDS = new Set(travelData.periods.map((p) => p.id));

const readPeriodFromHash = () => {
    const m = window.location.hash.match(/periodo=([\w-]+)/);
    return m && VALID_PERIOD_IDS.has(m[1]) ? m[1] : '26-29';
};

function SelectionCriteriaBox() {
    const c = SELECTION_CRITERIA;
    const center = CITY_CENTERS.madrid?.name || 'Puerta del Sol';
    const items = [
        `Voto Booking ≥ ${c.minReviewScore.toFixed(1)}/10`,
        `Almeno ${c.minReviewCount} recensioni verificate`,
        `Entro ${c.maxDistanceKm} km in linea d'aria da ${center}`,
        'Link diretti Booking.com pre-impostati su 6 adulti e date esatte • niente ostelli'
    ];
    return (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
            <div className="font-extrabold flex items-center gap-2 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Criteri di selezione alloggi (tutti rispettati)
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
                💡 Poiché i prezzi su Booking cambiano di continuo (e variano con il tuo account Genius), ogni scheda ha
                il tasto <strong>«Modifica prezzo»</strong> per salvare al volo la cifra esatta che vedi aprendo il link.
            </p>
        </div>
    );
}

export default function Homepage() {
    const { meta, madrid } = travelData;

    const [activePeriodId, setActivePeriodIdState] = useState(readPeriodFromHash);
    const [comparedPeriodIds, setComparedPeriodIds] = useState(() => travelData.periods.map((p) => p.id));
    const [compareBasis, setCompareBasis] = useState('selected'); // 'selected' | 'cheapest'

    const [baggageMode, setBaggageMode] = useState('backpack'); // 'backpack' | 'trolley'
    const [priceMode, setPriceMode] = useState('genius'); // 'genius' | 'public'
    const [cancelMode, setCancelMode] = useState(null); // null | 'free' | 'nr'

    const [flightByPeriod, setFlightByPeriod] = useState({});
    const [stayByPeriod, setStayByPeriod] = useState({});
    const [returnByFlight, setReturnByFlight] = useState({});

    // Prezzi personalizzati dall'utente dopo verifica live su Booking: { "19-22__mad-copla-liria": 610 }
    const [customStayTotals, setCustomStayTotals] = useState(() => {
        try {
            const raw = window.localStorage.getItem(CUSTOM_PRICES_STORAGE_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch {
            return {};
        }
    });
    const [editingStayKey, setEditingStayKey] = useState(null);
    const [editPriceInput, setEditPriceInput] = useState('');

    const [selectedImage, setSelectedImage] = useState(null);
    const [optionsOpen, setOptionsOpen] = useState(false);
    const [copiedQuote, setCopiedQuote] = useState(false);
    const [copiedCompare, setCopiedCompare] = useState(false);
    const [itineraryOpen, setItineraryOpen] = useState(false);

    useEffect(() => {
        try {
            window.localStorage.setItem(CUSTOM_PRICES_STORAGE_KEY, JSON.stringify(customStayTotals));
        } catch {
            // ignore storage quota errors
        }
    }, [customStayTotals]);

    useEffect(() => {
        const onPop = () => {
            setActivePeriodIdState(readPeriodFromHash());
            if (!window.history.state?.lightbox) {
                setSelectedImage(null);
            }
        };
        window.addEventListener('popstate', onPop);
        window.addEventListener('hashchange', onPop);
        return () => {
            window.removeEventListener('popstate', onPop);
            window.removeEventListener('hashchange', onPop);
        };
    }, []);

    const setActivePeriodId = (periodId) => {
        if (!VALID_PERIOD_IDS.has(periodId)) return;
        setActivePeriodIdState(periodId);
        const nextHash = `#periodo=${periodId}`;
        if (window.location.hash !== nextHash) {
            window.history.pushState(null, '', nextHash);
        }
    };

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

    // Calcola tutti i periodi con tariffe volo/ritorno e alloggi aggiornate
    const computedPeriods = useMemo(() => {
        return travelData.periods.map((p) => {
            const flights = p.flights.map((f) => {
                const options = f.returnOptions || [];
                const ret = options.find((r) => r.id === returnByFlight[f.id]) || options[0];
                if (!ret) return f;
                return {
                    ...f,
                    returnChoice: ret,
                    returnTime: ret.time,
                    returnLabel: `${ret.time} • ${ret.airline}`,
                    priceBackpack: ret.priceBackpack,
                    priceTrolley: ret.priceTrolley
                };
            });

            const accommodations = p.accommodations.map((s) => {
                const customKey = `${p.id}__${s.id}`;
                const customVal = customStayTotals[customKey];
                const rateObj = s.prices ? s.prices[priceMode] : { free: null, nr: s.priceTotal };
                const cheapest =
                    rateObj.free != null && (rateObj.nr == null || rateObj.free <= rateObj.nr) ? 'free' : 'nr';
                const other = cancelMode === 'free' ? 'nr' : 'free';
                const usedCancel = !cancelMode ? cheapest : rateObj[cancelMode] != null ? cancelMode : other;
                const defaultTotal = rateObj[usedCancel];
                const finalTotal = typeof customVal === 'number' && customVal > 0 ? customVal : defaultTotal;

                return {
                    ...s,
                    priceTotal: finalTotal,
                    defaultPriceTotal: defaultTotal,
                    hasCustomPrice: typeof customVal === 'number' && customVal > 0,
                    pricePerPerson: Math.round(finalTotal / meta.guests),
                    usedCancel,
                    cancelFallback: Boolean(cancelMode) && usedCancel !== cancelMode,
                    altPrices: rateObj,
                    publicSameRate: priceMode === 'genius' && s.prices ? s.prices.public[usedCancel] : null
                };
            });

            return {
                ...p,
                flights,
                accommodations
            };
        });
    }, [priceMode, cancelMode, returnByFlight, customStayTotals, meta.guests]);

    const targetBudget = meta.targetBudgetPerPerson || 400;
    const maxBudget = meta.budgetPerPerson || 500;

    // Sintesi selezionata e più economica per ciascun periodo
    const periodSummaries = useMemo(() => {
        const getFP = (f) => (baggageMode === 'trolley' ? f.priceTrolley : f.priceBackpack);

        return computedPeriods.map((p) => {
            // Più economica assoluta (cercando anche tra tutte le opzioni di ritorno di ogni volo!)
            let minFlight = p.flights[0];
            let minRet = minFlight.returnOptions?.[0] || minFlight.returnChoice;
            let minFlightPrice = Infinity;

            p.flights.forEach((f) => {
                (f.returnOptions || []).forEach((r) => {
                    const pr = baggageMode === 'trolley' ? r.priceTrolley : r.priceBackpack;
                    if (pr < minFlightPrice) {
                        minFlightPrice = pr;
                        minFlight = f;
                        minRet = r;
                    }
                });
            });

            const cheapestStay = [...p.accommodations].sort((a, b) => a.pricePerPerson - b.pricePerPerson)[0];
            const minTotalPP = minFlightPrice + cheapestStay.pricePerPerson;
            const minPlan = buildMadridItinerary(minFlight, minRet, cheapestStay, p.id, p.flights, p.accommodations);

            // Selezionata (o consigliata di default)
            const recFlight = p.flights.find((f) => f.recommended) || p.flights[0];
            const recStay = p.accommodations.find((s) => s.recommended) || cheapestStay;
            const selFlight = p.flights.find((f) => f.id === flightByPeriod[p.id]) || recFlight;
            const selStay = p.accommodations.find((s) => s.id === stayByPeriod[p.id]) || recStay;
            const selFlightPrice = getFP(selFlight);
            const selTotalPP = selFlightPrice + selStay.pricePerPerson;
            const selPlan = buildMadridItinerary(
                selFlight,
                selFlight.returnChoice,
                selStay,
                p.id,
                p.flights,
                p.accommodations
            );

            const transferPP = madrid.transferEstimatePerPerson || 10;

            return {
                period: p,
                selected: {
                    flight: selFlight,
                    returnChoice: selFlight.returnChoice,
                    stay: selStay,
                    flightPrice: selFlightPrice,
                    totalPerPerson: selTotalPP,
                    totalGroup: selTotalPP * meta.guests,
                    transferPP,
                    totalWithTransferPP: selTotalPP + transferPP,
                    netHours: selPlan?.netHours || 65,
                    comboCode: selPlan?.code || '1A'
                },
                cheapest: {
                    flight: minFlight,
                    returnChoice: minRet,
                    stay: cheapestStay,
                    flightPrice: minFlightPrice,
                    totalPerPerson: minTotalPP,
                    totalGroup: minTotalPP * meta.guests,
                    transferPP,
                    totalWithTransferPP: minTotalPP + transferPP,
                    netHours: minPlan?.netHours || 60,
                    comboCode: minPlan?.code || '1A'
                }
            };
        });
    }, [computedPeriods, baggageMode, flightByPeriod, stayByPeriod, madrid.transferEstimatePerPerson, meta.guests]);

    const baselineSummary =
        periodSummaries.find((s) => s.period.id === meta.baselinePeriodId) || periodSummaries[1];
    const activeSummary =
        periodSummaries.find((s) => s.period.id === activePeriodId) || baselineSummary;
    const activePeriod = activeSummary.period;
    const active = activeSummary.selected;

    const baselineCompareTotalPP =
        compareBasis === 'cheapest'
            ? baselineSummary.cheapest.totalPerPerson
            : baselineSummary.selected.totalPerPerson;

    const toggleComparedPeriod = (periodId) => {
        setComparedPeriodIds((prev) => {
            if (prev.includes(periodId)) {
                if (prev.length <= 2) return prev; // mantieni almeno 2 date a confronto
                return prev.filter((id) => id !== periodId);
            }
            return travelData.periods.map((p) => p.id).filter((id) => prev.includes(id) || id === periodId);
        });
    };

    const handleSelectComboForActivePeriod = (flightId, returnId, stayId) => {
        if (flightId) {
            setFlightByPeriod((prev) => ({ ...prev, [activePeriod.id]: flightId }));
        }
        if (flightId && returnId) {
            setReturnByFlight((prev) => ({ ...prev, [flightId]: returnId }));
        }
        if (stayId) {
            setStayByPeriod((prev) => ({ ...prev, [activePeriod.id]: stayId }));
        }
    };

    const startEditStayPrice = (periodId, stay, e) => {
        if (e) e.stopPropagation();
        const key = `${periodId}__${stay.id}`;
        setEditingStayKey(key);
        setEditPriceInput(String(stay.priceTotal));
    };

    const saveEditStayPrice = (periodId, stayId, e) => {
        if (e) e.stopPropagation();
        const key = `${periodId}__${stayId}`;
        const parsed = Math.round(Number(editPriceInput));
        if (!Number.isNaN(parsed) && parsed >= 100 && parsed <= 10000) {
            setCustomStayTotals((prev) => ({ ...prev, [key]: parsed }));
        }
        setEditingStayKey(null);
    };

    const resetStayPrice = (periodId, stayId, e) => {
        if (e) e.stopPropagation();
        const key = `${periodId}__${stayId}`;
        setCustomStayTotals((prev) => {
            const copy = { ...prev };
            delete copy[key];
            return copy;
        });
        setEditingStayKey(null);
    };

    const copyComparisonToClipboard = () => {
        const bagLabel = baggageMode === 'trolley' ? 'Zainetto + Trolley 10kg' : 'Solo Zainetto';
        const lines = [
            `⚖️ CONFRONTO DATE MADRID — MARZO 2027 (${meta.guests} persone da Napoli • ${bagLabel})`,
            ``
        ];

        periodSummaries
            .filter((s) => comparedPeriodIds.includes(s.period.id))
            .forEach((s) => {
                const d = compareBasis === 'cheapest' ? s.cheapest : s.selected;
                const diffPP = d.totalPerPerson - baselineCompareTotalPP;
                const diffStr =
                    s.period.id === '26-29'
                        ? '(Riferimento Pasqua)'
                        : diffPP < 0
                          ? `✅ RISPARMIO ${Math.abs(diffPP)}€/testa (-${Math.abs(diffPP) * meta.guests}€ gruppo!)`
                          : `⚠️ +${diffPP}€/testa (+${diffPP * meta.guests}€ gruppo)`;
                lines.push(`📅 ${s.period.label.toUpperCase()} — ${d.totalPerPerson}€/persona (${d.totalGroup}€ tot.) ${diffStr}`);
                lines.push(
                    `• Volo: ${d.flight.airline} (${d.flight.departureTime}) + ritorno ${d.returnChoice?.airline} (${d.returnChoice?.time}) → ${d.flightPrice}€`
                );
                lines.push(
                    `• Alloggio: ${d.stay.name} (${d.stay.centerBadge}) → ${d.stay.pricePerPerson}€/testa (${d.stay.priceTotal}€ tot.)`
                );
                lines.push(`• Ferie in Italia: ${s.period.workdaysOffItaly} • ~${d.netHours}h effettive a Madrid`);
                lines.push('');
            });

        navigator.clipboard.writeText(lines.join('\n'));
        setCopiedCompare(true);
        setTimeout(() => setCopiedCompare(false), 2500);
    };

    const copyQuoteToClipboard = () => {
        const bagLabel = baggageMode === 'trolley' ? 'Zainetto + Trolley 10kg' : 'Solo Zainetto';
        const diffPP = active.totalPerPerson - baselineSummary.selected.totalPerPerson;
        const diffLine =
            activePeriod.id !== '26-29'
                ? diffPP < 0
                    ? `🟢 Risparmio rispetto a Pasqua 26–29 Mar: -${Math.abs(diffPP)}€/persona (-${Math.abs(diffPP) * meta.guests}€ per ${meta.guests}!)`
                    : `🟠 Differenza rispetto a Pasqua 26–29 Mar: +${diffPP}€/persona`
                : null;

        const text = [
            `📋 PREVENTIVO ${madrid.flag} MADRID — ${activePeriod.label.toUpperCase()}`,
            `👥 Gruppo: ${meta.guests} persone • Partenza da ${meta.departureAirport}`,
            `🗓️ Ferie richieste: ${activePeriod.workdaysOffItaly}`,
            ...(diffLine ? [diffLine] : []),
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

    const renderSavingsBadge = (periodId, totalPP, refTotalPP) => {
        if (periodId === '26-29') {
            return (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold bg-indigo-100 text-indigo-800">
                    📌 Riferimento Pasqua
                </span>
            );
        }
        const diff = totalPP - refTotalPP;
        if (diff < 0) {
            const savedPP = Math.abs(diff);
            return (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
                    <TrendingDown className="w-3.5 h-3.5 text-emerald-700" />
                    Risparmi {savedPP}€/testa (-{savedPP * meta.guests}€ in 6!)
                </span>
            );
        }
        if (diff === 0) {
            return (
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700">
                    Stesso prezzo del 26–29 Mar
                </span>
            );
        }
        return (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-300">
                +{diff}€/testa (+{diff * meta.guests}€ in 6) vs 26–29
            </span>
        );
    };

    const renderBaggageToggle = () => (
        <div className="inline-flex items-center p-1.5 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-white/15 shadow-xl">
            <button
                type="button"
                onClick={() => setBaggageMode('backpack')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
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
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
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
                    className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        value === mode ? `${activeClass} shadow-md` : 'text-slate-200 hover:text-white'
                    }`}
                >
                    {label}
                </button>
            ))}
        </div>
    );

    const comparedSummaries = periodSummaries.filter((s) => comparedPeriodIds.includes(s.period.id));

    return (
        <div
            id="top"
            className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50/40 to-indigo-50/70 text-slate-900 pb-20"
        >
            {/* HEADER STICKY CON SWITCH RAPIDO DELLE DATE E ACCESSO AL CONFRONTO / PREVENTIVO */}
            <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md text-white shadow-lg border-b border-white/10">
                <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
                    <a href="#top" className="flex items-center gap-2 min-w-0">
                        <Plane className="w-5 h-5 text-cyan-300 shrink-0" />
                        <span className="font-extrabold text-sm sm:text-base truncate">
                            {madrid.flag} Madrid • {activePeriod.shortLabel}
                        </span>
                    </a>

                    {/* Switcher compatto date su desktop */}
                    <div className="hidden xl:inline-flex items-center p-1 rounded-xl bg-white/10 border border-white/10 gap-1">
                        {periodSummaries.map((s) => {
                            const isCur = s.period.id === activePeriod.id;
                            return (
                                <button
                                    key={s.period.id}
                                    type="button"
                                    onClick={() => setActivePeriodId(s.period.id)}
                                    className={`px-3 py-1 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                                        isCur
                                            ? 'bg-cyan-400 text-slate-950 shadow'
                                            : 'text-slate-200 hover:text-white hover:bg-white/10'
                                    }`}
                                >
                                    {s.period.id} Mar ({s.selected.totalPerPerson}€)
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <a
                            href="#confronto-date"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-300/30 text-xs font-extrabold text-cyan-200 transition"
                        >
                            <Scale className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Confronta {travelData.periods.length} Date</span>
                            <span className="sm:hidden">Date</span>
                        </a>
                        <a
                            href="#final-quote-section"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-xs font-extrabold text-emerald-200 transition"
                        >
                            <span>📋 {active.totalPerPerson}€</span>
                        </a>
                        <a
                            href="#madrid-itinerary-dropdown"
                            onClick={() => setItineraryOpen(true)}
                            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/30 text-xs font-extrabold text-amber-200 transition"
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
                            {renderSegmented(
                                [
                                    ['genius', 'Prezzi Genius 2'],
                                    ['public', 'Prezzi pubblici']
                                ],
                                priceMode,
                                setPriceMode,
                                meta.geniusNote,
                                'bg-linear-to-r from-blue-500 to-indigo-500 text-white'
                            )}
                            {renderSegmented(
                                [
                                    ['free', 'Cancellazione gratuita'],
                                    ['nr', 'Non rimborsabile']
                                ],
                                cancelMode,
                                (mode) => setCancelMode((prev) => (prev === mode ? null : mode)),
                                meta.cancellationNote,
                                'bg-linear-to-r from-emerald-400 to-teal-500 text-slate-950'
                            )}
                        </div>
                    </div>
                )}
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
                {/* HERO MADRID + CARDS DI SELEZIONE DEI 3 PERIODI */}
                <section className="space-y-5">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                        <img
                            src={madrid.heroImage}
                            alt={madrid.name}
                            className="w-full h-76 sm:h-88 object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-slate-950/95 via-slate-950/70 to-slate-950/25" />
                        <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end">
                            <div className="max-w-3xl space-y-3">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-white text-slate-950 shadow">
                                        {madrid.flag} Meta Scelta: Madrid • {meta.guests} Persone da Napoli
                                    </span>
                                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-cyan-400/20 text-cyan-200 border border-cyan-300/30 backdrop-blur-sm">
                                        {travelData.periods.length} Opzioni di Date a Confronto (Marzo 2027)
                                    </span>
                                </div>
                                <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                                    Madrid: Confronto Date & Risparmio
                                </h1>
                                <p className="text-xs sm:text-base text-slate-200 leading-relaxed">
                                    {madrid.description}
                                </p>
                                <div className="flex flex-wrap gap-2.5 pt-1 text-xs font-semibold">
                                    <a
                                        href="#confronto-date"
                                        className="px-4 py-2 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold shadow-lg transition"
                                    >
                                        ⚖️ Confronta i {travelData.periods.length} Periodi & Risparmi ↓
                                    </a>
                                    <a
                                        href="#final-quote-section"
                                        className="px-4 py-2 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold shadow-lg transition"
                                    >
                                        📋 Preventivo {activePeriod.shortLabel} ({active.totalPerPerson}€) ↓
                                    </a>
                                    <a
                                        href="#cosa-vedere"
                                        className="px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm transition"
                                    >
                                        📸 13 Attrazioni da vedere
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SELETTORE PRINCIPALE A CARD DEI PERIODI (3 o 4) */}
                    <div
                        className={`grid grid-cols-1 gap-4 ${
                            travelData.periods.length >= 4 ? 'md:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-3'
                        }`}
                    >
                        {periodSummaries.map((s) => {
                            const isSelected = s.period.id === activePeriod.id;
                            const d = s.selected;
                            const basePP = baselineSummary.selected.totalPerPerson;

                            return (
                                <div
                                    key={s.period.id}
                                    onClick={() => setActivePeriodId(s.period.id)}
                                    className={`rounded-2xl p-5 transition-all cursor-pointer border-2 flex flex-col justify-between ${
                                        isSelected
                                            ? 'bg-white border-indigo-600 shadow-xl ring-4 ring-indigo-500/15'
                                            : 'bg-white/90 border-slate-200 hover:border-indigo-300 shadow-md'
                                    }`}
                                >
                                    <div className="space-y-2.5">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-slate-100 text-slate-800">
                                                {s.period.tag}
                                            </span>
                                            {isSelected ? (
                                                <span className="px-2.5 py-0.5 rounded-md text-xs font-black bg-indigo-600 text-white">
                                                    ✓ Attivo
                                                </span>
                                            ) : (
                                                <span className="text-xs font-bold text-indigo-600">Seleziona →</span>
                                            )}
                                        </div>

                                        <div className="flex items-baseline justify-between gap-2">
                                            <div>
                                                <h2 className="text-lg font-black text-slate-900">
                                                    {s.period.label}
                                                </h2>
                                                <p className="text-xs text-slate-500 font-semibold">
                                                    {s.period.workdaysOffItaly}
                                                </p>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <div className="text-2xl sm:text-3xl font-black text-indigo-700">
                                                    {d.totalPerPerson}€
                                                </div>
                                                <div className="text-[11px] text-slate-500">
                                                    a testa (da {s.cheapest.totalPerPerson}€)
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-3 mt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                                        {renderSavingsBadge(s.period.id, d.totalPerPerson, basePP)}
                                        <span className="text-[11px] font-bold text-slate-500">
                                            ~{d.netHours}h a Madrid
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <details className="rounded-2xl bg-white border border-amber-200/90 px-4 py-3 text-xs sm:text-sm text-slate-700 shadow-sm">
                        <summary className="cursor-pointer font-extrabold text-amber-900">
                            ℹ️ Metodologia prezzi, fonti live e verifica su Booking ({meta.lastUpdated})
                        </summary>
                        <ul className="mt-2 space-y-1 list-disc pl-5 text-slate-600">
                            <li>{meta.priceSources}</li>
                            <li>{meta.flightNote}</li>
                            <li>{meta.selectionNote}</li>
                            <li>{meta.geniusNote}</li>
                        </ul>
                    </details>
                </section>

                {/* =====================================================================
                    SEZIONE CONFRONTO AUTOMATICO TRA I 3 RANGE DI DATE & RISPARMI
                   ===================================================================== */}
                <section
                    id="confronto-date"
                    className="bg-white rounded-3xl shadow-xl border-2 border-indigo-200/80 overflow-hidden scroll-mt-20"
                >
                    <div className="p-6 sm:p-8 bg-linear-to-r from-slate-950 via-indigo-950 to-blue-950 text-white space-y-4">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div>
                                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-300 mb-1">
                                    <Scale className="w-4 h-4" />
                                    Confronto Date & Calcolo Risparmio Automatico
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-black">
                                    Paragona i {travelData.periods.length} Weekend di Marzo 2027
                                </h2>
                                <p className="text-xs sm:text-sm text-blue-200 mt-1">
                                    Attiva o disattiva i periodi qui sotto (minimo 2) per confrontare prezzi, risparmio netto
                                    sul gruppo di {meta.guests}, ferie richieste e operativi dei voli diretti.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <div className="inline-flex p-1 rounded-xl bg-white/10 border border-white/15 text-xs font-bold">
                                    <button
                                        type="button"
                                        onClick={() => setCompareBasis('selected')}
                                        className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
                                            compareBasis === 'selected'
                                                ? 'bg-cyan-400 text-slate-950 font-extrabold'
                                                : 'text-slate-200 hover:text-white'
                                        }`}
                                    >
                                        Combo Consigliata/Scelta
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setCompareBasis('cheapest')}
                                        className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${
                                            compareBasis === 'cheapest'
                                                ? 'bg-cyan-400 text-slate-950 font-extrabold'
                                                : 'text-slate-200 hover:text-white'
                                        }`}
                                    >
                                        Prezzo Minimo Assoluto
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={copyComparisonToClipboard}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow transition cursor-pointer"
                                >
                                    {copiedCompare ? (
                                        <>
                                            <Check className="w-4 h-4 stroke-[3]" />
                                            <span>Confronto copiato!</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-4 h-4" />
                                            <span>Copia Confronto WhatsApp</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Pillole filtro date da confrontare (min 2) */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="text-xs font-bold text-blue-200 mr-1">Date nel confronto (min 2):</span>
                            {travelData.periods.map((p) => {
                                const checked = comparedPeriodIds.includes(p.id);
                                return (
                                    <button
                                        key={p.id}
                                        type="button"
                                        onClick={() => toggleComparedPeriod(p.id)}
                                        className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                                            checked
                                                ? 'bg-white text-slate-950 border-white shadow'
                                                : 'bg-white/10 text-slate-300 border-white/20 hover:bg-white/20'
                                        }`}
                                    >
                                        {checked ? '✓ ' : '+ '}
                                        {p.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Tabella Confronto Side-by-Side */}
                    <div className="p-5 sm:p-8 space-y-6">
                        <div className="overflow-x-auto rounded-2xl border border-slate-200">
                            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[680px]">
                                <thead>
                                    <tr className="bg-slate-100 border-b border-slate-200">
                                        <th className="py-4 px-4 w-44 text-xs uppercase tracking-wider text-slate-500 font-extrabold">
                                            Parametro
                                        </th>
                                        {comparedSummaries.map((s) => {
                                            const isAct = s.period.id === activePeriod.id;
                                            return (
                                                <th
                                                    key={s.period.id}
                                                    className={`py-4 px-4 align-top ${
                                                        isAct ? 'bg-indigo-50/80' : ''
                                                    }`}
                                                >
                                                    <div className="text-[11px] font-extrabold text-indigo-700 uppercase">
                                                        {s.period.tag}
                                                    </div>
                                                    <div className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                                                        {s.period.label}
                                                    </div>
                                                </th>
                                            );
                                        })}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {/* Totale & Risparmio */}
                                    <tr className="bg-slate-50/60">
                                        <td className="py-4 px-4 font-extrabold text-slate-800">
                                            💰 Totale Volo + Casa
                                            <div className="text-[11px] font-normal text-slate-500">
                                                ({baggageMode === 'trolley' ? 'con Trolley' : 'Solo Zainetto'})
                                            </div>
                                        </td>
                                        {comparedSummaries.map((s) => {
                                            const d = compareBasis === 'cheapest' ? s.cheapest : s.selected;
                                            return (
                                                <td key={s.period.id} className="py-4 px-4 align-top space-y-1.5">
                                                    <div className="flex items-baseline gap-2">
                                                        <span className="text-2xl font-black text-indigo-700">
                                                            {d.totalPerPerson}€
                                                        </span>
                                                        <span className="text-xs text-slate-500 font-semibold">
                                                            / persona ({d.totalGroup.toLocaleString('it-IT')}€ in{' '}
                                                            {meta.guests})
                                                        </span>
                                                    </div>
                                                    <div>
                                                        {renderSavingsBadge(
                                                            s.period.id,
                                                            d.totalPerPerson,
                                                            baselineCompareTotalPP
                                                        )}
                                                    </div>
                                                </td>
                                            );
                                        })}
                                    </tr>

                                    {/* Volo A/R */}
                                    <tr>
                                        <td className="py-4 px-4 font-extrabold text-slate-800">
                                            ✈️ Volo Diretto A/R
                                        </td>
                                        {comparedSummaries.map((s) => {
                                            const d = compareBasis === 'cheapest' ? s.cheapest : s.selected;
                                            return (
                                                <td key={s.period.id} className="py-4 px-4 align-top space-y-1">
                                                    <div className="font-extrabold text-slate-900">
                                                        {d.flight.airline} —{' '}
                                                        <span className="text-blue-700">{d.flightPrice}€</span>
                                                    </div>
                                                    <div className="text-xs text-slate-600">
                                                        Andata {s.period.checkinLabel}:{' '}
                                                        <strong>{d.flight.departureTime}</strong>
                                                    </div>
                                                    <div className="text-xs text-slate-600">
                                                        Ritorno {s.period.checkoutLabel}:{' '}
                                                        <strong>
                                                            {d.returnChoice?.time} ({d.returnChoice?.airline})
                                                        </strong>
                                                    </div>
                                                </td>
                                            );
                                        })}
                                    </tr>

                                    {/* Compagnie dirette operative */}
                                    <tr>
                                        <td className="py-3.5 px-4 font-extrabold text-slate-800">
                                            🛫 Compagnie Dirette
                                        </td>
                                        {comparedSummaries.map((s) => (
                                            <td key={s.period.id} className="py-3.5 px-4 align-top text-xs">
                                                <span
                                                    className={`font-bold ${
                                                        s.period.directAirlinesCount === 3
                                                            ? 'text-emerald-800'
                                                            : 'text-amber-800'
                                                    }`}
                                                >
                                                    {s.period.directAirlinesNote}
                                                </span>
                                            </td>
                                        ))}
                                    </tr>

                                    {/* Alloggio */}
                                    <tr>
                                        <td className="py-4 px-4 font-extrabold text-slate-800">
                                            🏠 Alloggio (3 notti)
                                        </td>
                                        {comparedSummaries.map((s) => {
                                            const d = compareBasis === 'cheapest' ? s.cheapest : s.selected;
                                            return (
                                                <td key={s.period.id} className="py-4 px-4 align-top space-y-1">
                                                    <div className="font-extrabold text-slate-900">
                                                        {d.stay.name} —{' '}
                                                        <span className="text-purple-700">
                                                            {d.stay.pricePerPerson}€/testa
                                                        </span>{' '}
                                                        <span className="text-xs font-normal text-slate-500">
                                                            ({d.stay.priceTotal}€ tot.)
                                                        </span>
                                                    </div>
                                                    <div className="text-xs text-emerald-700 font-bold">
                                                        📍 {d.stay.centerBadge}
                                                    </div>
                                                    <div className="text-[11px] text-slate-500">
                                                        {d.stay.hasCustomPrice
                                                            ? '✏️ Prezzo aggiornato manualmente'
                                                            : d.stay.isEstimate
                                                              ? `📊 ${d.stay.verifiedOn} (apri link Booking per verifica live)`
                                                              : `✓ Verificato Booking (${d.stay.verifiedOn})`}
                                                    </div>
                                                </td>
                                            );
                                        })}
                                    </tr>

                                    {/* Ferie & Ore effettive */}
                                    <tr>
                                        <td className="py-3.5 px-4 font-extrabold text-slate-800">
                                            <span className="inline-flex items-center gap-1.5">
                                                <Briefcase className="w-4 h-4 text-indigo-600" />
                                                Ferie & Ore a Madrid
                                            </span>
                                        </td>
                                        {comparedSummaries.map((s) => {
                                            const d = compareBasis === 'cheapest' ? s.cheapest : s.selected;
                                            return (
                                                <td key={s.period.id} className="py-3.5 px-4 align-top space-y-1">
                                                    <div className="font-bold text-slate-900">
                                                        {s.period.workdaysOffItaly}
                                                    </div>
                                                    <div className="text-xs text-indigo-700 font-extrabold">
                                                        ⏱️ ~{d.netHours} ore effettive a Madrid
                                                    </div>
                                                </td>
                                            );
                                        })}
                                    </tr>

                                    {/* Pro e Contro */}
                                    <tr>
                                        <td className="py-4 px-4 font-extrabold text-slate-800">
                                            ⚖️ Pro & Contro
                                        </td>
                                        {comparedSummaries.map((s) => (
                                            <td key={s.period.id} className="py-4 px-4 align-top space-y-2 text-xs">
                                                <ul className="space-y-1 text-emerald-900">
                                                    {s.period.pros.map((pr, i) => (
                                                        <li key={i} className="flex items-start gap-1">
                                                            <span className="font-black text-emerald-600">+</span>
                                                            <span>{pr}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                                <ul className="space-y-1 text-amber-900 pt-1 border-t border-slate-100">
                                                    {s.period.cons.map((cn, i) => (
                                                        <li key={i} className="flex items-start gap-1">
                                                            <span className="font-black text-amber-600">−</span>
                                                            <span>{cn}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </td>
                                        ))}
                                    </tr>

                                    {/* Azione rapida */}
                                    <tr className="bg-slate-50">
                                        <td className="py-3.5 px-4 font-extrabold text-slate-700">Esplora Periodo</td>
                                        {comparedSummaries.map((s) => {
                                            const isAct = s.period.id === activePeriod.id;
                                            return (
                                                <td key={s.period.id} className="py-3.5 px-4">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setActivePeriodId(s.period.id);
                                                            document
                                                                .getElementById('voli')
                                                                ?.scrollIntoView({ behavior: 'smooth' });
                                                        }}
                                                        className={`w-full px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                                            isAct
                                                                ? 'bg-indigo-600 text-white shadow'
                                                                : 'bg-slate-900 hover:bg-indigo-700 text-white'
                                                        }`}
                                                    >
                                                        {isAct
                                                            ? '✓ Periodo attivo qui sotto (vedi Voli & Alloggi ↓)'
                                                            : `Carica ${s.period.shortLabel} nei dettagli ↓`}
                                                    </button>
                                                </td>
                                            );
                                        })}
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* =====================================================================
                    SEZIONE 1: OPZIONI VOLO DEL PERIODO SELEZIONATO
                   ===================================================================== */}
                <section id="voli" className="space-y-4 scroll-mt-20">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <div>
                            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-700 mb-1">
                                <Calendar className="w-3.5 h-3.5" />
                                Periodo attivo: {activePeriod.label}
                            </div>
                            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                                <Plane className="w-6 h-6 text-blue-600" />
                                1. Scegli il Volo da Napoli ({activePeriod.checkinLabel} ⇄ {activePeriod.checkoutLabel})
                            </h2>
                            <p className="text-sm text-slate-600">{activePeriod.directAirlinesNote}</p>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                            {travelData.periods.map((p) => (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setActivePeriodId(p.id)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                                        p.id === activePeriod.id
                                            ? 'bg-blue-600 text-white border-blue-600 shadow'
                                            : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                                    }`}
                                >
                                    {p.shortLabel}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {activePeriod.flights.map((flight) => {
                            const isSelected = active.flight.id === flight.id;
                            const price = baggageMode === 'trolley' ? flight.priceTrolley : flight.priceBackpack;

                            return (
                                <div
                                    key={flight.id}
                                    onClick={() =>
                                        setFlightByPeriod((prev) => ({ ...prev, [activePeriod.id]: flight.id }))
                                    }
                                    className={`rounded-2xl p-6 transition-all cursor-pointer border-2 flex flex-col justify-between ${
                                        isSelected
                                            ? 'bg-blue-50/60 border-blue-600 shadow-xl'
                                            : 'bg-white border-slate-200 hover:border-blue-300 shadow-md'
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                                    price > 450
                                                        ? 'bg-red-100 text-red-800'
                                                        : 'bg-blue-100 text-blue-800'
                                                }`}
                                            >
                                                {flight.tag}
                                            </span>
                                            {isSelected && (
                                                <span className="text-xs font-extrabold text-blue-700 shrink-0">
                                                    ✓ Scelto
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
                                                <div className="text-3xl font-black text-blue-700">{price}€</div>
                                                <div className="text-[11px] text-slate-500">A/R a persona</div>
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
                                                        const rPrice =
                                                            baggageMode === 'trolley'
                                                                ? r.priceTrolley
                                                                : r.priceBackpack;
                                                        return (
                                                            <button
                                                                key={r.id}
                                                                type="button"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setReturnByFlight((prev) => ({
                                                                        ...prev,
                                                                        [flight.id]: r.id
                                                                    }));
                                                                    setFlightByPeriod((prev) => ({
                                                                        ...prev,
                                                                        [activePeriod.id]: flight.id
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
                                                                        {r.airline}
                                                                        {r.separateTickets && ' • 2 biglietti'}
                                                                    </span>
                                                                </span>
                                                                <span className="font-extrabold text-slate-800 shrink-0">
                                                                    {rPrice}€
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
                                        <span>Verifica volo ({activePeriod.shortLabel})</span>
                                        <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* =====================================================================
                    SEZIONE 2: ALLOGGI PER 6 PERSONE DEL PERIODO SELEZIONATO
                   ===================================================================== */}
                <section id="alloggi" className="space-y-4 scroll-mt-20">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
                        <div>
                            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-purple-700 mb-1">
                                <Calendar className="w-3.5 h-3.5" />
                                Check-in {activePeriod.checkinLabel} → Check-out {activePeriod.checkoutLabel} (3 notti)
                            </div>
                            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                                <Home className="w-6 h-6 text-purple-600" />
                                2. Scegli l’alloggio a Madrid ({activePeriod.shortLabel})
                            </h2>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                            <a
                                href={activePeriod.bookingSearchUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold shadow-md transition"
                            >
                                <span>Cerca su Booking ({activePeriod.id} Mar • 6 ospiti)</span>
                                <ExternalLink className="w-4 h-4" />
                            </a>
                            <a
                                href={activePeriod.airbnbSearchUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-md transition"
                            >
                                <span>Cerca su Airbnb ({activePeriod.id} Mar)</span>
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <SelectionCriteriaBox />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {activePeriod.accommodations.map((stay) => {
                            const isSelected = active.stay.id === stay.id;
                            const evaluation = evaluateStay(stay, 'madrid');
                            const editKey = `${activePeriod.id}__${stay.id}`;
                            const isEditing = editingStayKey === editKey;

                            return (
                                <div
                                    key={stay.id}
                                    onClick={() =>
                                        setStayByPeriod((prev) => ({ ...prev, [activePeriod.id]: stay.id }))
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
                                                <span
                                                    className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow ${
                                                        stay.hasCustomPrice
                                                            ? 'bg-amber-400 text-slate-950'
                                                            : stay.isEstimate
                                                              ? 'bg-cyan-500 text-slate-950'
                                                              : 'bg-indigo-600 text-white'
                                                    }`}
                                                >
                                                    {stay.hasCustomPrice
                                                        ? '✏️ Prezzo aggiornato'
                                                        : stay.isEstimate
                                                          ? 'Stima data'
                                                          : stay.platform}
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
                                                            ✓ Scelto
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

                                            <p className="text-xs text-slate-600 font-medium">{stay.roomsConfig}</p>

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
                                                            evaluation.passes ? 'text-emerald-800' : 'text-red-700'
                                                        }
                                                    >
                                                        {evaluation.passes
                                                            ? '✓ Supera i criteri qualità/posizione'
                                                            : '✗ Verifica criteri'}
                                                    </span>
                                                    {evaluation.adjustedScore != null && (
                                                        <span className="text-slate-700">
                                                            Affidabilità{' '}
                                                            {evaluation.adjustedScore.toFixed(1).replace('.', ',')}
                                                        </span>
                                                    )}
                                                </div>
                                                <ul className="space-y-0.5">
                                                    {evaluation.checks.map((ch) => (
                                                        <li
                                                            key={ch.id}
                                                            className="flex items-center justify-between gap-2"
                                                        >
                                                            <span className="text-slate-600">
                                                                ✓ {ch.label}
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
                                        <div className="flex items-baseline justify-between gap-2">
                                            <div>
                                                <div className="text-xs text-slate-500">
                                                    Totale 3 notti ({meta.guests} ospiti)
                                                </div>
                                                <div className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                                                    <span>{stay.priceTotal}€ totali</span>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => startEditStayPrice(activePeriod.id, stay, e)}
                                                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 hover:bg-indigo-100 text-[11px] font-bold text-indigo-700 cursor-pointer"
                                                        title="Aggiorna col prezzo reale che vedi ora su Booking.com"
                                                    >
                                                        <Edit3 className="w-3 h-3" />
                                                        <span>Modifica prezzo</span>
                                                    </button>
                                                </div>
                                                {stay.hasCustomPrice && (
                                                    <button
                                                        type="button"
                                                        onClick={(e) => resetStayPrice(activePeriod.id, stay.id, e)}
                                                        className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 hover:underline cursor-pointer"
                                                    >
                                                        <RotateCcw className="w-3 h-3" />
                                                        <span>
                                                            Ripristina default ({stay.defaultPriceTotal}€)
                                                        </span>
                                                    </button>
                                                )}
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-black text-purple-700">
                                                    {stay.pricePerPerson}€
                                                </div>
                                                <div className="text-[11px] text-slate-500">a persona (3 notti)</div>
                                            </div>
                                        </div>

                                        {isEditing && (
                                            <div
                                                onClick={(e) => e.stopPropagation()}
                                                className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center gap-2"
                                            >
                                                <input
                                                    type="number"
                                                    min="100"
                                                    max="10000"
                                                    value={editPriceInput}
                                                    onChange={(e) => setEditPriceInput(e.target.value)}
                                                    placeholder="Totale 6 pers. €"
                                                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-900"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={(e) => saveEditStayPrice(activePeriod.id, stay.id, e)}
                                                    className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-extrabold cursor-pointer shrink-0"
                                                >
                                                    Salva €
                                                </button>
                                            </div>
                                        )}

                                        {stay.altPrices && !stay.hasCustomPrice && (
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
                                                            <div className="text-slate-500 font-semibold">{label}</div>
                                                            {total != null ? (
                                                                <div className="font-extrabold text-slate-800">
                                                                    {total}€{' '}
                                                                    <span className="font-medium text-slate-500">
                                                                        ({Math.round(total / meta.guests)}€/p)
                                                                    </span>
                                                                </div>
                                                            ) : (
                                                                <div className="font-bold text-slate-400">
                                                                    Non disp.
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {stay.priceNote && (
                                            <p className="text-[11px] text-slate-500 leading-snug">{stay.priceNote}</p>
                                        )}

                                        <a
                                            href={stay.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold transition"
                                        >
                                            <span>
                                                Verifica su {stay.platform} ({activePeriod.id} Mar)
                                            </span>
                                            <ExternalLink className="w-3.5 h-3.5" />
                                        </a>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* =====================================================================
                    SEZIONE ATTRAZIONI DA VISITARE A MADRID (13 TAPPE COMPLETE)
                   ===================================================================== */}
                <section id="cosa-vedere" className="space-y-5 scroll-mt-20">
                    <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                        <Camera className="w-6 h-6 text-indigo-600" />
                        Cosa vedere assolutamente a Madrid
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {madrid.attractions.map((att, idx) => (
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
                                                e.currentTarget.src = madrid.heroImage;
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

                {/* INFO PRATICHE GRUPPO & GALLERIA */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                        <div className="flex items-center gap-2.5 mb-3">
                            <Train className="w-6 h-6 text-indigo-600" />
                            <h3 className="text-lg font-extrabold text-slate-900">
                                Aeroporto → Centro (×{meta.guests})
                            </h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{madrid.airportTransfer}</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                        <div className="flex items-center gap-2.5 mb-3">
                            <Moon className="w-6 h-6 text-pink-600" />
                            <h3 className="text-lg font-extrabold text-slate-900">
                                Vita Notturna: {madrid.nightlife.rating}
                            </h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{madrid.nightlife.description}</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
                        <div className="flex items-center gap-2.5 mb-3">
                            <Compass className="w-6 h-6 text-emerald-600" />
                            <h3 className="text-lg font-extrabold text-slate-900">Quartieri Consigliati</h3>
                        </div>
                        <ul className="space-y-1.5 text-sm text-slate-600">
                            {madrid.highlights.map((h, idx) => (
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
                        Galleria Fotografica {madrid.name}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {madrid.images.map((img, i) => (
                            <div
                                key={i}
                                onClick={() => openImage(img)}
                                className="relative h-48 rounded-xl overflow-hidden cursor-pointer group"
                            >
                                <img
                                    src={img}
                                    alt={`${madrid.name} ${i + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        ))}
                    </div>
                </section>

                {/* =====================================================================
                    ULTIMA SEZIONE UNIFICATA: PREVENTIVO COMPLETO + DROPDOWN ITINERARIO
                   ===================================================================== */}
                <section
                    id="final-quote-section"
                    className="bg-white rounded-3xl shadow-2xl border-2 border-indigo-600/30 overflow-hidden scroll-mt-20"
                >
                    <div className="bg-linear-to-r from-slate-950 via-indigo-950 to-blue-950 text-white p-6 sm:p-8">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                            <div>
                                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-300 mb-1.5">
                                    <FileText className="w-4 h-4" />
                                    Preventivo & Itinerario su Misura • {activePeriod.tag}
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-black">
                                    Preventivo {madrid.flag} Madrid ({activePeriod.shortLabel}) — {meta.guests}{' '}
                                    Persone
                                </h2>
                                <p className="text-xs sm:text-sm text-blue-200 mt-1">
                                    {activePeriod.label} ({meta.nights} notti • {activePeriod.workdaysOffItaly}) • da{' '}
                                    {meta.departureAirport}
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

                    <div className="p-6 sm:p-8 space-y-6">
                        {/* Selettori completi incluso il Periodo! */}
                        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4">
                            <div className="text-sm font-extrabold text-indigo-900 mb-3">
                                Componi il tuo preventivo (cambia periodo, volo, ritorno o alloggio)
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                                <label className="flex flex-col gap-1 font-semibold text-slate-600">
                                    Periodo (3 notti)
                                    <select
                                        value={activePeriod.id}
                                        onChange={(e) => setActivePeriodId(e.target.value)}
                                        className="rounded-lg border border-indigo-300 bg-white px-2 py-2 text-sm font-bold text-indigo-950"
                                    >
                                        {periodSummaries.map((s) => (
                                            <option key={s.period.id} value={s.period.id}>
                                                {s.period.label} • {s.selected.totalPerPerson}€/p
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <label className="flex flex-col gap-1 font-semibold text-slate-600">
                                    Volo di andata ({activePeriod.checkinLabel})
                                    <select
                                        value={active.flight.id}
                                        onChange={(e) =>
                                            setFlightByPeriod((prev) => ({
                                                ...prev,
                                                [activePeriod.id]: e.target.value
                                            }))
                                        }
                                        className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
                                    >
                                        {activePeriod.flights.map((f) => (
                                            <option key={f.id} value={f.id}>
                                                {f.departureTime} • {f.airline}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <label className="flex flex-col gap-1 font-semibold text-slate-600">
                                    Ritorno ({activePeriod.checkoutLabel}) • prezzo A/R
                                    <select
                                        value={active.flight.returnChoice?.id ?? ''}
                                        onChange={(e) =>
                                            setReturnByFlight((prev) => ({
                                                ...prev,
                                                [active.flight.id]: e.target.value
                                            }))
                                        }
                                        className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
                                    >
                                        {(active.flight.returnOptions || []).map((r) => (
                                            <option key={r.id} value={r.id}>
                                                {r.time} • {r.airline} •{' '}
                                                {baggageMode === 'trolley' ? r.priceTrolley : r.priceBackpack}€
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <label className="flex flex-col gap-1 font-semibold text-slate-600">
                                    Alloggio
                                    <select
                                        value={active.stay.id}
                                        onChange={(e) =>
                                            setStayByPeriod((prev) => ({
                                                ...prev,
                                                [activePeriod.id]: e.target.value
                                            }))
                                        }
                                        className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
                                    >
                                        {activePeriod.accommodations.map((st) => (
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
                                                <strong>Andata:</strong> {active.flight.departureDate} (
                                                {active.flight.departureTime}) • <strong>Ritorno:</strong>{' '}
                                                {active.flight.returnDate} (
                                                {active.flight.returnLabel || active.flight.returnTime})
                                            </div>
                                            <div className="text-xs text-blue-700 font-semibold">
                                                Bagaglio ({baggageMode === 'trolley' ? '+Trolley 10kg' : 'Solo Zainetto'}
                                                ):{' '}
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
                                                <strong>3 notti</strong> (Check-in {activePeriod.checkinLabel} –
                                                Check-out {activePeriod.checkoutLabel})
                                                {active.stay.zone ? ` • ${active.stay.zone}` : ''}
                                            </div>
                                            <div className="text-emerald-700 font-bold flex items-center gap-1">
                                                <MapPin className="w-3.5 h-3.5 shrink-0" />
                                                <span>Distanza dal centro: {active.stay.distanceFromCenter}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 align-top text-right font-extrabold text-slate-900 text-base">
                                            {active.stay.pricePerPerson}€
                                        </td>
                                        <td className="py-4 pl-4 align-top text-right font-bold text-slate-700">
                                            {active.stay.priceTotal.toLocaleString('it-IT')}€
                                        </td>
                                    </tr>

                                    <tr className="bg-indigo-50/70 font-bold">
                                        <td className="py-5 pr-4 pl-3 rounded-l-xl text-slate-900 font-black text-base">
                                            TOTALE ({activePeriod.shortLabel})
                                        </td>
                                        <td className="py-5 px-4 space-y-1.5">
                                            <div className="flex flex-wrap items-center gap-2">
                                                {renderBudgetPill(active.totalPerPerson)}
                                                {renderSavingsBadge(
                                                    activePeriod.id,
                                                    active.totalPerPerson,
                                                    baselineSummary.selected.totalPerPerson
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-5 px-4 text-right text-2xl sm:text-3xl font-black text-indigo-700">
                                            {active.totalPerPerson}€
                                        </td>
                                        <td className="py-5 pl-4 pr-3 rounded-r-xl text-right text-xl font-black text-slate-900">
                                            {active.totalGroup.toLocaleString('it-IT')}€
                                        </td>
                                    </tr>

                                    <tr className="text-slate-500 text-xs">
                                        <td className="py-3 pr-4 font-semibold">
                                            + Stima Transfer Aeroporto ⇄ Centro A/R (in loco)
                                        </td>
                                        <td className="py-3 px-4">{madrid.airportTransfer}</td>
                                        <td className="py-3 px-4 text-right font-semibold">~{active.transferPP}€</td>
                                        <td className="py-3 pl-4 text-right font-semibold">
                                            ~{active.transferPP * meta.guests}€ (tot. stimato con transfer:{' '}
                                            {active.totalWithTransferPP}€/testa)
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                            <div className="text-xs text-slate-500">
                                💡 Cambia periodo, volo o alloggio qui sopra: sia questo preventivo sia l’itinerario
                                espandibile qui sotto si aggiornano all’istante.
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                                <a
                                    href={active.flight.bookingUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold shadow-md transition"
                                >
                                    <Plane className="w-4 h-4" />
                                    <span>
                                        Prenota Volo {activePeriod.id} Mar ({active.flightPrice}€)
                                    </span>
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

                    {/* DROPDOWN ESPANDIBILE: ITINERARIO SU MISURA PER PERIODO E COMBINAZIONE SELEZIONATA */}
                    <MadridItinerarySection
                        period={activePeriod}
                        active={active}
                        baggageMode={baggageMode}
                        guests={meta.guests}
                        targetBudget={targetBudget}
                        maxBudget={maxBudget}
                        isOpen={itineraryOpen}
                        onToggle={() => setItineraryOpen((o) => !o)}
                        onSelectCombination={handleSelectComboForActivePeriod}
                    />
                </section>
            </main>

            {/* Footer */}
            <footer className="mt-16 bg-slate-950 text-slate-400 py-8 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
                    <div>
                        {madrid.flag} <strong>Madrid Marzo 2027</strong> • Confronto Date (19–22 • 26–29 • 27–30 Mar) •{' '}
                        {meta.guests} Persone da Napoli (NAP)
                    </div>
                    <div>
                        Link diretti ufficiali su <strong>Ryanair</strong>, <strong>Google Voli</strong>,{' '}
                        <strong>Booking.com</strong> e <strong>Airbnb</strong>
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
