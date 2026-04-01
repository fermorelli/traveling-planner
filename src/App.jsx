import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AppShell } from "./components/layout/AppShell";
import { Panel } from "./components/ui/Panel";
import { cloneTripTemplate, initialTrips, tripTemplates } from "./data/tripData";
import {
  formatTripRange,
  getBudgetSummary,
  getCountdown,
  getInsights,
  getNextBooking,
  getTripDays,
  groupItineraryByDay
} from "./lib/trip-utils";

const OverviewPage = lazy(() => import("./features/overview/OverviewPage").then((module) => ({ default: module.OverviewPage })));
const ItineraryPage = lazy(() => import("./features/itinerary/ItineraryPage").then((module) => ({ default: module.ItineraryPage })));
const BookingsPage = lazy(() => import("./features/bookings/BookingsPage").then((module) => ({ default: module.BookingsPage })));
const BudgetPage = lazy(() => import("./features/budget/BudgetPage").then((module) => ({ default: module.BudgetPage })));
const PlacesPage = lazy(() => import("./features/places/PlacesPage").then((module) => ({ default: module.PlacesPage })));
const UtilitiesPage = lazy(() => import("./features/utilities/UtilitiesPage").then((module) => ({ default: module.UtilitiesPage })));

const sections = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "bookings", label: "Bookings" },
  { id: "budget", label: "Budget" },
  { id: "places", label: "Saved Places" },
  { id: "utilities", label: "Utilities" }
];

const STORAGE_KEY = "nomad-note-trips";
const STORAGE_SELECTED_KEY = "nomad-note-selected-trip";

function LoadingScreen() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
      <div className="h-[520px] animate-pulse rounded-[2.5rem] bg-white/[0.06]" />
      <div className="grid gap-6">
        <div className="h-[160px] animate-pulse rounded-[2rem] bg-white/[0.06]" />
        <div className="h-[160px] animate-pulse rounded-[2rem] bg-white/[0.06]" />
        <div className="h-[160px] animate-pulse rounded-[2rem] bg-white/[0.06]" />
      </div>
    </div>
  );
}

