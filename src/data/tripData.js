const kyotoTrip = {
  trip: {
    id: "kyoto-spring-escape",
    name: "Kyoto Spring Escape",
    destination: "Kyoto, Japan",
    country: "Japan",
    status: "Partially Booked",
    startDate: "2026-04-14",
    endDate: "2026-04-20",
    travelers: 2,
    homeCurrency: "USD",
    localCurrency: "JPY",
    coverImage:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1600&q=80",
    summary:
      "A seven-day spring itinerary shaped around temple mornings, quiet tea houses, design-forward stays, and unhurried evenings in Kyoto's lantern-lit neighborhoods.",
    hotelBase: "Mitsui Garden Hotel Kyoto Shinmachi Bettei",
    tags: ["Cherry blossom season", "Design hotel", "Slow travel"]
  },
  weather: [
    { date: "2026-04-14", label: "Tue", condition: "Partly Cloudy", high: 68, low: 52, rain: 10 },
    { date: "2026-04-15", label: "Wed", condition: "Sunny", high: 71, low: 54, rain: 0 },
    { date: "2026-04-16", label: "Thu", condition: "Light Rain", high: 64, low: 50, rain: 65 },
    { date: "2026-04-17", label: "Fri", condition: "Cloudy", high: 66, low: 51, rain: 25 },
    { date: "2026-04-18", label: "Sat", condition: "Sunny", high: 69, low: 53, rain: 5 },
    { date: "2026-04-19", label: "Sun", condition: "Clear", high: 72, low: 55, rain: 0 },
    { date: "2026-04-20", label: "Mon", condition: "Sunny", high: 70, low: 56, rain: 5 }
  ],
  bookings: [
    {
      id: "flight-outbound",
      type: "Flight",
      title: "Los Angeles to Osaka (KIX)",
      provider: "Japan Airlines",
      date: "2026-04-13T22:10:00",
      location: "LAX Terminal B",
      confirmationCode: "JL4K92",
      status: "Confirmed",
      details: "Direct overnight flight, premium economy seats 20A and 20B."
    },
    {
      id: "hotel-stay",
      type: "Hotel",
      title: "Mitsui Garden Hotel Kyoto Shinmachi Bettei",
      provider: "Booking.com",
      date: "2026-04-14T15:00:00",
      location: "Nakagyo Ward, Kyoto",
      confirmationCode: "BK98Q2",
      status: "Confirmed",
      details: "Garden view superior twin with breakfast included for 6 nights."
    },
    {
      id: "tea-ceremony",
      type: "Experience",
      title: "Private Tea Ceremony in Gion",
      provider: "Wabunka",
      date: "2026-04-16T16:00:00",
      location: "Gion District",
      confirmationCode: "WB1127",
      status: "Reserved",
      details: "Traditional host-led tea ritual with seasonal wagashi tasting."
    },
    {
      id: "kaiseki-dinner",
      type: "Restaurant",
      title: "Kaiseki Dinner at Gion Sasaki",
      provider: "TableCheck",
      date: "2026-04-18T19:30:00",
      location: "Shimogyo Ward, Kyoto",
      confirmationCode: "TC7781",
      status: "Pending Deposit",
      details: "Counter seating for 2. Deposit required within 48 hours."
    },
    {
      id: "return-train",
      type: "Train",
      title: "Haruka Express to Kansai Airport",
      provider: "JR West",
      date: "2026-04-20T10:18:00",
      location: "Kyoto Station",
      confirmationCode: "JR45A8",
      status: "Confirmed",
      details: "Reserved seats in Car 4 for airport transfer."
    }
  ],
  itinerary: [
    {
      id: "day1-arrival",
      day: 1,
      date: "2026-04-14",
      time: "15:30",
      category: "hotel",
      title: "Hotel check-in and onsen reset",
      location: "Mitsui Garden Hotel Kyoto Shinmachi Bettei",
      notes: "Take it slow after arrival. Reserve the private bath on arrival.",
      status: "booked"
    },
    {
      id: "day1-dinner",
      day: 1,
      date: "2026-04-14",
      time: "19:00",
      category: "food",
      title: "Izakaya dinner at Giro Giro Hitoshina",
      location: "Kiyamachi",
      notes: "Seasonal tasting menu, short riverside walk afterward.",
      status: "planned"
    },
    {
      id: "day2-market",
      day: 2,
      date: "2026-04-15",
      time: "09:00",
      category: "sightseeing",
      title: "Nishiki Market breakfast crawl",
      location: "Downtown Kyoto",
      notes: "Tamago skewers, soy milk donuts, and matcha mochi stop.",
      status: "planned"
    },
    {
      id: "day2-temple",
      day: 2,
      date: "2026-04-15",
      time: "11:00",
      category: "experience",
      title: "Kiyomizu-dera and Sannenzaka walk",
      location: "Higashiyama",
      notes: "Aim for the quieter side streets after the main terrace.",
      status: "planned"
    },
    {
      id: "day2-evening",
      day: 2,
      date: "2026-04-15",
      time: "18:30",
      category: "food",
      title: "Cocktails and yakitori in Pontocho",
      location: "Pontocho Alley",
      notes: "Sunset slot before dinner. Good low-light photo stop.",
      status: "planned"
    },
    {
      id: "day3-garden",
      day: 3,
      date: "2026-04-16",
      time: "08:30",
      category: "sightseeing",
      title: "Moss garden morning at Saiho-ji",
      location: "Western Kyoto",
      notes: "Rain plan still works well here. Carry light layers.",
      status: "tentative"
    },
    {
      id: "day3-tea",
      day: 3,
      date: "2026-04-16",
      time: "16:00",
      category: "experience",
      title: "Private tea ceremony",
      location: "Gion",
      notes: "Arrive 10 minutes early. Reservation confirmed.",
      status: "booked"
    },
    {
      id: "day4-arashiyama",
      day: 4,
      date: "2026-04-17",
      time: "07:15",
      category: "sightseeing",
      title: "Arashiyama bamboo grove at sunrise",
      location: "Arashiyama",
      notes: "Go early before tour buses. Pair with nearby coffee stop.",
      status: "planned"
    },
    {
      id: "day4-lunch",
      day: 4,
      date: "2026-04-17",
      time: "12:30",
      category: "food",
      title: "Tofu lunch at Shoraian",
      location: "Arashiyama",
      notes: "Scenic riverside meal. Request a window table.",
      status: "tentative"
    },
    {
      id: "day5-atelier",
      day: 5,
      date: "2026-04-18",
      time: "10:00",
      category: "shopping",
      title: "Design shops and ceramics trail",
      location: "Okazaki + Teramachi",
      notes: "Focus on handmade tableware and stationery.",
      status: "planned"
    },
    {
      id: "day5-dinner",
      day: 5,
      date: "2026-04-18",
      time: "19:30",
      category: "food",
      title: "Kaiseki dinner at Gion Sasaki",
      location: "Gion",
      notes: "Deposit still outstanding. Outfit planned.",
      status: "booked"
    },
    {
      id: "day6-fushimi",
      day: 6,
      date: "2026-04-19",
      time: "08:00",
      category: "sightseeing",
      title: "Fushimi Inari early hike",
      location: "Fushimi Ward",
      notes: "Go before 9 AM. Pack water and a small towel.",
      status: "planned"
    },
    {
      id: "day6-spa",
      day: 6,
      date: "2026-04-19",
      time: "17:00",
      category: "experience",
      title: "Restorative spa session",
      location: "Suiran Spa",
      notes: "Open block before dinner if energy is low.",
      status: "tentative"
    }
  ],
  expenses: [
    { id: "stay", category: "Stay", amount: 1480, color: "#C5A15A" },
    { id: "transport", category: "Transport", amount: 860, color: "#7B8B6F" },
    { id: "food", category: "Food", amount: 620, color: "#B76E52" },
    { id: "activities", category: "Activities", amount: 410, color: "#D2A69B" },
    { id: "shopping", category: "Shopping", amount: 300, color: "#4C5A45" },
    { id: "misc", category: "Misc", amount: 180, color: "#9B8871" }
  ],
  places: [
    {
      id: "place-1",
      name: "K36 Rooftop",
      category: "Evening",
      neighborhood: "Higashiyama",
      rating: 4.8,
      group: "Good for evening",
      description: "Rooftop cocktails with a direct view of Yasaka Pagoda.",
      image:
        "https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "place-2",
      name: "Weekenders Coffee",
      category: "Cafe",
      neighborhood: "Nakagyo",
      rating: 4.7,
      group: "Near hotel",
      description: "Tiny alley coffee bar with meticulous espresso and calm mornings.",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "place-3",
      name: "Kyoto City KYOCERA Museum of Art",
      category: "Museum",
      neighborhood: "Okazaki",
      rating: 4.6,
      group: "Must-see",
      description: "A mix of modern exhibitions and elegant early 20th-century architecture.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "place-4",
      name: "Kichi Kichi Omurice",
      category: "Restaurant",
      neighborhood: "Nakagyo",
      rating: 4.5,
      group: "Need reservation",
      description: "Beloved theatrical omurice spot with impossible-to-ignore energy.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "place-5",
      name: "Philosopher's Path",
      category: "Walk",
      neighborhood: "Sakyo",
      rating: 4.9,
      group: "Must-see",
      description: "Cherry blossom canal walk best enjoyed early with coffee in hand.",
      image:
        "https://images.unsplash.com/photo-1526481280695-3c4691f8f3a1?auto=format&fit=crop&w=900&q=80"
    }
  ],
  utilities: {
    conversionRate: 151.8,
    localTime: "2026-04-15T20:40:00+09:00",
    packingChecklist: [
      { label: "Passport + rail pass docs", packed: true },
      { label: "Light trench and compact umbrella", packed: true },
      { label: "Universal adapter", packed: false },
      { label: "Comfortable walking shoes", packed: true },
      { label: "Pocket Wi-Fi pickup voucher", packed: false }
    ],
    notes: [
      "Forward luggage to hotel if arrival feels tight.",
      "Keep one slower afternoon open for cafe wandering."
    ],
    emergency: {
      embassy: "U.S. Consulate General Osaka-Kobe",
      number: "+81-6-6315-5900",
      address: "2-11-5 Nishitenma, Kita-ku, Osaka"
    }
  }
};

