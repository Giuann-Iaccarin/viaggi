import {
    AlertTriangle,
    Calendar,
    Check,
    ChevronDown,
    Clock,
    Copy,
    List,
    MapPin,
    Ticket,
    Train
} from 'lucide-react';
import { useState } from 'react';
import { buildMadridItinerary, listAllMadridCombinations } from '../data/madridItineraries';

export default function MadridItineraryDropdown({
    city,
    active,
    baggageMode,
    guests,
    targetBudget,
    maxBudget,
    isOpen,
    onToggle,
    onSelectCombination
}) {
    const [showMatrix, setShowMatrix] = useState(false);
    const [copiedCode, setCopiedCode] = useState(null);

    if (!city || city.id !== 'madrid') return null;

    const currentRet = active.flight.returnChoice || active.flight.returnOptions?.[0];
    const activePlan = buildMadridItinerary(active.flight, currentRet, active.stay);
    const allCombos = showMatrix ? listAllMadridCombinations(city, baggageMode) : [];

    const copyItinerary = (e) => {
        if (e) e.stopPropagation();
        const bagLabel = baggageMode === 'trolley' ? 'Zainetto + Trolley 10kg' : 'Solo Zainetto';
        const lines = [
            `🇪🇸 ITINERARIO MADRID — COMBINAZIONE #${activePlan.code} (26–29 Marzo 2027 • ${guests} persone)`,
            `✈️ Andata Ven 26/03: ${active.flight.airline} ${active.flight.departureTime} (${activePlan.outboundTerminal})`,
            `✈️ Ritorno Lun 29/03: ${currentRet.airline} ${currentRet.time} (${activePlan.inboundTerminal})`,
            `🏠 Alloggio: ${active.stay.name} — ${activePlan.stayInfo.address}`,
            `💰 Totale (${bagLabel}): ${active.totalPerPerson}€/persona (${active.totalPerPerson * guests}€ tot. per ${guests}) • ~${activePlan.netHours}h a Madrid`,
            ``
        ];

        activePlan.days.forEach((d) => {
            lines.push(`📅 ${d.dayTitle.toUpperCase()}`);
            d.steps.forEach((st) => {
                lines.push(`• ${st.time} — ${st.title}: ${st.detail}`);
            });
            lines.push('');
        });

        lines.push('🎟️ Da prenotare prima:');
        activePlan.bookingTips.forEach((t) => lines.push(`- ${t}`));

        navigator.clipboard.writeText(lines.join('\n'));
        setCopiedCode(activePlan.code);
        setTimeout(() => setCopiedCode(null), 2500);
    };

    const renderBudgetChip = (totalPP) => {
        if (totalPP <= targetBudget) {
            return (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">
                    {totalPP}€ ✅ ≤{targetBudget}€
                </span>
            );
        }
        if (totalPP <= maxBudget) {
            return (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800">
                    {totalPP}€ 👍 ≤{maxBudget}€
                </span>
            );
        }
        return (
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-red-100 text-red-800">
                {totalPP}€ ⚠️
            </span>
        );
    };

    return (
        <div
            id="madrid-itinerary-dropdown"
            className="border-t-2 border-indigo-100 bg-linear-to-b from-slate-50 to-white scroll-mt-20"
        >
            {/* Trigger Dropdown Espandibile */}
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                className="w-full px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left hover:bg-indigo-50/60 transition cursor-pointer group"
            >
                <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black">
                            🗓️ Itinerario Combinazione #{activePlan.code}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-extrabold">
                            ~{activePlan.netHours} ore effettive a Madrid
                        </span>
                    </div>
                    <div className="text-base sm:text-lg font-black text-slate-900">
                        Itinerario giorno per giorno per la combinazione selezionata
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600">
                        Andata <strong>{active.flight.airline}</strong> ({active.flight.departureTime}) • Ritorno{' '}
                        <strong>{currentRet?.airline}</strong> ({currentRet?.time}) • Alloggio{' '}
                        <strong>{active.stay.name}</strong>
                        {active.stay.centerBadge ? ` (${active.stay.centerBadge})` : ''}
                    </div>
                </div>

                <div className="inline-flex items-center self-start sm:self-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 group-hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition shrink-0">
                    <span>{isOpen ? 'Chiudi itinerario' : 'Mostra itinerario su misura'}</span>
                    <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                </div>
            </button>

            {/* Contenuto Espanso dell'Itinerario */}
            {isOpen && (
                <div className="px-6 sm:px-8 pb-8 pt-2 space-y-5 border-t border-slate-200/80">
                    {/* Barra azioni dell'itinerario attivo */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                        <p className="text-xs text-slate-600">
                            📍 Base: <strong>{activePlan.stayInfo.address}</strong> • Metro:{' '}
                            <strong>{activePlan.stayInfo.metro}</strong>
                        </p>

                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setShowMatrix((v) => !v)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                                    showMatrix
                                        ? 'bg-indigo-600 text-white border-indigo-600'
                                        : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
                                }`}
                            >
                                <List className="w-3.5 h-3.5" />
                                <span>
                                    {showMatrix
                                        ? 'Torna all’itinerario attivo'
                                        : 'Confronta le 36 combinazioni'}
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={copyItinerary}
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow transition cursor-pointer"
                            >
                                {copiedCode === activePlan.code ? (
                                    <>
                                        <Check className="w-4 h-4 stroke-[3]" />
                                        <span>Itinerario copiato!</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="w-4 h-4" />
                                        <span>Copia Itinerario per WhatsApp</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Nota Pasqua / Ora Legale */}
                    <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-950 flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                            <strong>Promemoria date:</strong> Ven 26/03 è <strong>Venerdì Santo</strong> (processioni in
                            centro 19:00–23:30) • Notte Sab 27→Dom 28 scatta l’<strong>ora legale</strong>{' '}
                            (02:00→03:00) • Dom 28 ore 12:00 <strong>Tamborrada in Plaza Mayor</strong> • Lun 29 a
                            Madrid è <strong>giorno feriale con tutti i negozi aperti</strong>!
                        </div>
                    </div>

                    {!showMatrix ? (
                        <div className="space-y-5">
                            {/* Punti di forza logistici + Prenotazioni */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                                <div className="rounded-xl bg-white p-4 border border-slate-200 space-y-1 shadow-xs">
                                    <div className="font-extrabold text-indigo-900 flex items-center gap-1.5">
                                        <Train className="w-4 h-4 text-indigo-600" />
                                        Logistica su misura da {active.stay.name}
                                    </div>
                                    <p className="text-slate-600 leading-relaxed">{activePlan.stayInfo.strengths}</p>
                                    <p className="text-slate-500 pt-1">
                                        <strong>Terminal voli:</strong> Andata arrivo al{' '}
                                        <strong>{activePlan.outboundTerminal}</strong> • Ritorno partenza dal{' '}
                                        <strong>{activePlan.inboundTerminal}</strong>.
                                    </p>
                                </div>

                                <div className="rounded-xl bg-indigo-50/60 p-4 border border-indigo-200/80 space-y-1">
                                    <div className="font-extrabold text-indigo-950 flex items-center gap-1.5">
                                        <Ticket className="w-4 h-4 text-indigo-700" />
                                        Dritte & prenotazioni per questa combinazione
                                    </div>
                                    <ul className="space-y-1 text-slate-700 list-disc pl-4">
                                        {activePlan.bookingTips.map((tip, i) => (
                                            <li key={i}>{tip}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Timeline dei 4 Giorni */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                {activePlan.days.map((day, dIdx) => (
                                    <div
                                        key={dIdx}
                                        className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col"
                                    >
                                        <div className="px-4 py-3 bg-linear-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between gap-2">
                                            <div className="font-extrabold text-xs sm:text-sm flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-cyan-300 shrink-0" />
                                                <span>{day.dayTitle}</span>
                                            </div>
                                            <span className="px-2 py-0.5 rounded-full bg-white/15 text-cyan-200 text-[11px] font-bold shrink-0">
                                                {day.badge}
                                            </span>
                                        </div>

                                        <div className="p-4 space-y-3 divide-y divide-slate-100">
                                            {day.steps.map((st, sIdx) => (
                                                <div key={sIdx} className={sIdx > 0 ? 'pt-3' : ''}>
                                                    <div className="flex items-baseline gap-2 mb-1">
                                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[11px] font-extrabold shrink-0">
                                                            <Clock className="w-3 h-3" />
                                                            {st.time}
                                                        </span>
                                                        <span className="font-extrabold text-slate-900 text-xs sm:text-sm">
                                                            {st.title}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-slate-600 leading-relaxed">
                                                        {st.detail}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div>
                                    <h4 className="text-base font-black text-slate-900">
                                        Tutte le 36 Combinazioni (1A – 9D)
                                    </h4>
                                    <p className="text-xs text-slate-600">
                                        Clicca su una riga per applicarla subito al preventivo qui sopra e vedere il
                                        suo itinerario.
                                    </p>
                                </div>
                                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-xl border border-indigo-200">
                                    Bagaglio: {baggageMode === 'trolley' ? 'Zainetto + Trolley' : 'Solo Zainetto'}
                                </span>
                            </div>

                            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                    <thead>
                                        <tr className="bg-slate-100 text-slate-600 text-xs uppercase border-b border-slate-200">
                                            <th className="py-2.5 px-3">Cod.</th>
                                            <th className="py-2.5 px-3">Andata (Ven 26)</th>
                                            <th className="py-2.5 px-3">Ritorno (Lun 29)</th>
                                            <th className="py-2.5 px-3">Alloggio</th>
                                            <th className="py-2.5 px-3">Ore</th>
                                            <th className="py-2.5 px-3 text-right">Totale / Persona</th>
                                            <th className="py-2.5 px-3 text-right">Usa</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {allCombos.map((c) => {
                                            const isCurrent = c.code === activePlan.code;
                                            return (
                                                <tr
                                                    key={c.code}
                                                    onClick={() => {
                                                        onSelectCombination(
                                                            c.flight.id,
                                                            c.returnOption.id,
                                                            c.stay.id
                                                        );
                                                        setShowMatrix(false);
                                                    }}
                                                    className={`cursor-pointer transition ${
                                                        isCurrent
                                                            ? 'bg-emerald-50 font-semibold'
                                                            : 'hover:bg-indigo-50/60'
                                                    }`}
                                                >
                                                    <td className="py-2.5 px-3 font-black text-indigo-700">
                                                        #{c.code}
                                                    </td>
                                                    <td className="py-2.5 px-3">
                                                        <div className="font-bold text-slate-900">
                                                            {c.flight.airline}
                                                        </div>
                                                        <div className="text-xs text-slate-500">
                                                            {c.flight.departureTime} (
                                                            {c.outboundTerminal.includes('T4') ? 'T4' : 'T1'})
                                                        </div>
                                                    </td>
                                                    <td className="py-2.5 px-3">
                                                        <div className="font-bold text-slate-900">
                                                            {c.returnOption.airline}
                                                        </div>
                                                        <div className="text-xs text-slate-500">
                                                            {c.returnOption.time} (
                                                            {c.inboundTerminal.includes('T4') ? 'T4' : 'T1'})
                                                        </div>
                                                    </td>
                                                    <td className="py-2.5 px-3">
                                                        <div className="font-bold text-slate-900">{c.stay.name}</div>
                                                        <div className="text-xs text-slate-500 flex items-center gap-1">
                                                            <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                                                            <span>
                                                                {c.stay.centerBadge
                                                                    ? `${c.stay.centerBadge} • `
                                                                    : ''}
                                                                {c.stay.pricePerPerson}€/testa
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="py-2.5 px-3 font-bold text-slate-700">
                                                        ~{c.netHours}h
                                                    </td>
                                                    <td className="py-2.5 px-3 text-right">
                                                        {renderBudgetChip(c.totalPP)}
                                                    </td>
                                                    <td className="py-2.5 px-3 text-right">
                                                        <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold">
                                                            {isCurrent ? '✓ Attivo' : 'Seleziona'}
                                                        </span>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
