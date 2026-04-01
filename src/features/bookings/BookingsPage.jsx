import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeader } from "../../components/layout/SectionHeader";
import { FilterPill } from "../../components/ui/FilterPill";
import { Panel } from "../../components/ui/Panel";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { formatDateTime } from "../../lib/trip-utils";

const bookingTypes = ["All", "Flight", "Hotel", "Train", "Experience", "Restaurant"];

export function BookingsPage({ bookings }) {
  const [activeType, setActiveType] = useState("All");
  const [expandedId, setExpandedId] = useState(bookings[0]?.id);

  const visible = bookings.filter((booking) => activeType === "All" || booking.type === activeType);

  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Reservations"
        title="Bookings"
        description="Every confirmed reservation, transport detail, and provider reference in one trustworthy surface."
      />

      <div className="flex flex-wrap gap-2">
        {bookingTypes.map((type) => (
          <FilterPill key={type} label={type} active={activeType === type} onClick={() => setActiveType(type)} />
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {visible.length ? (
          visible.map((booking) => {
            const expanded = booking.id === expandedId;
            return (
              <Panel key={booking.id} className="overflow-hidden">
                <button className="w-full text-left" onClick={() => setExpandedId(expanded ? null : booking.id)}>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-parchment/[0.45]">{booking.type}</p>
                      <h3 className="mt-3 font-display text-3xl leading-none text-parchment">{booking.title}</h3>
                      <p className="mt-3 text-sm text-parchment/[0.62]">{booking.provider}</p>
                    </div>
                    <StatusBadge label={booking.status} />
                  </div>
                  <div className="mt-6 grid gap-3 text-sm text-parchment/70 md:grid-cols-3">
                    <div>
                      <p className="text-parchment/40">Time</p>
                      <p className="mt-1 font-semibold text-parchment">{formatDateTime(booking.date)}</p>
                    </div>
                    <div>
                      <p className="text-parchment/40">Location</p>
                      <p className="mt-1 font-semibold text-parchment">{booking.location}</p>
                    </div>
                    <div>
                      <p className="text-parchment/40">Code</p>
                      <p className="mt-1 font-semibold text-parchment">{booking.confirmationCode}</p>
                    </div>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 border-t border-white/10 pt-5">
                        <p className="text-sm leading-6 text-parchment/70">{booking.details}</p>
                        <div className="mt-5 flex gap-3">
                          <button className="rounded-full bg-parchment px-4 py-2 text-sm font-bold text-ink">View details</button>
                          <button className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-parchment/75">
                            Add reminder
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Panel>
            );
          })
        ) : (
          <Panel className="xl:col-span-2">
            <div className="rounded-[1.8rem] border border-dashed border-white/[0.14] bg-white/[0.03] p-8 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">No reservations yet</p>
              <h3 className="mt-4 font-display text-3xl font-bold text-parchment">Your bookings list is still open</h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-parchment/[0.68]">
                Flights, hotels, trains, restaurants, and experiences will appear here once they are added to the trip.
              </p>
            </div>
          </Panel>
        )}
      </div>
    </section>
  );
}
