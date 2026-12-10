"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Car,
  Plane,
  MapPin,
  Calendar,
  Clock,
  Users,
  Phone,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Navigation,
  Compass,
  AlertCircle,
  Check,
  Briefcase,
  Luggage,
} from "lucide-react";

type TripCategoryId = "outstation" | "airport" | "temple" | "hourly";

const TRIP_CATEGORIES: {
  id: TripCategoryId;
  label: string;
  icon: typeof Car;
  desc: string;
}[] = [
  {
    id: "outstation",
    label: "Outstation Cab",
    icon: Car,
    desc: "Intercity one-way or round-trip journeys across Karnataka & Goa",
  },
  {
    id: "airport",
    label: "Airport Transfer",
    icon: Plane,
    desc: "Punctual 24/7 drops and pickups for Mangaluru, Goa & Hubballi",
  },
  {
    id: "temple",
    label: "Temple & Sightseeing",
    icon: Compass,
    desc: "Custom darshan tours for Murudeshwar, Gokarna, Kollur & Udupi",
  },
  {
    id: "hourly",
    label: "Hourly / Local Rental",
    icon: Clock,
    desc: "Flexible city cabs with driver for local errands, events & meetings",
  },
];

const POPULAR_PICKUPS = [
  "Murudeshwar Railway Station (MRDW)",
  "Murudeshwar Temple & Beach Gate",
  "RNS Residency / Highway Junction",
  "Bhatkal Town / Station",
  "Honnavar Port / Junction",
];

const POPULAR_DROPS = [
  { name: "Mangaluru Airport (IXE)", type: "airport" },
  { name: "Goa Dabolim Airport (GOI)", type: "airport" },
  { name: "Goa MOPA Airport (GOX)", type: "airport" },
  { name: "Gokarna & Om Beach", type: "tourist" },
  { name: "Jog Falls (Shimoga)", type: "tourist" },
  { name: "Kollur Mookambika Temple", type: "temple" },
  { name: "Udupi Sri Krishna Mutt", type: "temple" },
  { name: "Bengaluru (Direct One-Way)", type: "city" },
];

const FLEET_OPTIONS = [
  {
    id: "sedan",
    name: "Maruti Suzuki Dzire / Toyota Etios",
    category: "Sedan (3–4 Pax)",
    image: "/images/suzuki_dzire_sedan_1791655389614.jpg",
    pax: "4 Passengers",
    bags: "2 Large Bags + 2 Hand Bags",
    ac: "Chilled Climate Control AC",
    idealFor: "Small families, couples, and swift airport transfers",
    badge: "Most Popular",
    rateHint: "Best Rates on Request",
  },
  {
    id: "innova",
    name: "Toyota Innova Crysta (Luxury MPV)",
    category: "Luxury MPV (6–7 Pax)",
    image: "/images/toyota_innova_crysta_1791655410701.jpg",
    pax: "7 Passengers",
    bags: "4 Large Bags + 3 Hand Bags",
    ac: "Dual AC Vents (All 3 Rows)",
    idealFor: "Plush captain-seat comfort for Western Ghats & long highways",
    badge: "VIP Comfort",
    rateHint: "Best Rates on Request",
  },
  {
    id: "ertiga",
    name: "Maruti Suzuki Ertiga",
    category: "Family MPV (5–6 Pax)",
    image: "/images/suzuki_ertiga_mpv_1791655400635.jpg",
    pax: "6 Passengers",
    bags: "3 Medium Bags + Hand Bags",
    ac: "Roof AC Vents for All Rows",
    idealFor: "Cost-effective group rides and pilgrimage family tours",
    badge: "Value Choice",
    rateHint: "Best Rates on Request",
  },
  {
    id: "tempo",
    name: "Force Tempo Traveller (12–14 Seater)",
    category: "Group Mini-Coach",
    image: "/images/toyota_innova_crysta_1791655410701.jpg",
    pax: "12 to 14 Passengers",
    bags: "High-Capacity Overhead & Boot Storage",
    ac: "High-Power Dual Air Conditioning",
    idealFor: "Large pilgrimage parties, joint families, and wedding groups",
    badge: "Large Groups",
    rateHint: "Best Rates on Request",
  },
];

