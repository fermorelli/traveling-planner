import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { FilterPill } from "../../components/ui/FilterPill";
import { Panel } from "../../components/ui/Panel";
import { StatusBadge } from "../../components/ui/StatusBadge";

const categories = ["All", "food", "sightseeing", "hotel", "transport", "experience", "shopping"];

export function ItineraryPage({ itineraryByDay }) {
  const [selectedDay, setSelectedDay] = useState("All Days");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortMode, setSortMode] = useState("time");

  const filteredDays = useMemo(() => {
    const days = selectedDay === "All Days" ? itineraryByDay : itineraryByDay.filter((day) => `Day ${day.day}` === selectedDay);

    return days.map((day) => {
      const filteredItems = day.items.filter((item) => selectedCategory === "All" || item.category === selectedCategory);
      const items =
        sortMode === "status" ? [...filteredItems].sort((a, b) => a.status.localeCompare(b.status)) : filteredItems;
      return { ...day, items };
    });
  }, [itineraryByDay, selectedDay, selectedCategory, sortMode]);

  const totalGeneratedDays = itineraryByDay.length;
  const totalPlannedItems = itineraryByDay.reduce((sum, day) => sum + day.items.length, 0);

  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Trip orchestration"
        title="Itinerary"
        description="A day-based planning surface that balances confirmed moments with space for the city to surprise you."
        action={
          <div className="flex gap-2">
            {["time", "status"].map((mode) => (
              <FilterPill key={mode} label={`Sort: ${mode}`} active={sortMode === mode} onClick={() => setSortMode(mode)} />
            ))}
          </div>
        }
      />

      <Panel>
        <div className="mb-5 grid gap-4 rounded-[1.6rem] border border-white/[0.08] bg-white/[0.03] p-4 md:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-parchment/[0.42]">Generated days</p>
            <p className="mt-2 font-display text-3xl font-bold text-parchment">{totalGeneratedDays}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-parchment/[0.42]">Planned moments</p>
            <p className="mt-2 font-display text-3xl font-bold text-parchment">{totalPlannedItems}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-parchment/[0.42]">Planning state</p>
            <p className="mt-2 text-sm leading-6 text-parchment/[0.68]">
              Dates already generated the trip skeleton, so each day is ready to fill even if the itinerary is still blank.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <FilterPill label="All Days" active={selectedDay === "All Days"} onClick={() => setSelectedDay("All Days")} />
            {itineraryByDay.map((day) => (
              <FilterPill
                key={day.date}
                label={`Day ${day.day}`}
                active={selectedDay === `Day ${day.day}`}
                onClick={() => setSelectedDay(`Day ${day.day}`)}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <FilterPill
                key={category}
                label={category}
                active={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              />
            ))}
          </div>
        </div>
      </Panel>

      <div className="space-y-5">
        {filteredDays.map((day, index) => (
          <motion.div
            key={day.date}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
          >
            <Panel>
              <div className="grid gap-6 lg:grid-cols-[180px_1fr]">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-gold/80">{day.weekday}</p>
                  <h3 className="mt-3 font-display text-4xl leading-none text-parchment">{day.label}</h3>
                  <p className="mt-3 text-sm text-parchment/[0.55]">Day {day.day} rhythm</p>
                </div>
                <div className="relative pl-0 lg:pl-8">
                  <div className="absolute left-[9px] top-3 hidden h-[calc(100%-24px)] w-px bg-gradient-to-b from-gold/50 via-white/[0.15] to-transparent lg:block" />
                  <div className="space-y-5">
                    {day.items.length ? (
                      day.items.map((item) => (
                        <div key={item.id} className="grid gap-3 rounded-[1.6rem] border border-white/[0.08] bg-white/[0.04] p-4 lg:grid-cols-[92px_1fr_auto] lg:items-start">
                          <div className="relative">
                            <div className="absolute left-[-30px] top-2 hidden h-5 w-5 rounded-full border-4 border-ink bg-gold lg:block" />
                            <p className="text-sm font-bold tracking-[0.16em] text-gold">{item.time}</p>
                            <p className="mt-2 text-xs uppercase tracking-[0.22em] text-parchment/[0.42]">{item.category}</p>
                          </div>
                          <div>
                            <p className="text-lg font-semibold text-parchment">{item.title}</p>
                            <p className="mt-1 text-sm text-parchment/[0.58]">{item.location}</p>
                            <p className="mt-3 text-sm leading-6 text-parchment/[0.72]">{item.notes}</p>
                          </div>
                          <div className="flex lg:justify-end">
                            <StatusBadge label={item.status} />
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-[1.6rem] border border-dashed border-white/[0.15] bg-white/[0.02] p-6 text-sm leading-6 text-parchment/[0.58]">
                        Nothing is mapped here yet. This is a good place to add a slow breakfast, a museum, or a flexible weather-safe plan.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Panel>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
