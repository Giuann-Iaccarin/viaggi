import {
    AlertTriangle,
    Calendar,
    Check,
    Clock,
    Copy,
    Home,
    List,
    MapPin,
    Plane,
    Sparkles,
    Ticket,
    Train
} from 'lucide-react';
import { useState } from 'react';
import { buildMadridItinerary, listAllMadridCombinations } from '../data/madridItineraries';

export default function MadridItinerarySection({
    city,
    active,
    baggageMode,
    guests,
    targetBudget,
    maxBudget,
    onSelectCombination
}) {
    const [viewMode, setViewMode] = useState('single'); // 'single' | 'matrix' | 'all36'
    const [copiedCode, setCopiedCode] = useState(null);

    if (!city || city.id !== 'madrid') return null;

    const currentRet = active.flight.returnChoice || active.flight.returnOptions?.[0];
    const activePlan = buildMadridItinerary(active.flight, currentRet, active.stay);
    const allCombos = listAllMadridCombinations(city, baggageMode);

    const copyItinerary = (flight, ret, stay, plan, totalPP) => {
        const bagLabel = baggageMode === 'trolley' ? 'Zainetto + Trolley 10kg' : 'Solo Zainetto';
        const lines = [
            `🇪🇸 ITINERARIO MADRID — COMBINAZIONE #${plan.code} (26–29 Marzo 2027 • ${guests} persone)`,
            `✈️ Andata Ven 26/03: ${flight.airline} ${flight.departureTime} (${plan.outboundTerminal})`,
            `✈️ Ritorno Lun 29/03: ${ret.airline} ${ret.time} (${plan.inboundTerminal})`,
            `🏠 Alloggio: ${stay.name} — ${plan.stayInfo.address}`,
            `💰 Totale (${bagLabel}): ${totalPP}€/persona (${totalPP * guests}€ tot. per ${guests}) • ~${plan.netHours}h a Madrid`,
            ``
        ];

        plan.days.forEach((d) => {
            lines.push(`📅 ${d.dayTitle.toUpperCase()}`);
            d.steps.forEach((st) => {
                lines.push(`• ${st.time} — ${st.title}: ${st.detail}`);
            });
            lines.push('');
        });

        lines.push('🎟️ Da prenotare prima:');
        plan.bookingTips.forEach((t) => lines.push(`- ${t}`));

        navigator.clipboard.writeText(lines.join('\n'));
        setCopiedCode(plan.code);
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

    const renderFullPlanCard = (flight, ret, stay, plan, totalPP) => (
        <div
            key={plan.code}
            className="rounded-2xl border border-slate-200 bg-slate-50/60 overflow-hidden space-y-5 p-5 sm:p-6"
        >
            {/* Riepilogo Combinazione & Logistica Alloggio */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black">
                            Combinazione #{plan.code}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 text-xs font-bold">
                            ~{plan.netHours} ore a Madrid
                        </span>
                        {renderBudgetChip(totalPP)}
                    </div>
                    <h4 className="text-lg sm:text-xl font-black text-slate-900 pt-1">
                        Andata {flight.airline} ({flight.departureTime}) + Ritorno {ret.airline} ({ret.time}) +{' '}
                        {stay.name}
                    </h4>
                    <p className="text-xs text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span>
                            📍 <strong>{plan.stayInfo.address}</strong>
                        </span>
                        <span>•</span>
                        <span>
                            🚇 Metro: <strong>{plan.stayInfo.metro}</strong>
                        </span>
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => copyItinerary(flight, ret, stay, plan, totalPP)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow transition cursor-pointer shrink-0"
                >
                    {copiedCode === plan.code ? (
                        <>
                            <Check className="w-4 h-4 stroke-[3]" />
                            <span>Itinerario #{plan.code} copiato!</span>
                        </>
                    ) : (
                        <>
                            <Copy className="w-4 h-4" />
                            <span>Copia Itinerario #{plan.code} per WhatsApp</span>
                        </>
                    )}
                </button>
            </div>

            {/* Punti di forza logistici + Prenotazioni */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                <div className="rounded-xl bg-white p-3.5 border border-slate-200 space-y-1">
                    <div className="font-extrabold text-indigo-900 flex items-center gap-1.5">
                        <Train className="w-4 h-4 text-indigo-600" />
                        Logistica su misura da {stay.name}
                    </div>
                    <p className="text-slate-600 leading-relaxed">{plan.stayInfo.strengths}</p>
                    <p className="text-slate-500 pt-1">
                        <strong>Terminal voli:</strong> Andata arrivo al <strong>{plan.outboundTerminal}</strong> •
                        Ritorno partenza dal <strong>{plan.inboundTerminal}</strong>.
                    </p>
                </div>

                <div className="rounded-xl bg-amber-50/80 p-3.5 border border-amber-200 space-y-1">
                    <div className="font-extrabold text-amber-950 flex items-center gap-1.5">
                        <Ticket className="w-4 h-4 text-amber-700" />
                        Dritte & prenotazioni per questa combinazione
                    </div>
                    <ul className="space-y-1 text-amber-950/90 list-disc pl-4">
                        {plan.bookingTips.map((tip, i) => (
                            <li key={i}>{tip}</li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Timeline dei 4 Giorni */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {plan.days.map((day, dIdx) => (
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
                                    <p className="text-xs text-slate-600 leading-relaxed">{st.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <section
            id="madrid-itinerary-section"
            className="bg-white rounded-3xl shadow-2xl border-2 border-emerald-500/40 overflow-hidden scroll-mt-20"
        >
            {/* Header Sezione Itinerario Madrid */}
            <div className="bg-linear-to-r from-emerald-950 via-teal-950 to-slate-950 text-white p-6 sm:p-8 space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/30 text-emerald-200 text-xs font-extrabold uppercase tracking-wider mb-2">
                            <Sparkles className="w-3.5 h-3.5" />
                            Meta Scelta: Madrid • Itinerario per tutte le 36 Combinazioni
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-black">
                            Itinerario Completo su Misura (Volo + Ritorno + Alloggio)
                        </h3>
                        <p className="text-xs sm:text-sm text-emerald-100/85 mt-1">
                            Cambia volo di andata, orario di ritorno o alloggio qui sotto (o visualizza la tabella di
                            tutte le 36 combinazioni 1A–9D): ogni orario, terminal e spostamento si adatta in
                            automatico!
                        </p>
                    </div>

                    {/* Switch Modalità Visualizzazione */}
                    <div className="inline-flex flex-wrap p-1 bg-black/35 rounded-2xl border border-white/15 gap-1 self-start">
                        <button
                            type="button"
                            onClick={() => setViewMode('single')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                viewMode === 'single'
                                    ? 'bg-emerald-400 text-slate-950 shadow'
                                    : 'text-slate-200 hover:text-white'
                            }`}
                        >
                            🗓️ Combinazione Attiva (#{activePlan.code})
                        </button>
                        <button
                            type="button"
                            onClick={() => setViewMode('matrix')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer flex items-center gap-1.5 ${
                                viewMode === 'matrix'
                                    ? 'bg-emerald-400 text-slate-950 shadow'
                                    : 'text-slate-200 hover:text-white'
                            }`}
                        >
                            <List className="w-3.5 h-3.5" />
                            <span>Tabella 36 Combinazioni</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setViewMode('all36')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                viewMode === 'all36'
                                    ? 'bg-emerald-400 text-slate-950 shadow'
                                    : 'text-slate-200 hover:text-white'
                            }`}
                        >
                            📖 Tutti i 36 Itinerari Estesi
                        </button>
                    </div>
                </div>

                {/* Nota Pasqua / Ora Legale */}
                <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-xs text-emerald-100 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <div>
                        <strong>Promemoria date:</strong> Ven 26/03 è <strong>Venerdì Santo</strong> (processioni in
                        centro 19:00–23:30) • Notte Sab 27→Dom 28 scatta l’<strong>ora legale</strong> (02:00→03:00) •
                        Dom 28 ore 12:00 <strong>Tamborrada in Plaza Mayor</strong> • Lun 29 a Madrid è{' '}
                        <strong>giorno feriale con tutti i negozi aperti</strong>!
                    </div>
                </div>

                {/* Selettori Rapidi della Combinazione */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs">
                    <label className="flex flex-col gap-1 font-bold text-emerald-200">
                        <span className="flex items-center gap-1.5">
                            <Plane className="w-3.5 h-3.5" /> 1. Volo di Andata (Ven 26 Mar)
                        </span>
                        <select
                            value={active.flight.id}
                            onChange={(e) =>
                                onSelectCombination(e.target.value, null, active.stay.id)
                            }
                            className="rounded-xl bg-slate-900/90 border border-white/20 px-3 py-2.5 text-sm font-bold text-white"
                        >
                            {city.flights.map((f) => (
                                <option key={f.id} value={f.id}>
                                    {f.airline} ({f.departureTime}) • {f.id === 'mad-ib' ? 'T4' : 'T1'}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="flex flex-col gap-1 font-bold text-emerald-200">
                        <span className="flex items-center gap-1.5">
                            <Plane className="w-3.5 h-3.5 rotate-180" /> 2. Volo di Ritorno (Lun 29 Mar)
                        </span>
                        <select
                            value={currentRet?.id ?? ''}
                            onChange={(e) =>
                                onSelectCombination(active.flight.id, e.target.value, active.stay.id)
                            }
                            className="rounded-xl bg-slate-900/90 border border-white/20 px-3 py-2.5 text-sm font-bold text-white"
                        >
                            {(active.flight.returnOptions || []).map((r) => (
                                <option key={r.id} value={r.id}>
                                    {r.time} • {r.airline} (
                                    {baggageMode === 'trolley' ? r.priceTrolley : r.priceBackpack}€ A/R)
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="flex flex-col gap-1 font-bold text-emerald-200">
                        <span className="flex items-center gap-1.5">
                            <Home className="w-3.5 h-3.5" /> 3. Alloggio Scelto ({guests} ospiti)
                        </span>
                        <select
                            value={active.stay.id}
                            onChange={(e) =>
                                onSelectCombination(active.flight.id, currentRet?.id, e.target.value)
                            }
                            className="rounded-xl bg-slate-900/90 border border-white/20 px-3 py-2.5 text-sm font-bold text-white"
                        >
                            {city.accommodations.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.name} ({s.pricePerPerson}€/testa)
                                </option>
                            ))}
                        </select>
                    </label>
                </div>
            </div>

            {/* CORPO SEZIONE */}
            <div className="p-5 sm:p-8 space-y-6">
                {/* VISTA 1: ITINERARIO DELLA COMBINAZIONE ATTIVA */}
                {viewMode === 'single' &&
                    renderFullPlanCard(
                        active.flight,
                        currentRet,
                        active.stay,
                        activePlan,
                        active.totalPerPerson
                    )}

                {/* VISTA 2: TABELLA INTERATTIVA DI TUTTE LE 36 COMBINAZIONI */}
                {viewMode === 'matrix' && (
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                                <h4 className="text-lg font-black text-slate-900">
                                    Tutte le 36 Combinazioni di Madrid (1A – 9D)
                                </h4>
                                <p className="text-xs text-slate-600">
                                    Clicca su qualsiasi riga per caricare subito quella combinazione e aprire il suo
                                    itinerario completo giorno per giorno.
                                </p>
                            </div>
                            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200">
                                Prezzi modalità: {baggageMode === 'trolley' ? 'Zainetto + Trolley' : 'Solo Zainetto'}
                            </span>
                        </div>

                        <div className="overflow-x-auto rounded-2xl border border-slate-200">
                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                <thead>
                                    <tr className="bg-slate-100 text-slate-600 text-xs uppercase border-b border-slate-200">
                                        <th className="py-3 px-3">Cod.</th>
                                        <th className="py-3 px-3">Andata (Ven 26)</th>
                                        <th className="py-3 px-3">Ritorno (Lun 29)</th>
                                        <th className="py-3 px-3">Alloggio</th>
                                        <th className="py-3 px-3">Ore a Madrid</th>
                                        <th className="py-3 px-3 text-right">Totale / Persona</th>
                                        <th className="py-3 px-3 text-right">Itinerario</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {allCombos.map((c) => {
                                        const isCurrent = c.code === activePlan.code;
                                        return (
                                            <tr
                                                key={c.code}
                                                onClick={() => {
                                                    onSelectCombination(c.flight.id, c.returnOption.id, c.stay.id);
                                                    setViewMode('single');
                                                }}
                                                className={`cursor-pointer transition ${
                                                    isCurrent
                                                        ? 'bg-emerald-50 font-semibold'
                                                        : 'hover:bg-indigo-50/60'
                                                }`}
                                            >
                                                <td className="py-3 px-3 font-black text-indigo-700">#{c.code}</td>
                                                <td className="py-3 px-3">
                                                    <div className="font-bold text-slate-900">{c.flight.airline}</div>
                                                    <div className="text-xs text-slate-500">
                                                        {c.flight.departureTime} ({c.outboundTerminal.includes('T4') ? 'T4' : 'T1'})
                                                    </div>
                                                </td>
                                                <td className="py-3 px-3">
                                                    <div className="font-bold text-slate-900">
                                                        {c.returnOption.airline}
                                                    </div>
                                                    <div className="text-xs text-slate-500">
                                                        {c.returnOption.time} ({c.inboundTerminal.includes('T4') ? 'T4' : 'T1'})
                                                    </div>
                                                </td>
                                                <td className="py-3 px-3">
                                                    <div className="font-bold text-slate-900">{c.stay.name}</div>
                                                    <div className="text-xs text-slate-500 flex items-center gap-1">
                                                        <MapPin className="w-3 h-3" />
                                                        {c.stay.pricePerPerson}€/testa
                                                    </div>
                                                </td>
                                                <td className="py-3 px-3 font-bold text-slate-700">~{c.netHours}h</td>
                                                <td className="py-3 px-3 text-right">{renderBudgetChip(c.totalPP)}</td>
                                                <td className="py-3 px-3 text-right">
                                                    <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold">
                                                        {isCurrent ? '✓ Attivo' : 'Apri →'}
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

                {/* VISTA 3: TUTTI I 36 ITINERARI ESTESI UNO SOTTO L'ALTRO */}
                {viewMode === 'all36' && (
                    <div className="space-y-8">
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h4 className="text-base font-black text-indigo-950">
                                    Catalogo Completo: Tutti i 36 Itinerari (da #1A a #9D)
                                </h4>
                                <p className="text-xs text-indigo-800">
                                    Tutti gli itinerari scritti per esteso per ogni combinazione di volo andata, volo
                                    ritorno e alloggio.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {allCombos
                                    .filter((c) => c.code.endsWith('A'))
                                    .map((c) => (
                                        <a
                                            key={c.code}
                                            href={`#combo-${c.code}`}
                                            className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-extrabold text-indigo-700 hover:bg-indigo-600 hover:text-white transition"
                                        >
                                            Gruppo {c.groupNum} ({c.flight.airline.split(' ')[0]} +{' '}
                                            {c.stay.name.split(' ')[0]})
                                        </a>
                                    ))}
                            </div>
                        </div>

                        {allCombos.map((c) => {
                            const plan = buildMadridItinerary(c.flight, c.returnOption, c.stay);
                            return (
                                <div key={c.code} id={`combo-${c.code}`} className="scroll-mt-20">
                                    {renderFullPlanCard(c.flight, c.returnOption, c.stay, plan, c.totalPP)}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}