const lisbonTrip = {
  trip: {
    id: "lisbon-golden-hour-week",
    name: "Lisbon Golden Hour Week",
    destination: "Lisbon, Portugal",
    country: "Portugal",
    status: "Planning",
    startDate: "2026-05-06",
    endDate: "2026-05-12",
    travelers: 2,
    homeCurrency: "USD",
    localCurrency: "EUR",
    coverImage:
      "https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1600&q=80",
    summary:
      "A warm-weather Lisbon week built around tiled streets, tram rides, seafood lunches, design shops, and sunset terraces over the Tagus.",
    hotelBase: "Memmo Alfama Hotel",
    tags: ["City break", "Food-heavy", "Golden hour walks"]
  },
  weather: [
    { date: "2026-05-06", label: "Wed", condition: "Sunny", high: 75, low: 59, rain: 0 },
    { date: "2026-05-07", label: "Thu", condition: "Sunny", high: 77, low: 58, rain: 0 },
    { date: "2026-05-08", label: "Fri", condition: "Windy", high: 72, low: 57, rain: 5 },
    { date: "2026-05-09", label: "Sat", condition: "Clear", high: 76, low: 60, rain: 0 },
    { date: "2026-05-10", label: "Sun", condition: "Partly Cloudy", high: 74, low: 58, rain: 10 },
    { date: "2026-05-11", label: "Mon", condition: "Sunny", high: 78, low: 61, rain: 0 },
    { date: "2026-05-12", label: "Tue", condition: "Sunny", high: 73, low: 57, rain: 0 }
  ],
  bookings: [
    {
      id: "lisbon-flight",
      type: "Flight",
      title: "New York to Lisbon",
      provider: "TAP Air Portugal",
      date: "2026-05-05T20:45:00",
      location: "JFK Terminal 1",
      confirmationCode: "TP91LM",
      status: "Confirmed",
      details: "Overnight nonstop to LIS with one checked bag included."
    },
    {
      id: "lisbon-hotel",
      type: "Hotel",
      title: "Memmo Alfama Hotel",
      provider: "Tablet Hotels",
      date: "2026-05-06T15:00:00",
      location: "Alfama, Lisbon",
      confirmationCode: "MM2048",
      status: "Confirmed",
      details: "Terrace room with breakfast and late checkout."
    },
    {
      id: "lisbon-dinner",
      type: "Restaurant",
      title: "Dinner at Prado",
      provider: "SevenRooms",
      date: "2026-05-08T20:30:00",
      location: "Baixa, Lisbon",
      confirmationCode: "SR420A",
      status: "Reserved",
      details: "Produce-driven dinner reservation for two."
    }
  ],
  itinerary: [
    {
      id: "lisbon-day1",
      day: 1,
      date: "2026-05-06",
      time: "16:00",
      category: "hotel",
      title: "Check in and rooftop reset",
      location: "Memmo Alfama Hotel",
      notes: "Slow arrival afternoon with a poolside drink.",
      status: "booked"
    },
    {
      id: "lisbon-day2",
      day: 2,
      date: "2026-05-07",
      time: "10:00",
      category: "sightseeing",
      title: "Alfama lanes and miradouros walk",
      location: "Alfama",
      notes: "Keep the route loose and stop for espresso often.",
      status: "planned"
    },
    {
      id: "lisbon-day3",
      day: 3,
      date: "2026-05-08",
      time: "13:00",
      category: "food",
      title: "Seafood lunch at Cervejaria Ramiro",
      location: "Intendente",
      notes: "Go hungry. Add nearby wine bar after lunch.",
      status: "planned"
    },
    {
      id: "lisbon-day4",
      day: 4,
      date: "2026-05-09",
      time: "11:30",
      category: "experience",
      title: "Day trip rail ride to Cascais",
      location: "Cais do Sodre",
      notes: "Beach, late lunch, and return by golden hour.",
      status: "tentative"
    },
    {
      id: "lisbon-day5",
      day: 5,
      date: "2026-05-10",
      time: "18:45",
      category: "food",
      title: "Sunset drinks at Park Rooftop",
      location: "Bairro Alto",
      notes: "Aim for a table before the main crowd.",
      status: "planned"
    }
  ],
  expenses: [
    { id: "stay", category: "Stay", amount: 1320, color: "#C5A15A" },
    { id: "transport", category: "Transport", amount: 720, color: "#7B8B6F" },
    { id: "food", category: "Food", amount: 740, color: "#B76E52" },
    { id: "activities", category: "Activities", amount: 260, color: "#D2A69B" },
    { id: "shopping", category: "Shopping", amount: 240, color: "#4C5A45" },
    { id: "misc", category: "Misc", amount: 140, color: "#9B8871" }
  ],
  places: [
    {
      id: "lisbon-place-1",
      name: "Prado",
      category: "Restaurant",
      neighborhood: "Baixa",
      rating: 4.8,
      group: "Must-book",
      description: "Seasonal Lisbon restaurant with a sharp but relaxed dining room.",
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "lisbon-place-2",
      name: "The Feeting Room",
      category: "Shopping",
      neighborhood: "Chiado",
      rating: 4.6,
      group: "Design stop",
      description: "Well-edited fashion and sneaker concept store.",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "lisbon-place-3",
      name: "Miradouro de Santa Luzia",
      category: "Walk",
      neighborhood: "Alfama",
      rating: 4.9,
      group: "Golden hour",
      description: "One of the best overlook points for tiled roofs and river light.",
      image:
        "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=900&q=80"
    }
  ],
  utilities: {
    conversionRate: 0.93,
    localTime: "2026-05-07T19:15:00+01:00",
    packingChecklist: [
      { label: "Passport and hotel confirmations", packed: true },
      { label: "Comfortable walking shoes", packed: true },
      { label: "Linen layers for evenings", packed: false },
      { label: "Portable charger", packed: true },
      { label: "Swimwear for Cascais", packed: false }
    ],
    notes: [
      "Leave room for unplanned wine bars.",
      "Book tram-heavy days earlier before hills get tiring."
    ],
    emergency: {
      embassy: "U.S. Embassy Lisbon",
      number: "+351-21-727-3300",
      address: "Avenida das Forcas Armadas, Lisbon"
    }
  }
};