const ROUTE_DIRECTORY = [
  {
    route: "Murudeshwar ⇄ Mangaluru International Airport (IXE)",
    distance: "160 km",
    duration: "~3.5 Hours",
    cabs: "Dzire / Etios / Innova Crysta",
    features:
      "Doorstep terminal pickup, flight delay tracking, toll assistance",
  },
  {
    route: "Murudeshwar ⇄ Goa Dabolim / MOPA Airport (GOI/GOX)",
    distance: "180–210 km",
    duration: "~4.0 to 4.5 Hours",
    cabs: "Sedan / Innova Crysta",
    features: "Interstate border permit support, smooth 4-lane coastal highway",
  },
  {
    route: "Murudeshwar ⇄ Gokarna, Om Beach & Kudle Beach",
    distance: "54 km",
    duration: "~1 Hour 15 Mins",
    cabs: "Dzire / Ertiga / Innova",
    features: "Beach hopping, Mahabaleshwar temple darshan, flexible waiting",
  },
  {
    route: "Murudeshwar ⇄ Jog Falls (Gerosoppa) Rainforest Trail",
    distance: "88 km",
    duration: "~2 Hours 10 Mins",
    cabs: "Sedan / Innova / XUV700",
    features: "Scenic Western Ghats curves, waterfall viewpoint halt",
  },
  {
    route: "Murudeshwar ⇄ Kollur Mookambika Temple",
    distance: "60 km",
    duration: "~1 Hour 20 Mins",
    cabs: "Dzire / Ertiga / Innova",
    features: "Pooja/darshan waiting included, peaceful ghat foothills route",
  },
  {
    route: "Murudeshwar ⇄ Udupi Sri Krishna Mutt & Malpe Beach",
    distance: "102 km",
    duration: "~2 Hours",
    cabs: "Sedan / Innova Crysta",
    features:
      "Mutt visit, St. Mary’s Island ferry terminal drop, seafood trail",
  },
  {
    route: "Murudeshwar ⇄ Dharmasthala Manjunatha & Kukke Subramanya",
    distance: "220 km",
    duration: "~5 Hours",
    cabs: "Innova Crysta / Ertiga",
    features: "Custom 2-day multi-shrine itinerary, night halt arrangement",
  },
  {
    route: "Murudeshwar ⇄ Bengaluru (One-Way / Round-Trip)",
    distance: "480 km",
    duration: "~8.5 Hours",
    cabs: "Sedan / Innova Crysta",
    features: "Direct non-stop express highway drop to your home or office",
  },
];

const SERVICE_LABEL_MAP: Record<string, string> = {
  "scuba-diving": "Netrani Island Scuba Diving",
  "beach-games": "Beach Watersports & Games",
  "bike-rental": "Self-Drive Bike & Scooter Rental",
  security: "VIP & Luxury MPV Transport",
  events: "Group & Event Shuttles",
};

function QueryParamSync({
  onSync,
}: {
  onSync: (params: {
    category: string;
    service: string;
    circuit: string;
    destination: string;
  }) => void;
}) {
  const searchParams = useSearchParams();
  const category = searchParams?.get("category") || "";
  const service = searchParams?.get("service") || "";
  const circuit = searchParams?.get("circuit") || "";
  const destination = searchParams?.get("destination") || "";

  useEffect(() => {
    onSync({ category, service, circuit, destination });
  }, [category, service, circuit, destination, onSync]);

  return null;
}

