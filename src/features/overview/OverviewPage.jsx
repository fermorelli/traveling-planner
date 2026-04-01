import { motion } from "framer-motion";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { MetricCard } from "../../components/ui/MetricCard";
import { Panel } from "../../components/ui/Panel";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { formatDateTime } from "../../lib/trip-utils";

export function OverviewPage({
  trip,
  countdown,
  dateRange,
  budget,
  nextBooking,
  weather,
  insights,
  itineraryByDay,
  savedPlaces
}) {
  const todayWeather = weather[0];

  return (
    <section className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 shadow-float"
        >
          <img src={trip.coverImage} alt={trip.destination} className="h-full min-h-[520px] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-ink/20 via-ink/[0.45] to-ink/[0.88]" />
          <div className="absolute inset-0 bg-grain" />
          <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge label={trip.status} />
              {trip.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/[0.15] bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-parchment/[0.82]">
                  {tag}
                </span>
              ))}
            </div>
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.4em] text-parchment/60">Spring itinerary</p>
              <h1 className="mt-4 font-display text-6xl leading-[0.95] text-parchment md:text-7xl">{trip.destination}</h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-parchment/[0.76] md:text-lg">{trip.summary}</p>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-parchment/80">
                <div>
                  <p className="text-parchment/50">Dates</p>
                  <p className="mt-1 font-semibold">{dateRange}</p>
                </div>
                <div>
                  <p className="text-parchment/50">Travelers</p>
                  <p className="mt-1 font-semibold">{trip.travelers} adults</p>
                </div>
                <div>
                  <p className="text-parchment/50">Countdown</p>
                  <p className="mt-1 font-semibold">{countdown} days to departure</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6">
          <MetricCard
            label="Planned budget"
            value={`$${budget.planned.toLocaleString("en-US")}`}
            hint={`${budget.percentUsed}% of your total trip budget is already allocated.`}
          />
          <MetricCard
            label="Weather outlook"
            value={todayWeather ? `${todayWeather.high}°` : "—"}
            hint={
              todayWeather
                ? `${todayWeather.condition} today, with the clearest afternoon light around Higashiyama.`
                : "Add weather data or connect a forecast source to see the outlook here."
            }
            accent="gold"
          />
          <Panel className="bg-gradient-to-br from-clay/[0.18] to-gold/10">
            <p className="text-xs uppercase tracking-[0.3em] text-parchment/50">Next booking</p>
            {nextBooking ? (
              <>
                <h3 className="mt-4 font-display text-3xl leading-none text-parchment">{nextBooking.title}</h3>
                <p className="mt-3 text-sm text-parchment/[0.72]">{formatDateTime(nextBooking.date)}</p>
                <p className="mt-1 text-sm text-parchment/[0.55]">{nextBooking.location}</p>
                <p className="mt-5 text-sm leading-6 text-parchment/70">{nextBooking.details}</p>
              </>
            ) : (
              <div className="mt-4 rounded-[1.4rem] bg-white/[0.05] p-4 text-sm leading-6 text-parchment/[0.7]">
                No reservations yet. Add a flight, hotel, or dinner booking to populate the trip pulse.
              </div>
            )}
          </Panel>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Panel>
          <SectionHeader
            eyebrow="Trip pulse"
            title="The week at a glance"
            description="Each day is weighted toward a specific neighborhood rhythm, from market mornings to slower candlelit dinners."
          />
          <div className="space-y-4">
            {itineraryByDay.map((day) => (
              <div key={day.date} className="grid gap-4 rounded-[1.5rem] border border-white/[0.08] bg-white/[0.03] p-4 md:grid-cols-[110px_1fr]">
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-parchment/[0.45]">{day.weekday}</p>
                  <p className="mt-2 font-display text-3xl text-parchment">{day.label}</p>
                </div>
                <div className="grid gap-3">
                  {day.items.length ? (
                    day.items.slice(0, 2).map((item) => (
                      <div key={item.id} className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-parchment">{item.title}</p>
                          <p className="mt-1 text-sm text-parchment/[0.55]">
                            {item.time} • {item.location}
                          </p>
                        </div>
                        <StatusBadge label={item.status} />
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-parchment/50">A quieter day for spontaneous cafés, shopping, or extra rest.</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="grid gap-6">
          <Panel>
            <SectionHeader
              eyebrow="Saved places"
              title="Pinned for this trip"
              description="Places already shaping the tone of the itinerary."
            />
            <div className="space-y-4">
              {savedPlaces.length ? (
                savedPlaces.slice(0, 3).map((place) => (
                  <div key={place.id} className="flex gap-4 rounded-[1.5rem] bg-white/[0.04] p-3">
                    <img src={place.image} alt={place.name} className="h-20 w-20 rounded-[1.2rem] object-cover" />
                    <div>
                      <p className="font-semibold text-parchment">{place.name}</p>
                      <p className="mt-1 text-sm text-parchment/[0.58]">{place.group} • {place.neighborhood}</p>
                      <p className="mt-2 text-sm text-parchment/70">{place.description}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-[1.5rem] bg-white/[0.04] p-4 text-sm leading-6 text-parchment/[0.64]">
                  No places saved yet. Start pinning restaurants, cafes, museums, and viewpoints for this trip.
                </div>
              )}
            </div>
          </Panel>

          <Panel>
            <SectionHeader
              eyebrow="Insights"
              title="Smart trip cues"
              description="A few helpful nudges based on bookings, weather, and pacing."
            />
            <div className="space-y-3">
              {insights.length ? (
                insights.map((insight) => (
                  <div key={insight} className="rounded-[1.4rem] border border-gold/20 bg-gold/[0.08] p-4 text-sm leading-6 text-parchment/[0.76]">
                    {insight}
                  </div>
                ))
              ) : (
                <div className="rounded-[1.4rem] border border-gold/20 bg-gold/[0.08] p-4 text-sm leading-6 text-parchment/[0.76]">
                  Insights will appear as soon as you add plans, weather, and bookings to this travel file.
                </div>
              )}
            </div>
          </Panel>
        </div>
      </div>
    </section>
  );
}