const tokyoTrip = {
  trip: {
    id: "tokyo-night-lines",
    name: "Tokyo Night Lines",
    destination: "Tokyo, Japan",
    country: "Japan",
    status: "Ready",
    startDate: "2026-06-03",
    endDate: "2026-06-09",
    travelers: 2,
    homeCurrency: "USD",
    localCurrency: "JPY",
    coverImage:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1600&q=80",
    summary:
      "A design-forward Tokyo week balancing late-night neighborhoods, immaculate coffee counters, museum mornings, and efficient city logistics.",
    hotelBase: "Trunk Hotel Yoyogi Park",
    tags: ["City intensity", "Night dining", "Design stays"]
  },
  weather: [
    { date: "2026-06-03", label: "Wed", condition: "Cloudy", high: 78, low: 64, rain: 20 },
    { date: "2026-06-04", label: "Thu", condition: "Clear", high: 80, low: 65, rain: 5 },
    { date: "2026-06-05", label: "Fri", condition: "Sunny", high: 82, low: 67, rain: 0 },
    { date: "2026-06-06", label: "Sat", condition: "Partly Cloudy", high: 79, low: 66, rain: 15 },
    { date: "2026-06-07", label: "Sun", condition: "Sunny", high: 81, low: 68, rain: 0 },
    { date: "2026-06-08", label: "Mon", condition: "Light Rain", high: 75, low: 65, rain: 45 },
    { date: "2026-06-09", label: "Tue", condition: "Cloudy", high: 76, low: 64, rain: 25 }
  ],
  bookings: [
    {
      id: "tokyo-flight",
      type: "Flight",
      title: "San Francisco to Tokyo Haneda",
      provider: "ANA",
      date: "2026-06-02T23:55:00",
      location: "SFO International",
      confirmationCode: "NH443K",
      status: "Confirmed",
      details: "Nonstop overnight flight with arrival in Haneda the following evening."
    },
    {
      id: "tokyo-hotel",
      type: "Hotel",
      title: "Trunk Hotel Yoyogi Park",
      provider: "Mr & Mrs Smith",
      date: "2026-06-03T15:00:00",
      location: "Shibuya, Tokyo",
      confirmationCode: "TR9281",
      status: "Confirmed",
      details: "Corner room with breakfast and late checkout on final day."
    },
    {
      id: "tokyo-omakase",
      type: "Restaurant",
      title: "Omakase counter in Ginza",
      provider: "Omakase",
      date: "2026-06-06T20:00:00",
      location: "Ginza",
      confirmationCode: "OM1189",
      status: "Reserved",
      details: "Seasonal sushi omakase for two with beverage pairing."
    }
  ],
  itinerary: [
    {
      id: "tokyo-day1",
      day: 1,
      date: "2026-06-03",
      time: "16:30",
      category: "hotel",
      title: "Check in and Yoyogi Park reset",
      location: "Shibuya",
      notes: "Soft arrival with a walk before dinner.",
      status: "booked"
    },
    {
      id: "tokyo-day2",
      day: 2,
      date: "2026-06-04",
      time: "09:30",
      category: "sightseeing",
      title: "Nezu Museum and Omotesando design walk",
      location: "Aoyama",
      notes: "Museum first, then architecture and espresso stops.",
      status: "planned"
    },
    {
      id: "tokyo-day3",
      day: 3,
      date: "2026-06-05",
      time: "18:30",
      category: "food",
      title: "Shinjuku dinner crawl",
      location: "Shinjuku",
      notes: "Yakitori, cocktail bar, and late dessert window.",
      status: "planned"
    }
  ],
  expenses: [
    { id: "stay", category: "Stay", amount: 1680, color: "#C5A15A" },
    { id: "transport", category: "Transport", amount: 940, color: "#7B8B6F" },
    { id: "food", category: "Food", amount: 760, color: "#B76E52" },
    { id: "activities", category: "Activities", amount: 390, color: "#D2A69B" },
    { id: "shopping", category: "Shopping", amount: 340, color: "#4C5A45" },
    { id: "misc", category: "Misc", amount: 190, color: "#9B8871" }
  ],
  places: [
    {
      id: "tokyo-place-1",
      name: "Koffee Mameya",
      category: "Cafe",
      neighborhood: "Omotesando",
      rating: 4.8,
      group: "Morning stop",
      description: "Precision coffee service in a quiet, minimalist space.",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "tokyo-place-2",
      name: "teamLab Borderless",
      category: "Museum",
      neighborhood: "Azabudai Hills",
      rating: 4.6,
      group: "Book ahead",
      description: "Immersive digital art experience with strong visual payoff.",
      image:
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80"
    }
  ],
  utilities: {
    conversionRate: 151.8,
    localTime: "2026-06-04T21:10:00+09:00",
    packingChecklist: [
      { label: "Passport and eSIM setup", packed: true },
      { label: "Lightweight layers", packed: true },
      { label: "Suica setup", packed: false },
      { label: "Comfortable shoes", packed: true }
    ],
    notes: ["Keep one night unscheduled for spontaneous bars.", "Reserve museum tickets before the weekend."],
    emergency: {
      embassy: "U.S. Embassy Tokyo",
      number: "+81-3-3224-5000",
      address: "1-10-5 Akasaka, Minato City, Tokyo"
    }
  }
};

