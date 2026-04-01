import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { FilterPill } from "../../components/ui/FilterPill";
import { Panel } from "../../components/ui/Panel";

const filters = ["All", "Cafe", "Restaurant", "Museum", "Walk", "Evening"];

export function PlacesPage({ places }) {
  const [filter, setFilter] = useState("All");
  const [saved, setSaved] = useState(() => new Set(places.map((place) => place.id)));

  const visiblePlaces = places.filter((place) => filter === "All" || place.category === filter);

  const toggleSaved = (id) => {
    setSaved((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Explore"
        title="Saved Places"
        description="A more inspiring layer of planning for the cafés, viewpoints, galleries, and meals that give the trip texture."
      />

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <FilterPill key={item} label={item} active={filter === item} onClick={() => setFilter(item)} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {visiblePlaces.length ? (
          visiblePlaces.map((place, index) => (
            <motion.div
              key={place.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
            >
              <Panel className="h-full overflow-hidden p-0">
                <img src={place.image} alt={place.name} className="h-56 w-full object-cover" />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.26em] text-gold/80">{place.group}</p>
                      <h3 className="mt-3 font-display text-3xl leading-none text-parchment">{place.name}</h3>
                    </div>
                    <button
                      onClick={() => toggleSaved(place.id)}
                      className={`rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] ${
                        saved.has(place.id) ? "bg-parchment text-ink" : "border border-white/[0.15] text-parchment/70"
                      }`}
                    >
                      {saved.has(place.id) ? "Saved" : "Save"}
                    </button>
                  </div>
                  <p className="mt-3 text-sm text-parchment/[0.55]">
                    {place.category} • {place.neighborhood} • {place.rating} rating
                  </p>
                  <p className="mt-4 text-sm leading-6 text-parchment/[0.72]">{place.description}</p>
                  <div className="mt-5 rounded-[1.4rem] bg-white/[0.04] p-4 text-sm text-parchment/[0.64]">
                    Best used as a {place.group.toLowerCase()} anchor while building out the day.
                  </div>
                </div>
              </Panel>
            </motion.div>
          ))
        ) : (
          <Panel className="lg:col-span-2 xl:col-span-3">
            <div className="rounded-[1.8rem] border border-dashed border-white/[0.14] bg-white/[0.03] p-8 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">No saved places</p>
              <h3 className="mt-4 font-display text-3xl font-bold text-parchment">Start building your map of ideas</h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-parchment/[0.68]">
                Restaurants, museums, cafés, landmarks, and viewpoints will live here once the trip starts taking shape.
              </p>
            </div>
          </Panel>
        )}
      </div>
    </section>
  );
}