function AddTripModal({ onClose, onUseTemplate, templates }) {
  const [selectedTemplateId, setSelectedTemplateId] = useState(templates[0]?.trip.id || "");

  const selectedTemplate = templates.find((template) => template.trip.id === selectedTemplateId) || templates[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-5xl rounded-[2rem] border border-white/10 bg-[#1f1b18] p-5 shadow-float">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-parchment/[0.45]">Add a travel file</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-parchment">Pick a destination from the curated list</h2>
          </div>
          <button onClick={onClose} className="rounded-full border border-white/10 px-4 py-2 text-sm text-parchment/[0.72]">
            Close
          </button>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-3">
            {templates.map((template) => {
              const active = template.trip.id === selectedTemplateId;
              return (
                <button
                  key={template.trip.id}
                  onClick={() => setSelectedTemplateId(template.trip.id)}
                  className={`rounded-[1.6rem] border p-4 text-left transition ${
                    active ? "border-gold/40 bg-white/[0.08]" : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.28em] text-parchment/[0.45]">{template.trip.status}</p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-parchment">{template.trip.destination}</h3>
                  <p className="mt-2 text-sm text-parchment/[0.65]">{template.trip.summary}</p>
                </button>
              );
            })}
          </div>

          <Panel className="overflow-hidden p-0">
            <img src={selectedTemplate.trip.coverImage} alt={selectedTemplate.trip.destination} className="h-56 w-full object-cover" />
            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-parchment/[0.45]">Curated sample</p>
              <h3 className="mt-3 font-display text-4xl font-bold text-parchment">{selectedTemplate.trip.destination}</h3>
              <p className="mt-3 text-sm leading-6 text-parchment/[0.7]">{selectedTemplate.trip.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {selectedTemplate.trip.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 px-3 py-2 text-xs uppercase tracking-[0.2em] text-parchment/[0.68]">
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => onUseTemplate(selectedTemplate)}
                className="mt-6 rounded-full bg-parchment px-5 py-3 text-sm font-bold text-ink"
              >
                Add selected trip
              </button>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [showAddTripModal, setShowAddTripModal] = useState(false);
  const [trips, setTrips] = useState(() => {
    if (typeof window === "undefined") {
      return initialTrips;
    }

    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialTrips;
  });
  const [selectedTripId, setSelectedTripId] = useState(() => {
    if (typeof window === "undefined") {
      return initialTrips[0]?.trip.id || null;
    }

    return window.localStorage.getItem(STORAGE_SELECTED_KEY) || initialTrips[0]?.trip.id || null;
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  }, [trips]);

  useEffect(() => {
    if (selectedTripId) {
      window.localStorage.setItem(STORAGE_SELECTED_KEY, selectedTripId);
    } else {
      window.localStorage.removeItem(STORAGE_SELECTED_KEY);
    }
  }, [selectedTripId]);

  useEffect(() => {
    if (!trips.length) {
      setSelectedTripId(null);
      return;
    }

    if (!trips.some((entry) => entry.trip.id === selectedTripId)) {
      setSelectedTripId(trips[0].trip.id);
    }
  }, [selectedTripId, trips]);

  const currentTrip = useMemo(
    () => trips.find((entry) => entry.trip.id === selectedTripId) || trips[0] || null,
    [selectedTripId, trips]
  );
  const tripDays = useMemo(() => (currentTrip ? getTripDays(currentTrip.trip) : []), [currentTrip]);
  const itineraryByDay = useMemo(
    () => (currentTrip ? groupItineraryByDay(tripDays, currentTrip.itinerary) : []),
    [currentTrip, tripDays]
  );
  const budget = useMemo(() => (currentTrip ? getBudgetSummary(currentTrip.expenses) : null), [currentTrip]);
  const nextBooking = useMemo(() => (currentTrip ? getNextBooking(currentTrip.bookings) : null), [currentTrip]);
  const insights = useMemo(
    () => (currentTrip ? getInsights({ itineraryByDay, expenses: currentTrip.expenses, weather: currentTrip.weather }) : []),
    [currentTrip, itineraryByDay]
  );

  const addTemplateTrip = (template) => {
    const sameTemplateCount = trips.filter((entry) => entry.trip.destination === template.trip.destination).length;
    const newTrip = cloneTripTemplate(template, sameTemplateCount);
    setTrips((current) => [...current, newTrip]);
    setSelectedTripId(newTrip.trip.id);
    setActiveSection("overview");
    setShowAddTripModal(false);
  };

  const deleteTrip = (tripId) => {
    setTrips((current) => {
      const nextTrips = current.filter((entry) => entry.trip.id !== tripId);
      const deletedSelected = tripId === selectedTripId;
      if (deletedSelected) {
        setSelectedTripId(nextTrips[0]?.trip.id || null);
      }
      return nextTrips;
    });
  };

  const page = currentTrip
    ? {
        overview: (
          <OverviewPage
            trip={currentTrip.trip}
            countdown={getCountdown(currentTrip.trip)}
            dateRange={formatTripRange(currentTrip.trip)}
            budget={budget}
            nextBooking={nextBooking}
            weather={currentTrip.weather}
            insights={insights}
            itineraryByDay={itineraryByDay}
            savedPlaces={currentTrip.places}
          />
        ),
        itinerary: <ItineraryPage itineraryByDay={itineraryByDay} />,
        bookings: <BookingsPage bookings={currentTrip.bookings} />,
        budget: <BudgetPage expenses={currentTrip.expenses} budget={budget} />,
        places: <PlacesPage places={currentTrip.places} />,
        utilities: <UtilitiesPage utilities={currentTrip.utilities} weather={currentTrip.weather} trip={currentTrip.trip} />
      }[activeSection]
    : null;

  return (
    <AppShell sections={sections} activeSection={activeSection} onChange={setActiveSection}>
      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_auto]">
        <Panel className="bg-gradient-to-r from-clay/[0.14] via-transparent to-sage/[0.12]">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-parchment/[0.45]">Trip library</p>
              <p className="mt-2 text-sm leading-6 text-parchment/[0.74]">
                The planner now supports multiple trips. You can switch active journeys, add another full sample trip, or
                remove the current one without affecting the rest of the dashboard shell.
              </p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowAddTripModal(true)} className="rounded-full bg-parchment px-4 py-2 text-sm font-bold text-ink">
                Add trip
              </button>
              {currentTrip && (
                <button
                  onClick={() => deleteTrip(currentTrip.trip.id)}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-parchment/75"
                >
                  Delete current
                </button>
              )}
            </div>
          </div>
        </Panel>
      </div>

      <div className="mb-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {trips.map((entry) => {
          const active = entry.trip.id === currentTrip?.trip.id;
          return (
            <button
              key={entry.trip.id}
              onClick={() => setSelectedTripId(entry.trip.id)}
              className={`rounded-[1.8rem] border p-4 text-left transition ${
                active
                  ? "border-gold/40 bg-white/[0.08] shadow-soft"
                  : "border-white/[0.08] bg-white/[0.03] hover:border-white/[0.18] hover:bg-white/[0.05]"
              }`}
            >
              <p className="text-[10px] uppercase tracking-[0.34em] text-parchment/[0.42]">{entry.trip.status}</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-parchment">{entry.trip.destination}</h2>
              <p className="mt-2 text-sm text-parchment/[0.62]">{formatTripRange(entry.trip)}</p>
              <p className="mt-4 text-sm leading-6 text-parchment/[0.68]">{entry.trip.summary}</p>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection + String(loading)}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.3 }}
        >
          {loading ? (
            <LoadingScreen />
          ) : currentTrip ? (
            <Suspense fallback={<LoadingScreen />}>
              {page}
            </Suspense>
          ) : (
            <Panel className="py-12 text-center">
              <p className="text-xs uppercase tracking-[0.34em] text-parchment/[0.45]">No trips yet</p>
              <h2 className="mt-4 font-display text-4xl font-bold text-parchment">Start a new travel file</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-parchment/[0.68]">
                Add a trip to repopulate the planner with a complete destination scenario and switch between journeys from here.
              </p>
              <button onClick={() => setShowAddTripModal(true)} className="mt-6 rounded-full bg-parchment px-5 py-3 text-sm font-bold text-ink">
                Add first trip
              </button>
            </Panel>
          )}
        </motion.div>
      </AnimatePresence>
      {showAddTripModal && (
        <AddTripModal
          onClose={() => setShowAddTripModal(false)}
          onUseTemplate={addTemplateTrip}
          templates={tripTemplates}
        />
      )}
    </AppShell>
  );
}