const romeTrip = {
  trip: {
    id: "rome-stone-and-supper",
    name: "Rome Stone and Supper",
    destination: "Rome, Italy",
    country: "Italy",
    status: "Partially Booked",
    startDate: "2026-09-12",
    endDate: "2026-09-18",
    travelers: 2,
    homeCurrency: "USD",
    localCurrency: "EUR",
    coverImage:
      "https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1600&q=80",
    summary:
      "A late-summer Rome plan built around long lunches, ancient sites at opening time, and unhurried evening dinners across Trastevere and Centro Storico.",
    hotelBase: "Chapter Roma",
    tags: ["History", "Food trip", "Walkable core"]
  },
  weather: [
    { date: "2026-09-12", label: "Sat", condition: "Sunny", high: 83, low: 65, rain: 0 },
    { date: "2026-09-13", label: "Sun", condition: "Sunny", high: 84, low: 66, rain: 0 },
    { date: "2026-09-14", label: "Mon", condition: "Clear", high: 82, low: 64, rain: 0 },
    { date: "2026-09-15", label: "Tue", condition: "Partly Cloudy", high: 80, low: 63, rain: 10 },
    { date: "2026-09-16", label: "Wed", condition: "Sunny", high: 81, low: 62, rain: 0 },
    { date: "2026-09-17", label: "Thu", condition: "Cloudy", high: 79, low: 61, rain: 15 },
    { date: "2026-09-18", label: "Fri", condition: "Sunny", high: 78, low: 60, rain: 5 }
  ],
  bookings: [
    {
      id: "rome-flight",
      type: "Flight",
      title: "Chicago to Rome Fiumicino",
      provider: "ITA Airways",
      date: "2026-09-11T18:20:00",
      location: "ORD Terminal 5",
      confirmationCode: "AZ410Q",
      status: "Confirmed",
      details: "Overnight flight with morning arrival into Rome."
    },
    {
      id: "rome-hotel",
      type: "Hotel",
      title: "Chapter Roma",
      provider: "Booking.com",
      date: "2026-09-12T15:00:00",
      location: "Regola, Rome",
      confirmationCode: "CR7722",
      status: "Confirmed",
      details: "Deluxe room near Campo de' Fiori."
    }
  ],
  itinerary: [
    {
      id: "rome-day1",
      day: 1,
      date: "2026-09-12",
      time: "17:30",
      category: "food",
      title: "First aperitivo near Campo de' Fiori",
      location: "Centro Storico",
      notes: "Ease into the city before a long dinner.",
      status: "planned"
    },
    {
      id: "rome-day2",
      day: 2,
      date: "2026-09-13",
      time: "08:15",
      category: "sightseeing",
      title: "Colosseum and Roman Forum early entry",
      location: "Parco Colosseo",
      notes: "Go first thing before midday heat.",
      status: "booked"
    },
    {
      id: "rome-day3",
      day: 3,
      date: "2026-09-14",
      time: "20:15",
      category: "food",
      title: "Dinner in Trastevere",
      location: "Trastevere",
      notes: "Keep room for post-dinner gelato.",
      status: "planned"
    }
  ],
  expenses: [
    { id: "stay", category: "Stay", amount: 1420, color: "#C5A15A" },
    { id: "transport", category: "Transport", amount: 810, color: "#7B8B6F" },
    { id: "food", category: "Food", amount: 700, color: "#B76E52" },
    { id: "activities", category: "Activities", amount: 330, color: "#D2A69B" },
    { id: "shopping", category: "Shopping", amount: 210, color: "#4C5A45" },
    { id: "misc", category: "Misc", amount: 140, color: "#9B8871" }
  ],
  places: [
    {
      id: "rome-place-1",
      name: "Roscioli",
      category: "Restaurant",
      neighborhood: "Centro Storico",
      rating: 4.8,
      group: "Must-book",
      description: "One of the easiest anchor reservations for a Rome food trip.",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "rome-place-2",
      name: "Villa Borghese morning walk",
      category: "Walk",
      neighborhood: "Pinciano",
      rating: 4.7,
      group: "Slow morning",
      description: "Green reset between heavier city days.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
    }
  ],
  utilities: {
    conversionRate: 0.93,
    localTime: "2026-09-13T20:25:00+02:00",
    packingChecklist: [
      { label: "Museum confirmations", packed: true },
      { label: "Linen shirts", packed: true },
      { label: "Comfortable sandals", packed: false }
    ],
    notes: ["Keep one lunch open for a spontaneous trattoria.", "Book major sites in morning slots."],
    emergency: {
      embassy: "U.S. Embassy Rome",
      number: "+39-06-4674-1",
      address: "Via V. Veneto 121, Rome"
    }
  }
};