export function BookingClient() {
  const today = new Date().toISOString().split("T")[0];

  const [tripCategory, setTripCategory] =
    useState<TripCategoryId>("outstation");
  const [tripMode, setTripMode] = useState<"one-way" | "round-trip">("one-way");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [pickupDate, setPickupDate] = useState(today);
  const [pickupTime, setPickupTime] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState("sedan");
  const [passengers, setPassengers] = useState("1–4 Pax");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");

  const handleQuerySync = React.useCallback(
    ({
      category: categoryQuery,
      service: serviceQuery,
      circuit: circuitQuery,
      destination: destinationQuery,
    }: {
      category: string;
      service: string;
      circuit: string;
      destination: string;
    }) => {
      if (categoryQuery) {
        if (categoryQuery === "limousine" || categoryQuery === "innova")
          setSelectedVehicle("innova");
        else if (categoryQuery === "suv" || categoryQuery === "ertiga")
          setSelectedVehicle("ertiga");
        else if (categoryQuery === "tempo") setSelectedVehicle("tempo");
        else if (
          categoryQuery === "town" ||
          categoryQuery === "hybrid" ||
          categoryQuery === "sedan"
        )
          setSelectedVehicle("sedan");
      }

      if (serviceQuery) {
        if (serviceQuery === "airport") {
          setTripCategory("airport");
        } else if (serviceQuery === "city" || serviceQuery === "events") {
          setTripCategory("temple");
        } else if (serviceQuery === "hourly") {
          setTripCategory("hourly");
        }
        if (serviceQuery === "security") {
          setSelectedVehicle("innova");
        }
        if (SERVICE_LABEL_MAP[serviceQuery]) {
          setSpecialNotes(
            `Service inquiry: ${SERVICE_LABEL_MAP[serviceQuery]}`,
          );
        }
      }

      if (circuitQuery) {
        setTripCategory("temple");
        setTripMode("round-trip");
        setDrop(circuitQuery);
      } else if (destinationQuery) {
        setDrop(destinationQuery);
      }
    },
    [],
  );

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      setPhoneError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }
    setPhoneError("");

    const selectedCarObj = FLEET_OPTIONS.find((v) => v.id === selectedVehicle);
    const categoryLabel =
      TRIP_CATEGORIES.find((c) => c.id === tripCategory)?.label ||
      "Cab Booking";

    const messageLines = [
      `*CAB BOOKING INQUIRY — SHRINIKA TRAVELS*`,
      `-----------------------------------------`,
      `*Trip Type:* ${categoryLabel} (${tripMode === "one-way" ? "One Way" : "Round Trip"})`,
      `*Selected Cab:* ${selectedCarObj?.name || "Standard AC Cab"}`,
      `*Pickup Location:* ${pickup || "Murudeshwar"}`,
      `*Drop Destination:* ${drop || "Not specified"}`,
      `*Travel Date:* ${pickupDate || "Today"}`,
      `*Pickup Time:* ${pickupTime || "Immediate"}`,
      ...(tripMode === "round-trip" && returnDate
        ? [`*Return Date:* ${returnDate}`]
        : []),
      `*Passengers:* ${passengers}`,
      `*Customer Name:* ${name || "Traveler"}`,
      `*Customer Phone:* +91 ${digits}`,
      ...(specialNotes ? [`*Special Notes:* ${specialNotes}`] : []),
      `-----------------------------------------`,
      `_Sent from Shrinika Travels Online Booking Portal_`,
    ];

    const whatsappUrl = `https://wa.me/917353837847?text=${encodeURIComponent(messageLines.join("\n"))}`;
    setLastWhatsappUrl(whatsappUrl);
    setSubmitted(true);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f2f7f6]">
      <Suspense fallback={null}>
        <QueryParamSync onSync={handleQuerySync} />
      </Suspense>
      <section className="relative pt-32 pb-24 md:pt-36 md:pb-32 bg-gradient-to-b from-[#0b2a35] via-[#0f4552] to-[#13606b] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(245,163,0,0.12)_0,transparent_60%)] pointer-events-none" />
        <div className="absolute -bottom-16 left-0 right-0 h-24 bg-[#f2f7f6] rounded-t-[3rem] z-10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0b2a35]/80 border border-[#f5a300]/40 text-[#cfe3e4] text-xs font-bold tracking-widest uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#f5a300]" />
            <span>
              ONLINE CAB RESERVATION DESK · MURUDESHWAR &amp; COASTAL KARNATAKA
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-black text-white tracking-tight leading-tight max-w-5xl mx-auto mb-4"
          >
            Book Your Cab &amp; Outstation Journey
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-[#cfe3e4] max-w-3xl mx-auto leading-relaxed mb-8"
          >
            Punctual doorstep pickups at Murudeshwar Railway Station, coastal
            hotels, Mangaluru / Goa airports, and scenic Western Ghats
            corridors. Zero advance booking fee.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold text-[#cfe3e4]"
          >
            <div className="flex items-center gap-2 bg-[#0b2a35]/60 px-3.5 py-1.5 rounded-full border border-[#3a7580]/50">
              <CheckCircle2 className="w-4 h-4 text-[#34d399]" />
              <span>Instant WhatsApp Confirmation</span>
            </div>
            <div className="flex items-center gap-2 bg-[#0b2a35]/60 px-3.5 py-1.5 rounded-full border border-[#3a7580]/50">
              <Clock className="w-4 h-4 text-[#f5a300]" />
              <span>15-Min Early Arrival Guaranteed</span>
            </div>
            <div className="flex items-center gap-2 bg-[#0b2a35]/60 px-3.5 py-1.5 rounded-full border border-[#3a7580]/50">
              <ShieldCheck className="w-4 h-4 text-[#34d399]" />
              <span>Clean Sanitized AC Fleet</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative z-20 -mt-16 sm:-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-20">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200/90 overflow-hidden">
          <div
            className="grid grid-cols-2 md:grid-cols-4 bg-[#08202a] text-white border-b border-[#245462]"
            role="tablist"
            aria-label="Trip categories"
          >
            {TRIP_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = tripCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTripCategory(cat.id)}
                  className={`p-4 sm:p-5 flex flex-col items-center justify-center text-center transition-all cursor-pointer relative ${
                    isActive
                      ? "bg-[#13606b] text-white font-bold"
                      : "hover:bg-[#10333f] text-[#cfe3e4]/80"
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 mb-1.5 ${isActive ? "text-[#f5a300]" : "text-[#9db8bb]"}`}
                  />
                  <span className="text-xs sm:text-sm font-bold block">
                    {cat.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="tabMarker"
                      className="absolute bottom-0 inset-x-0 h-1 bg-[#f5a300]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleBookingSubmit}
            className="p-6 sm:p-10 space-y-8"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Trip Mode:
                </span>
                <div
                  className="inline-flex rounded-xl p-1 bg-gray-100"
                  role="radiogroup"
                  aria-label="Trip mode"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={tripMode === "one-way"}
                    onClick={() => setTripMode("one-way")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      tripMode === "one-way"
                        ? "bg-[#0b2a35] text-white shadow-sm"
                        : "text-gray-600 hover:text-black"
                    }`}
                  >
                    One-Way Drop
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={tripMode === "round-trip"}
                    onClick={() => setTripMode("round-trip")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      tripMode === "round-trip"
                        ? "bg-[#0b2a35] text-white shadow-sm"
                        : "text-gray-600 hover:text-black"
                    }`}
                  >
                    Round-Trip / Sightseeing
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <AlertCircle className="w-4 h-4 text-[#f5a300]" />
                <span>
                  All quotes include driver bata, AC &amp; sanitization
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="booking-pickup"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dark-900"
                >
                  <MapPin className="w-4 h-4 text-[#f5a300]" />
                  <span>Pickup Location (Where should we pick you up?)</span>
                </label>
                <input
                  id="booking-pickup"
                  type="text"
                  required
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="e.g. Murudeshwar Railway Station, Hotel, or Beach"
                  className="w-full h-12 px-4 rounded-xl border border-gray-300 bg-gray-50/50 text-dark-950 font-medium text-sm focus:bg-white focus:border-[#13606b] focus:ring-2 focus:ring-[#13606b]/20 outline-none transition-all"
                />
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-semibold text-gray-400">
                    Popular:
                  </span>
                  {POPULAR_PICKUPS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPickup(p)}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-gray-100 hover:bg-[#13606b] hover:text-white text-gray-600 transition-colors cursor-pointer"
                    >
                      {p.split("(")[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-drop"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dark-900"
                >
                  <Navigation className="w-4 h-4 text-[#13606b]" />
                  <span>Drop Destination (Where are you heading?)</span>
                </label>
                <input
                  id="booking-drop"
                  type="text"
                  required
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  placeholder="e.g. Mangaluru Airport, Gokarna, Goa, Jog Falls"
                  className="w-full h-12 px-4 rounded-xl border border-gray-300 bg-gray-50/50 text-dark-950 font-medium text-sm focus:bg-white focus:border-[#13606b] focus:ring-2 focus:ring-[#13606b]/20 outline-none transition-all"
                />
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-semibold text-gray-400">
                    Destinations:
                  </span>
                  {POPULAR_DROPS.slice(0, 5).map((d) => (
                    <button
                      key={d.name}
                      type="button"
                      onClick={() => setDrop(d.name)}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-gray-100 hover:bg-[#13606b] hover:text-white text-gray-600 transition-colors cursor-pointer"
                    >
                      {d.name.split("(")[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="booking-date"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dark-900"
                >
                  <Calendar className="w-4 h-4 text-[#f5a300]" />
                  <span>Pickup Date</span>
                </label>
                <input
                  id="booking-date"
                  type="date"
                  required
                  min={today}
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-gray-300 bg-gray-50/50 text-dark-950 font-medium text-sm focus:bg-white focus:border-[#13606b] focus:ring-2 focus:ring-[#13606b]/20 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-time"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dark-900"
                >
                  <Clock className="w-4 h-4 text-[#f5a300]" />
                  <span>Pickup Time</span>
                </label>
                <input
                  id="booking-time"
                  type="time"
                  required
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-gray-300 bg-gray-50/50 text-dark-950 font-medium text-sm focus:bg-white focus:border-[#13606b] focus:ring-2 focus:ring-[#13606b]/20 outline-none transition-all"
                />
              </div>

              {tripMode === "round-trip" ? (
                <div className="space-y-2">
                  <label
                    htmlFor="booking-return-date"
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dark-900"
                  >
                    <Calendar className="w-4 h-4 text-[#13606b]" />
                    <span>Return Date</span>
                  </label>
                  <input
                    id="booking-return-date"
                    type="date"
                    min={pickupDate || today}
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 bg-gray-50/50 text-dark-950 font-medium text-sm focus:bg-white focus:border-[#13606b] focus:ring-2 focus:ring-[#13606b]/20 outline-none transition-all"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <label
                    htmlFor="booking-passengers"
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dark-900"
                  >
                    <Users className="w-4 h-4 text-[#f5a300]" />
                    <span>Passengers</span>
                  </label>
                  <select
                    id="booking-passengers"
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl border border-gray-300 bg-gray-50/50 text-dark-950 font-medium text-sm focus:bg-white focus:border-[#13606b] focus:ring-2 focus:ring-[#13606b]/20 outline-none transition-all"
                  >
                    <option value="1–2 Pax">1 to 2 Passengers</option>
                    <option value="3–4 Pax">
                      3 to 4 Passengers (Sedan recommended)
                    </option>
                    <option value="5–6 Pax">
                      5 to 6 Passengers (Ertiga / Innova)
                    </option>
                    <option value="7 Pax">7 Passengers (Innova Crysta)</option>
                    <option value="8+ Pax">
                      8+ Passengers (Tempo Traveller)
                    </option>
                  </select>
                </div>
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-dark-900">
                <span className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-[#f5a300]" />
                  <span>Select Your Preferred Vehicle Class</span>
                </span>
                <span className="text-gray-400 font-normal lowercase">
                  All vehicles are non-smoking &amp; 100% air-conditioned
                </span>
              </div>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                role="radiogroup"
                aria-label="Preferred vehicle class"
              >
                {FLEET_OPTIONS.map((car) => {
                  const isSelected = selectedVehicle === car.id;
                  return (
                    <button
                      key={car.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedVehicle(car.id)}
                      className={`text-left rounded-2xl p-4 border-2 transition-all cursor-pointer flex flex-col justify-between relative ${
                        isSelected
                          ? "border-[#f5a300] bg-amber-50/30 shadow-md ring-2 ring-[#f5a300]/20"
                          : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute top-3 right-3 w-6 h-6 bg-[#f5a300] text-dark-950 rounded-full flex items-center justify-center shadow-sm">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}

                      <div>
                        <div className="h-28 w-full mb-3 flex items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                          <img
                            src={car.image}
                            alt={car.name}
                            loading="lazy"
                            decoding="async"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gray-100 text-gray-700 inline-block mb-1">
                          {car.category}
                        </span>
                        <h2 className="font-serif font-bold text-dark-950 text-sm leading-tight mb-2">
                          {car.name}
                        </h2>
                        <div className="text-[11px] text-gray-500 space-y-1 mb-3">
                          <div className="flex items-center gap-1.5">
                            <Users className="w-3 h-3 text-gray-400" />
                            <span>{car.pax}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Luggage className="w-3 h-3 text-gray-400" />
                            <span>{car.bags}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs w-full">
                        <span className="font-bold text-[#13606b]">
                          {car.rateHint}
                        </span>
                        <span
                          className={`text-[11px] font-semibold ${isSelected ? "text-[#f5a300]" : "text-gray-400"}`}
                        >
                          {isSelected ? "Selected" : "Tap to select"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div className="space-y-2">
                <label
                  htmlFor="booking-name"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dark-900"
                >
                  <Users className="w-4 h-4 text-[#f5a300]" />
                  <span>Your Full Name</span>
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Yogesh Naik"
                  className="w-full h-12 px-4 rounded-xl border border-gray-300 bg-gray-50/50 text-dark-950 font-medium text-sm focus:bg-white focus:border-[#13606b] focus:ring-2 focus:ring-[#13606b]/20 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-phone"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dark-900"
                >
                  <Phone className="w-4 h-4 text-[#34d399]" />
                  <span>WhatsApp / Phone Number (10 digits)</span>
                </label>
                <div
                  className={`flex items-center h-12 rounded-xl border overflow-hidden ${
                    phoneError
                      ? "border-red-500 ring-1 ring-red-500"
                      : "border-gray-300"
                  } bg-gray-50/50 focus-within:bg-white focus-within:border-[#13606b] focus-within:ring-2 focus-within:ring-[#13606b]/20 transition-all`}
                >
                  <span className="px-3.5 h-full flex items-center bg-gray-100 text-dark-950 font-bold text-sm border-r border-gray-300 select-none shrink-0">
                    +91
                  </span>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    value={phone}
                    onChange={(e) => {
                      const onlyDigits = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                      setPhone(onlyDigits);
                      if (phoneError) setPhoneError("");
                    }}
                    placeholder="9876543210"
                    aria-invalid={phoneError ? "true" : "false"}
                    className="w-full h-full px-3.5 bg-transparent text-dark-950 font-medium text-sm outline-none"
                  />
                </div>
                {phoneError && (
                  <p className="text-xs text-red-600 font-medium">
                    {phoneError}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="booking-notes"
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dark-900"
              >
                <Briefcase className="w-4 h-4 text-gray-400" />
                <span>
                  Special Instructions or Train / Flight Details (Optional)
                </span>
              </label>
              <input
                id="booking-notes"
                type="text"
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
                placeholder="e.g. Arriving by Matsyagandha Express at 6:30 AM / Need infant seat / Stop at Idagunji Ganapathi"
                className="w-full h-12 px-4 rounded-xl border border-gray-300 bg-gray-50/50 text-dark-950 font-medium text-sm focus:bg-white focus:border-[#13606b] focus:ring-2 focus:ring-[#13606b]/20 outline-none transition-all"
              />
            </div>

            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left text-xs text-gray-500">
                <p className="font-semibold text-dark-900">
                  Zero Advance Required · Pay after Your Ride
                </p>
                <p>
                  We confirm driver allocation and dispatch details via WhatsApp
                  within 5 minutes.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <a
                  href="tel:+917353837847"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl border-2 border-gray-200 text-dark-950 font-bold text-xs hover:border-[#0b2a35] hover:bg-gray-50 transition-all text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#f5a300]" />
                  <span>Call 24/7 Desk</span>
                </a>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#f5a300] hover:bg-[#ffb71f] text-dark-950 font-black text-sm uppercase tracking-wider shadow-lg shadow-[#f5a300]/25 hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-dark-950 fill-dark-950" />
                  <span>Get Instant Quote on WhatsApp &rarr;</span>
                </button>
              </div>
            </div>

            {submitted && (
              <div
                role="status"
                className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between gap-4 text-sm font-medium"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>
                    Redirecting to WhatsApp (+91 7353837847) with your trip
                    summary...
                  </span>
                </div>
                <a
                  href={lastWhatsappUrl || "https://wa.me/917353837847"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shrink-0"
                >
                  Open WhatsApp
                </a>
              </div>
            )}
          </form>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-12">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13606b] block mb-2">
            TRANSPARENT TARIFF &amp; ROUTE GUIDE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark-950">
            Popular Coastal &amp; Outstation Corridors
          </h2>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto mt-2">
            Fixed, transparent rates with zero unexpected toll or driver
            surcharges. Choose your corridor below for immediate booking.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-gray-200 shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-dark-950 border-collapse">
              <thead>
                <tr className="bg-[#0b2a35] text-white text-xs font-bold uppercase tracking-wider">
                  <th className="py-4 px-6">Route &amp; Destination</th>
                  <th className="py-4 px-6">Distance</th>
                  <th className="py-4 px-6">Travel Duration</th>
                  <th className="py-4 px-6">Recommended Cabs</th>
                  <th className="py-4 px-6">Key Inclusions</th>
                  <th className="py-4 px-6 text-right">Inquire Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ROUTE_DIRECTORY.map((r, i) => (
                  <tr
                    key={i}
                    className="hover:bg-amber-50/40 transition-colors"
                  >
                    <td className="py-4 px-6 font-semibold text-dark-950">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#f5a300] shrink-0" />
                        <span>{r.route}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-mono text-gray-600">
                      {r.distance}
                    </td>
                    <td className="py-4 px-6 font-medium text-gray-600">
                      {r.duration}
                    </td>
                    <td className="py-4 px-6 text-gray-700">{r.cabs}</td>
                    <td className="py-4 px-6 text-xs text-gray-500">
                      {r.features}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <a
                        href={`https://wa.me/917353837847?text=Hello%20Shrinika%20Travels,%20please%20quote%20fare%20for%20${encodeURIComponent(r.route)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0b2a35] hover:bg-[#13606b] text-white text-xs font-bold transition-all"
                      >
                        <span>Best Rate</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#f5a300]" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0b2a35] text-white relative overflow-hidden mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5a300] block mb-2">
              WHY THOUSANDS OF TRAVELERS TRUST US
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              The Shrinika Booking Assurance
            </h2>
            <p className="text-[#9db8bb] text-sm max-w-xl mx-auto mt-2">
              Every ride is backed by strict punctuality standards and courteous
              hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-[#10333f] border border-[#245462] flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#f5a300]/20 text-[#f5a300] flex items-center justify-center shrink-0 border border-[#f5a300]/30">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white mb-1">
                  15-Min Early Arrival
                </h3>
                <p className="text-xs text-[#9db8bb] leading-relaxed">
                  Chauffeurs arrive at your pickup point 15 minutes before
                  scheduled departure so you never experience train or flight
                  anxiety.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#10333f] border border-[#245462] flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#34d399]/20 text-[#34d399] flex items-center justify-center shrink-0 border border-[#34d399]/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white mb-1">
                  Zero Hidden Taxes
                </h3>
                <p className="text-xs text-[#9db8bb] leading-relaxed">
                  What we quote is what you pay. Toll fees, interstate entry
                  permits, and driver bata are communicated transparently
                  upfront.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#10333f] border border-[#245462] flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#f5a300]/20 text-[#f5a300] flex items-center justify-center shrink-0 border border-[#f5a300]/30">
                <Car className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white mb-1">
                  Spotless AC Cabins
                </h3>
                <p className="text-xs text-[#9db8bb] leading-relaxed">
                  Vehicles are vacuumed, thoroughly sanitized, and non-smoking
                  before every journey with crisp climate control.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#10333f] border border-[#245462] flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#34d399]/20 text-[#34d399] flex items-center justify-center shrink-0 border border-[#34d399]/30">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white mb-1">
                  Verified Local Chauffeurs
                </h3>
                <p className="text-xs text-[#9db8bb] leading-relaxed">
                  Police-verified drivers fluent in Kannada, Hindi, and English
                  who know local temple rituals, timings, and seaside food
                  stops.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#10333f] border border-[#245462] flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#f5a300]/20 text-[#f5a300] flex items-center justify-center shrink-0 border border-[#f5a300]/30">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white mb-1">
                  Guaranteed Standby Replacement
                </h3>
                <p className="text-xs text-[#9db8bb] leading-relaxed">
                  In the rare event of mechanical maintenance, a replacement
                  vehicle is mobilized immediately from our local fleet.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#10333f] border border-[#245462] flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#34d399]/20 text-[#34d399] flex items-center justify-center shrink-0 border border-[#34d399]/30">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white mb-1">
                  24/7 Human Dispatch Desk
                </h3>
                <p className="text-xs text-[#9db8bb] leading-relaxed">
                  No automated chatbots. Speak with our local travel
                  coordinators in Murudeshwar anytime at +91 7353837847.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-16">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13606b] block mb-2">
            EFFORTLESS &amp; RELIABLE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-dark-950">
            How Your Booking Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-gray-200/80 shadow-sm text-center relative">
            <span className="w-10 h-10 rounded-full bg-[#f5a300] text-dark-950 font-black text-sm flex items-center justify-center mx-auto mb-4">
              01
            </span>
            <h3 className="font-serif font-bold text-base text-dark-950 mb-2">
              Submit Route
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Select pickup, drop destination, dates, and vehicle preference
              online or via WhatsApp.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-gray-200/80 shadow-sm text-center relative">
            <span className="w-10 h-10 rounded-full bg-[#13606b] text-white font-black text-sm flex items-center justify-center mx-auto mb-4">
              02
            </span>
            <h3 className="font-serif font-bold text-base text-dark-950 mb-2">
              Instant Quote
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Get an all-inclusive transparent price with driver allocation
              details in under 5 minutes.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-gray-200/80 shadow-sm text-center relative">
            <span className="w-10 h-10 rounded-full bg-[#f5a300] text-dark-950 font-black text-sm flex items-center justify-center mx-auto mb-4">
              03
            </span>
            <h3 className="font-serif font-bold text-base text-dark-950 mb-2">
              Driver Details
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Receive your assigned driver’s name, phone number, and vehicle
              registration ahead of time.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-gray-200/80 shadow-sm text-center relative">
            <span className="w-10 h-10 rounded-full bg-[#13606b] text-white font-black text-sm flex items-center justify-center mx-auto mb-4">
              04
            </span>
            <h3 className="font-serif font-bold text-base text-dark-950 mb-2">
              Doorstep Pickup
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Travel comfortably in an air-conditioned cab and pay peacefully
              after reaching your destination.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-20">
        <div className="bg-gradient-to-r from-[#0b2a35] via-[#10333f] to-[#0b2a35] rounded-3xl p-8 sm:p-12 text-white border border-[#f5a300]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5a300] block">
              MURUDESHWAR STANDBY CAB DESK
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Need an Immediate Pickup within 20–30 Minutes?
            </h2>
            <p className="text-[#9db8bb] text-sm max-w-xl">
              Standby vehicles are stationed at Murudeshwar Railway Station
              (MRDW) and Temple Road. Call directly for priority instant
              dispatch.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href="https://wa.me/917353837847?text=Hello%20Shrinika%20Travels,%20I%20need%20an%20urgent%20cab%20pickup%20in%20Murudeshwar."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp Urgent</span>
            </a>
            <a
              href="tel:+917353837847"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#f5a300] hover:bg-[#ffb71f] text-dark-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Call +91 73538 37847</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
