const formatDate = (value, options) =>
  new Intl.DateTimeFormat("en-US", options).format(new Date(value));

export const getTripDays = (trip) => {
  const start = new Date(`${trip.startDate}T00:00:00`);
  const end = new Date(`${trip.endDate}T00:00:00`);
  const days = [];
  let cursor = new Date(start);
  let index = 1;

  while (cursor <= end) {
    days.push({
      day: index,
      date: cursor.toISOString().slice(0, 10),
      weekday: formatDate(cursor, { weekday: "short" }),
      label: formatDate(cursor, { month: "short", day: "numeric" })
    });
    cursor.setDate(cursor.getDate() + 1);
    index += 1;
  }

  return days;
};

export const formatTripRange = (trip) =>
  `${formatDate(trip.startDate, { month: "short", day: "numeric" })} - ${formatDate(
    trip.endDate,
    { month: "short", day: "numeric", year: "numeric" }
  )}`;

export const getCountdown = (trip) => {
  const today = new Date("2026-04-01T00:00:00");
  const departure = new Date(`${trip.startDate}T00:00:00`);
  const diff = Math.ceil((departure.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
};

export const sortByTime = (items) =>
  [...items].sort((a, b) =>
    `${a.date}T${a.time || "00:00"}`.localeCompare(`${b.date}T${b.time || "00:00"}`)
  );

export const groupItineraryByDay = (days, itinerary) =>
  days.map((day) => ({
    ...day,
    items: sortByTime(itinerary.filter((item) => item.date === day.date))
  }));

export const getBudgetSummary = (expenses, totalBudget = 4600) => {
  const planned = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = totalBudget - planned;
  const largest = [...expenses].sort((a, b) => b.amount - a.amount)[0];
  return {
    totalBudget,
    planned,
    remaining,
    percentUsed: Math.round((planned / totalBudget) * 100),
    largestCategory: largest,
    dailyAverage: Math.round(planned / 7)
  };
};

export const getNextBooking = (bookings) =>
  [...bookings]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .find((booking) => new Date(booking.date) >= new Date("2026-04-01T00:00:00"));

export const getWeatherSummary = (weather) => {
  if (!weather.length) {
    return { warmest: null, rainiest: null };
  }

  const warmest = [...weather].sort((a, b) => b.high - a.high)[0];
  const rainiest = [...weather].sort((a, b) => b.rain - a.rain)[0];
  return { warmest, rainiest };
};

export const getInsights = ({ itineraryByDay, expenses, weather }) => {
  if (!itineraryByDay.length) {
    return [];
  }

  const openDay = itineraryByDay
    .map((day) => ({ ...day, openSlots: Math.max(0, 3 - day.items.length) }))
    .sort((a, b) => b.openSlots - a.openSlots)[0];
  const topExpense = [...expenses].sort((a, b) => b.amount - a.amount)[0];
  const rainyDay = [...weather].sort((a, b) => b.rain - a.rain)[0];
  const plannedSpend = expenses.reduce((sum, item) => sum + item.amount, 0);
  const insights = [
    `${openDay.openSlots} open slots remain on Day ${openDay.day}, ideal for a slower neighborhood wander.`
  ];

  if (plannedSpend > 0 && topExpense) {
    insights.push(
      `Most of the budget is currently going to ${topExpense.category.toLowerCase()}, which is keeping the stay experience premium.`
    );
  } else {
    insights.push("Budget categories are still open, so this is a good moment to sketch rough spending limits.");
  }

  if (rainyDay) {
    insights.push(`Rain is most likely on ${formatDate(rainyDay.date, { weekday: "long" })}, so indoor plans are weighted there.`);
  } else {
    insights.push("No forecast is attached yet, so weather-sensitive plans can stay flexible for now.");
  }

  return insights;
};

export const formatMoney = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);

export const formatDateTime = (value) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