const mexicoCityTrip = {
  trip: {
    id: "mexico-city-weekend-notes",
    name: "Mexico City Weekend Notes",
    destination: "Mexico City, Mexico",
    country: "Mexico",
    status: "Planning",
    startDate: "2026-10-08",
    endDate: "2026-10-13",
    travelers: 2,
    homeCurrency: "USD",
    localCurrency: "MXN",
    coverImage:
      "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=1600&q=80",
    summary:
      "A long-weekend Mexico City planner centered on Roma and Condesa, market lunches, modern art, and late dinners with strong neighborhood pacing.",
    hotelBase: "La Valise Mexico City",
    tags: ["Weekend city trip", "Great food", "Neighborhood pace"]
  },
  weather: [
    { date: "2026-10-08", label: "Thu", condition: "Partly Cloudy", high: 72, low: 53, rain: 15 },
    { date: "2026-10-09", label: "Fri", condition: "Sunny", high: 74, low: 52, rain: 5 },
    { date: "2026-10-10", label: "Sat", condition: "Cloudy", high: 70, low: 51, rain: 20 },
    { date: "2026-10-11", label: "Sun", condition: "Sunny", high: 73, low: 52, rain: 0 },
    { date: "2026-10-12", label: "Mon", condition: "Light Rain", high: 68, low: 50, rain: 45 },
    { date: "2026-10-13", label: "Tue", condition: "Cloudy", high: 69, low: 49, rain: 20 }
  ],
  bookings: [
    {
      id: "cdmx-flight",
      type: "Flight",
      title: "Austin to Mexico City",
      provider: "Aeromexico",
      date: "2026-10-08T09:40:00",
      location: "AUS",
      confirmationCode: "AM773K",
      status: "Confirmed",
      details: "Morning nonstop arriving before lunch."
    },
    {
      id: "cdmx-hotel",
      type: "Hotel",
      title: "La Valise Mexico City",
      provider: "Tablet Hotels",
      date: "2026-10-08T15:00:00",
      location: "Roma Norte",
      confirmationCode: "LV0091",
      status: "Reserved",
      details: "Suite stay centered around Roma and Condesa."
    }
  ],
  itinerary: [
    {
      id: "cdmx-day1",
      day: 1,
      date: "2026-10-08",
      time: "14:00",
      category: "food",
      title: "Late lunch in Roma Norte",
      location: "Roma Norte",
      notes: "Soft first meal after arrival and hotel check-in.",
      status: "planned"
    },
    {
      id: "cdmx-day2",
      day: 2,
      date: "2026-10-09",
      time: "11:00",
      category: "sightseeing",
      title: "Museo Frida Kahlo and Coyoacan walk",
      location: "Coyoacan",
      notes: "Book museum slot in advance.",
      status: "tentative"
    },
    {
      id: "cdmx-day3",
      day: 3,
      date: "2026-10-10",
      time: "20:30",
      category: "food",
      title: "Tasting menu dinner",
      location: "Polanco",
      notes: "Keep this night for the standout meal of the trip.",
      status: "planned"
    }
  ],
  expenses: [
    { id: "stay", category: "Stay", amount: 1180, color: "#C5A15A" },
    { id: "transport", category: "Transport", amount: 620, color: "#7B8B6F" },
    { id: "food", category: "Food", amount: 690, color: "#B76E52" },
    { id: "activities", category: "Activities", amount: 240, color: "#D2A69B" },
    { id: "shopping", category: "Shopping", amount: 190, color: "#4C5A45" },
    { id: "misc", category: "Misc", amount: 130, color: "#9B8871" }
  ],
  places: [
    {
      id: "cdmx-place-1",
      name: "Rosetta",
      category: "Restaurant",
      neighborhood: "Roma Norte",
      rating: 4.7,
      group: "Must-book",
      description: "A strong anchor reservation for the neighborhood-heavy version of the trip.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "cdmx-place-2",
      name: "LagoAlgo",
      category: "Museum",
      neighborhood: "Chapultepec",
      rating: 4.6,
      group: "Flexible day",
      description: "Art and architecture stop that works well on a lighter afternoon.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
    }
  ],
  utilities: {
    conversionRate: 16.9,
    localTime: "2026-10-09T18:50:00-06:00",
    packingChecklist: [
      { label: "Passport", packed: true },
      { label: "Light jacket for evenings", packed: true },
      { label: "Restaurant shortlist", packed: false }
    ],
    notes: ["Bias the trip toward Roma, Condesa, and one museum-heavy day.", "Leave room for tacos after dinner."],
    emergency: {
      embassy: "U.S. Embassy Mexico City",
      number: "+52-55-8526-2561",
      address: "Paseo de la Reforma 305, Mexico City"
    }
  }
};

