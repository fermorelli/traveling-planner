import { useMemo, useState } from "react";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { Panel } from "../../components/ui/Panel";

const currencySymbolMap = {
  JPY: "JPY",
  EUR: "EUR",
  GBP: "GBP",
  MXN: "MXN",
  Local: "LOCAL",
};

export function UtilitiesPage({ utilities, weather, trip }) {
  const [usdAmount, setUsdAmount] = useState(100);
  const [checklist, setChecklist] = useState(utilities.packingChecklist);
  const [notes, setNotes] = useState(utilities.notes.join("\n"));

  const converted = useMemo(() => Math.round(usdAmount * utilities.conversionRate), [usdAmount, utilities.conversionRate]);
  const currencySymbol = currencySymbolMap[trip.localCurrency] || trip.localCurrency || "LOCAL";

  const togglePacked = (index) => {
    setChecklist((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? { ...item, packed: !item.packed } : item))
    );
  };

  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Travel tools"
        title="Utilities"
        description="A practical layer for small travel tasks that matter once the trip starts getting real."
      />

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="grid gap-6">
          <Panel>
            <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">Weather forecast</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              {weather.length ? (
                weather.map((day) => (
                  <div key={day.date} className="flex items-center justify-between rounded-[1.4rem] bg-white/[0.04] p-4">
                    <div>
                      <p className="font-semibold text-parchment">{day.label}</p>
                      <p className="mt-1 text-sm text-parchment/[0.58]">{day.condition}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-parchment">
                        {day.high}° / {day.low}°
                      </p>
                      <p className="mt-1 text-sm text-parchment/[0.52]">{day.rain}% rain</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-[1.4rem] bg-white/[0.04] p-4 text-sm leading-6 text-parchment/[0.66]">
                  Weather is not connected for this trip yet.
                </div>
              )}
            </div>
          </Panel>

          <Panel>
            <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">Currency</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm text-parchment/[0.58]">USD amount</label>
                <input
                  type="range"
                  min="10"
                  max="500"
                  step="10"
                  value={usdAmount}
                  onChange={(event) => setUsdAmount(Number(event.target.value))}
                  className="mt-3 w-full accent-gold"
                />
                <p className="mt-3 text-3xl font-semibold text-parchment">${usdAmount}</p>
              </div>
              <div className="rounded-[1.6rem] bg-gradient-to-br from-clay/20 to-gold/10 p-5">
                <p className="text-sm text-parchment/[0.55]">Estimated local value</p>
                <p className="mt-3 font-display text-5xl leading-none text-parchment">
                  {currencySymbol} {converted.toLocaleString("en-US")}
                </p>
                <p className="mt-3 text-sm text-parchment/[0.65]">
                  1 USD ≈ {currencySymbol} {utilities.conversionRate}
                </p>
              </div>
            </div>
          </Panel>
        </div>

        <div className="grid gap-6">
          <Panel>
            <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">Packing checklist</p>
            <div className="mt-5 space-y-3">
              {checklist.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() => togglePacked(index)}
                  className={`flex w-full items-center justify-between rounded-[1.4rem] border p-4 text-left transition ${
                    item.packed ? "border-sage/25 bg-sage/10" : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <span className="text-sm text-parchment">{item.label}</span>
                  <span className="text-xs uppercase tracking-[0.24em] text-parchment/60">{item.packed ? "Packed" : "Open"}</span>
                </button>
              ))}
            </div>
          </Panel>

          <Panel>
            <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">Quick notes</p>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              className="mt-5 min-h-[160px] w-full rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-parchment outline-none placeholder:text-parchment/[0.35]"
            />
          </Panel>

          <Panel className="bg-gradient-to-br from-white/[0.07] to-gold/10">
            <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">Local support</p>
            <h3 className="mt-4 font-display text-3xl leading-none text-parchment">{utilities.emergency.embassy}</h3>
            <p className="mt-4 text-sm leading-6 text-parchment/[0.68]">{utilities.emergency.address}</p>
            <p className="mt-2 text-sm font-semibold text-parchment">{utilities.emergency.number}</p>
            <div className="mt-5 rounded-[1.4rem] bg-white/[0.05] p-4 text-sm leading-6 text-parchment/[0.66]">
              Local time is aligned to {trip.destination}. Keep screenshots of insurance, passport, and hotel confirmation offline.
            </div>
          </Panel>
        </div>
      </div>
    </section>
  );
}
