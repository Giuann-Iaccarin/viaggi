// Confronto date: prezzi verificati il 17 dicembre 2026 (Ryanair base senza bagaglio, Booking per 6, 3 notti).
const ROWS = [
    ['Andata Ryanair', '20:25 – 23:10 · 91€', '20:25 – 23:10 · 145€', '08:45 – 11:30 · 143€'],
    ['Ritorno Ryanair', '17:25 – 20:00 · non disponibile per 6 (72€ fino a 3 posti)', '12:50 – 15:25 · 117€', '14:00 – 16:35 · non disponibile per 6 (96€ fino a 3 posti)'],
    ['Plenora (non rimborsabile)', 'nessun alloggio per 6', '833€ · 139€ a testa', '690€ · 115€ a testa'],
    ['Plenora (cancellazione gratuita)', 'nessun alloggio per 6', '912€ · 152€ a testa', '753€ · 126€ a testa'],
    ['Copla Liria (non rimborsabile)', '935€ · 156€ a testa', '979€ · 163€ a testa', '868€ · 145€ a testa'],
    ['Totale a testa, alloggio più economico', '247€ + ritorno da verificare', '401€', '258€ + ritorno da verificare']
];

export default function DateCompare() {
    return (
        <section id="confronto-date" className="space-y-3 scroll-mt-20">
            <h2 className="text-2xl font-extrabold text-slate-900">📅 Confronto date: 19–22, 26–29 o 27–30 Marzo?</h2>
            <div className="overflow-x-auto rounded-2xl bg-white border border-slate-200 shadow-sm">
                <table className="w-full text-xs sm:text-sm text-left">
                    <thead className="bg-slate-50 text-slate-900">
                        <tr>
                            <th className="p-3">Voce</th>
                            <th className="p-3">Ven 19 – Lun 22</th>
                            <th className="p-3">Ven 26 – Lun 29</th>
                            <th className="p-3">Sab 27 – Mar 30</th>
                        </tr>
                    </thead>
                    <tbody className="text-slate-700">
                        {ROWS.map(([label, c, a, b]) => (
                            <tr key={label} className="border-t border-slate-100 last:font-extrabold">
                                <th className="p-3 font-semibold">{label}</th>
                                <td className="p-3">{c}</td>
                                <td className="p-3">{a}</td>
                                <td className="p-3">{b}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
                Rispetto al 26–29, conviene il 19–22 se il ritorno del 22 costa meno di 154€ a testa, il 27–30 se quello del 30 costa meno di 143€. Verificato il 17 dicembre 2026;
                preventivo e itinerario qui sotto si riferiscono al 26–29.
            </p>
        </section>
    );
}