const formatDayLabel = (date, options) => new Intl.DateTimeFormat("en-US", options).format(new Date(date));

const getDatesInRange = (startDate, endDate) => {
  const dates = [];
  const cursor = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  while (cursor <= end) {
    dates.push(cursor.toISOString().slice(0, 10));
    cursor.setDate(cursor.getDate() + 1);
  }

  return dates;
};

const inferCountry = (destination) => {
  const segments = destination.split(",").map((part) => part.trim()).filter(Boolean);
  return segments[segments.length - 1] || "Custom";
};

const getCurrencyMeta = (destination) => {
  const haystack = destination.toLowerCase();

  if (haystack.includes("japan") || haystack.includes("tokyo") || haystack.includes("kyoto") || haystack.includes("osaka")) {
    return { code: "JPY", symbol: "JPY", rate: 151.8 };
  }

  if (haystack.includes("portugal") || haystack.includes("lisbon") || haystack.includes("spain") || haystack.includes("barcelona") || haystack.includes("rome") || haystack.includes("italy")) {
    return { code: "EUR", symbol: "EUR", rate: 0.93 };
  }

  if (haystack.includes("mexico")) {
    return { code: "MXN", symbol: "MXN", rate: 16.9 };
  }

  if (haystack.includes("united kingdom") || haystack.includes("london")) {
    return { code: "GBP", symbol: "GBP", rate: 0.79 };
  }

  return { code: "Local", symbol: "LOCAL", rate: 1 };
};

const createStarterWeather = (startDate, endDate) => {
  const conditions = [
    { condition: "Forecast pending", high: 72, low: 58, rain: 15 },
    { condition: "Forecast pending", high: 74, low: 59, rain: 20 },
    { condition: "Forecast pending", high: 71, low: 57, rain: 10 }
  ];

  return getDatesInRange(startDate, endDate).map((date, index) => {
    const preset = conditions[index % conditions.length];
    return {
      date,
      label: formatDayLabel(date, { weekday: "short" }),
      condition: preset.condition,
      high: preset.high,
      low: preset.low,
      rain: preset.rain
    };
  });
};

const createStarterItinerary = (destination, startDate, endDate) => {
  const dates = getDatesInRange(startDate, endDate);
  if (!dates.length) {
    return [];
  }

  const items = [
    {
      id: `starter-arrival-${Date.now()}`,
      day: 1,
      date: dates[0],
      time: "15:00",
      category: "hotel",
      title: "Arrival and hotel check-in",
      location: destination,
      notes: "Use this as the anchor for your first day and update it once the stay is confirmed.",
      status: "tentative"
    },
    {
      id: `starter-orientation-${Date.now()}`,
      day: 1,
      date: dates[0],
      time: "18:30",
      category: "sightseeing",
      title: "Neighborhood orientation walk",
      location: destination,
      notes: "A soft first-evening plan to map the area, find dinner, and settle into the city rhythm.",
      status: "planned"
    }
  ];

  if (dates.length > 1) {
    const middleIndex = Math.min(1, dates.length - 1);
    items.push({
      id: `starter-highlight-${Date.now()}`,
      day: middleIndex + 1,
      date: dates[middleIndex],
      time: "10:30",
      category: "experience",
      title: "Signature day highlight",
      location: destination,
      notes: "Replace this with the museum, market, landmark, or day trip that defines the journey.",
      status: "planned"
    });
  }

  if (dates.length > 2) {
    items.push({
      id: `starter-departure-${Date.now()}`,
      day: dates.length,
      date: dates[dates.length - 1],
      time: "09:00",
      category: "transport",
      title: "Departure transfer window",
      location: destination,
      notes: "Add train, flight, or car details once the final leg is booked.",
      status: "tentative"
    });
  }

  return items;
};

const createStarterExpenses = (tripLength, travelers) => {
  const days = Math.max(1, tripLength);
  const people = Math.max(1, Number(travelers) || 1);
  return [
    { id: "stay", category: "Stay", amount: days * 140, color: "#C5A15A" },
    { id: "transport", category: "Transport", amount: days * 55, color: "#7B8B6F" },
    { id: "food", category: "Food", amount: days * people * 45, color: "#B76E52" },
    { id: "activities", category: "Activities", amount: days * people * 28, color: "#D2A69B" },
    { id: "shopping", category: "Shopping", amount: days * 18, color: "#4C5A45" },
    { id: "misc", category: "Misc", amount: days * 12, color: "#9B8871" }
  ];
};

const createStarterPlaces = (destination) => [
  {
    id: `starter-place-1-${Date.now()}`,
    name: `Old Town Walk`,
    category: "Walk",
    neighborhood: destination,
    rating: 4.6,
    group: "Starter idea",
    description: "A placeholder pin for the district, promenade, or old town route worth exploring on foot.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: `starter-place-2-${Date.now()}`,
    name: `First Dinner Shortlist`,
    category: "Restaurant",
    neighborhood: destination,
    rating: 4.5,
    group: "Need research",
    description: "Use this card as a prompt to save the first restaurant you want for arrival night.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
  }
];

export const tripTemplates = [kyotoTrip, lisbonTrip, tokyoTrip, romeTrip, mexicoCityTrip];

export const cloneTripTemplate = (template, suffix = 0) => {
  const cloned = JSON.parse(JSON.stringify(template));
  const idSuffix = suffix ? `-${suffix}` : "";
  cloned.trip.id = `${template.trip.id}${idSuffix}`;
  cloned.trip.name = suffix ? `${template.trip.name} ${suffix + 1}` : template.trip.name;
  return cloned;
};

export const initialTrips = tripTemplates.map((template) => cloneTripTemplate(template));

export const createBlankTrip = ({ name, destination, startDate, endDate, travelers = 2 }) => {
  const safeDestination = destination || "Untitled Destination";
  const currency = getCurrencyMeta(safeDestination);
  const tripDates = getDatesInRange(startDate, endDate);
  const tripLength = tripDates.length || 1;

  return {
    trip: {
      id: `trip-${Date.now()}`,
      name: name || safeDestination || "New Trip",
      destination: safeDestination,
      country: inferCountry(safeDestination),
      status: "Planning",
      startDate,
      endDate,
      travelers: Number(travelers) || 2,
      homeCurrency: "USD",
      localCurrency: currency.code,
      coverImage:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
      summary: `A new ${tripLength}-day trip file for ${safeDestination}, ready to be shaped into bookings, daily plans, saved places, and working travel tools.`,
      hotelBase: "Not selected yet",
      tags: ["New trip", "Planning mode", "Starter scaffold"]
    },
    weather: createStarterWeather(startDate, endDate),
    bookings: [],
    itinerary: createStarterItinerary(safeDestination, startDate, endDate),
    expenses: createStarterExpenses(tripLength, travelers),
    places: createStarterPlaces(safeDestination),
    utilities: {
      conversionRate: currency.rate,
      localTime: "",
      packingChecklist: [
        { label: "Passport and travel documents", packed: false },
        { label: "Comfortable walking shoes", packed: false },
        { label: "Chargers and adapters", packed: false }
      ],
      notes: [
        `Start collecting neighborhood ideas for ${safeDestination}.`,
        "Replace scaffold items with real reservations as the trip firms up."
      ],
      emergency: {
        embassy: `Add embassy or emergency contact for ${safeDestination}`,
        number: "Not added yet",
        address: "Add an address when the trip is confirmed"
      }
    }
  };
};
