"use client";

import { useState } from "react";
import { AutoImageSlider } from "@/components/ui/AutoImageSlider";
import { LocationAutocompleteInput } from "@/components/ui/LocationAutocompleteInput";
import { getCurrentLocalDate, getCurrentLocalTime } from "@/lib/utils";
import Link from "next/link";
import {
  Car,
  Plane,
  MapPin,
  Waves,
  Star,
  Check,
  MessageCircle,
  Phone,
  ArrowRight,
  Utensils,
  Key,
  X,
} from "lucide-react";
import { VEHICLES } from "../constants";
import { HOME_FAQS } from "../data/homeFaqs";

export function HomeClient() {
  const [previewAvatar, setPreviewAvatar] = useState<{ src: string; name: string } | null>(null);
  const [tripType, setTripType] = useState<
    "Airport transfer" | "Outstation" | "Local sightseeing"
  >("Airport transfer");
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [date, setDate] = useState(() => getCurrentLocalDate());
  const [time, setTime] = useState(() => getCurrentLocalTime());
  const [cabType, setCabType] = useState("Sedan");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{
    from?: boolean;
    to?: boolean;
    phone?: boolean;
  }>({});
  const [statusMsg, setStatusMsg] = useState(
    "We reply within minutes, any hour.",
  );
  const [lastWaUrl, setLastWaUrl] = useState("");
  const [activeTab, setActiveTab] = useState<string>("all");
  const [fleetFilter, setFleetFilter] = useState<string>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const displayedVehicles =
    fleetFilter === "all"
      ? VEHICLES
      : fleetFilter === "sedan"
        ? VEHICLES.filter(
            (v) => v.category === "town" || v.category === "hybrid",
          )
        : fleetFilter === "ertiga"
          ? VEHICLES.filter((v) => v.name.toLowerCase().includes("ertiga"))
          : fleetFilter === "innova"
            ? VEHICLES.filter((v) => v.name.toLowerCase().includes("innova"))
            : fleetFilter === "suv"
              ? VEHICLES.filter(
                  (v) =>
                    v.name.toLowerCase().includes("xuv700") ||
                    v.category === "suv",
                )
              : VEHICLES;

  const handleChipClick = (destination: string) => {
    setToLocation(destination);
    setErrors((prev) => ({ ...prev, to: false }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { from?: boolean; to?: boolean; phone?: boolean } = {};

    if (!fromLocation.trim()) newErrors.from = true;
    if (!toLocation.trim()) newErrors.to = true;
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) newErrors.phone = true;

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setStatusMsg(
        "Please enter pickup, drop, and a valid 10-digit phone number.",
      );
      return;
    }

    const message = [
      `Hi Shrinika Travels, I’d like a fare for a ${tripType} (${cabType}).`,
      `Pickup: ${fromLocation}`,
      `Drop: ${toLocation}`,
      `Date: ${date || "Flexible"} ${time}`,
      `My number: +91 ${cleanPhone}`,
    ].join("\n");

    setStatusMsg("Opening WhatsApp with your details…");
    const waUrl = `https://wa.me/917353837847?text=${encodeURIComponent(message)}`;
    setLastWaUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden bg-[#f2f7f6] text-[#0b2a35] font-sans selection:bg-[#f5a300] selection:text-[#2a1c00]">
      <div
        className="relative overflow-hidden bg-[#0b2a35] text-white"
        id="top"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000"
            alt="Murudeshwar Coastal Road & Beach"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center scale-105 opacity-25 filter contrast-125 saturate-150"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b2a35]/90 via-[#0f4552]/80 to-[#13606b]/95" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(245,163,0,0.12)_0,transparent_60%)]" />
        </div>

        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none select-none z-0"
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMaxYMax slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="roadGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#13606b" stopOpacity="0" />
              <stop offset="1" stopColor="#06191f" stopOpacity=".72" />
            </linearGradient>
            <filter id="softGlow">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>

          <circle
            cx="1110"
            cy="570"
            r="150"
            fill="#f5a300"
            opacity=".08"
            filter="url(#softGlow)"
          />
          <g fill="#061f29" opacity=".34">
            <path d="M0 620h110v-92H0zM24 528h62v-28H24zM145 620V550h90v70zM160 550v-46h60v46z" />
            <path d="M1120 620V500h100v120zM1138 500v-52h64v52zM1240 620V535h120v85zM1260 535v-42h80v42z" />
            <path d="M1320 620V470h70v150zM1335 470v-35h40v35z" />
          </g>
          <g fill="#f5a300" opacity=".24">
            <rect x="42" y="548" width="9" height="12" rx="2" />
            <rect x="66" y="548" width="9" height="12" rx="2" />
            <rect x="1170" y="520" width="9" height="12" rx="2" />
            <rect x="1192" y="520" width="9" height="12" rx="2" />
            <rect x="1280" y="555" width="9" height="12" rx="2" />
            <rect x="1304" y="555" width="9" height="12" rx="2" />
          </g>

          <path
            d="M790 565 C900 475 970 650 1085 550 S1270 455 1370 520"
            fill="none"
            stroke="#f5a300"
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".34"
            className="route-dashes"
          />
          <g className="destination-pin" transform="translate(1085 535)">
            <circle r="24" fill="#f5a300" opacity=".13" />
            <circle r="12" fill="#f5a300" opacity=".9" />
            <circle r="4" fill="#0b2a35" />
            <path
              d="M0 13v18"
              stroke="#f5a300"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          <path
            d="M0 682 Q360 655 720 682 T1440 682V800H0Z"
            fill="url(#roadGlow)"
          />
          <path
            d="M0 716 Q360 690 720 716 T1440 716"
            fill="none"
            stroke="#8db7ba"
            strokeOpacity=".2"
            strokeWidth="2"
          />
          <path
            d="M0 770H1440"
            stroke="#06191f"
            strokeOpacity=".5"
            strokeWidth="3"
          />
          <g className="road-markers" fill="#f5a300" opacity=".55">
            <rect x="80" y="744" width="74" height="5" rx="2.5" />
            <rect x="300" y="744" width="74" height="5" rx="2.5" />
            <rect x="520" y="744" width="74" height="5" rx="2.5" />
            <rect x="740" y="744" width="74" height="5" rx="2.5" />
            <rect x="960" y="744" width="74" height="5" rx="2.5" />
            <rect x="1180" y="744" width="74" height="5" rx="2.5" />
          </g>

          <g className="cab-drive">
            <g transform="translate(0 674)">
              <ellipse
                cx="82"
                cy="66"
                rx="88"
                ry="8"
                fill="#00131a"
                opacity=".35"
              />
              <path
                d="M8 43 19 25Q24 19 38 18L57 2Q62 -2 72 -2H112Q122 -2 130 8L145 25 161 31Q169 34 169 44V56H5V48Q5 44 8 43Z"
                fill="#f5a300"
              />
              <path
                d="M62 5H109Q116 5 121 12L132 25H43L58 8Q59 6 62 5Z"
                fill="#0b2a35"
                stroke="#f8c65d"
                strokeWidth="2"
              />
              <path d="M87 6V25" stroke="#f8c65d" strokeWidth="2" />
              <rect
                x="72"
                y="-12"
                width="31"
                height="10"
                rx="4"
                fill="#f5a300"
              />
              <rect
                x="79"
                y="-18"
                width="17"
                height="7"
                rx="2"
                fill="#fff0bd"
              />
              <path
                d="M12 42H162"
                stroke="#ffe2a0"
                strokeWidth="3"
                opacity=".8"
              />
              <rect x="4" y="39" width="9" height="7" rx="2" fill="#fff4c7" />
              <rect x="160" y="39" width="9" height="7" rx="2" fill="#ff6b45" />
              <g fill="#071b22" stroke="#7d9a9d" strokeWidth="3">
                <circle className="wheel-spin" cx="42" cy="56" r="13" />
                <circle className="wheel-spin" cx="132" cy="56" r="13" />
              </g>
              <g fill="#d7e4e3">
                <circle cx="42" cy="56" r="4" />
                <circle cx="132" cy="56" r="4" />
              </g>
            </g>
          </g>
        </svg>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-6 lg:pb-36 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-[14px] text-[#cfe3e4] mb-5 px-3.5 py-1.5 border border-[#3a7580]/50 rounded-full bg-[#0b2a35]/60 backdrop-blur-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#34d399] ping-dot" />
              <span>Cabs on duty now in Murudeshwar</span>
            </p>

            <h1 className="font-serif font-extrabold text-[40px] sm:text-[56px] lg:text-[68px] leading-[1.04] tracking-[-0.02em] mb-5 text-white">
              Doorstep cabs and
              <br />
              temple-coast tours across
              <br />
              <span className="text-[#f5a300]">coastal Karnataka</span>
            </h1>

            <p className="text-[17px] sm:text-[18px] text-[#cfe3e4] max-w-[34em] leading-relaxed mb-7 font-normal">
              Airport transfers to Mangaluru, Goa and Bengaluru, pilgrimage
              circuits, and Netrani Island scuba trips, with the fare confirmed
              before you go.
            </p>

            <ul className="grid grid-cols-3 gap-3 sm:gap-8 justify-start list-none p-0 m-0">
              <li className="flex flex-col text-[13px] sm:text-[14px] text-[#9fc3c8]">
                <strong className="font-serif font-bold text-[22px] sm:text-[24px] text-white leading-tight">
                  No surge
                </strong>
                <span>Same fare day or night</span>
              </li>
              <li className="flex flex-col text-[13px] sm:text-[14px] text-[#9fc3c8]">
                <strong className="font-serif font-bold text-[22px] sm:text-[24px] text-white leading-tight">
                  24/7
                </strong>
                <span>Pickup at your door</span>
              </li>
              <li className="flex flex-col text-[13px] sm:text-[14px] text-[#9fc3c8]">
                <strong className="font-serif font-bold text-[22px] sm:text-[24px] text-white leading-tight">
                  4.9/5
                </strong>
                <span>From 2,400+ guests</span>
              </li>
            </ul>
          </div>

          <div className="bg-white/95 backdrop-blur-md text-[#0b2a35] rounded-[24px] overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,19,26,0.6)] border border-[#d5e2e1]">
            <div className="relative h-44 sm:h-48 w-full overflow-hidden">
              <img
                src="/images/homestay-1.jpg"
                alt="Shrinika Homestay Murdeshwar"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a35]/80 via-[#0b2a35]/20 to-transparent" />
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0b2a35] bg-[#f5a300] px-3 py-1 rounded-full shadow">
                  <Key className="w-3 h-3" />
                  <span>Shrinika Homestay · Murdeshwar</span>
                </span>
                <span className="text-[11px] font-semibold text-white bg-[#0b2a35]/75 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15">
                  Visited by 100+ families
                </span>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-4">

            <div>
              <h2 className="font-serif font-extrabold text-[24px] sm:text-[28px] leading-tight text-[#0b2a35] mb-2">
                Stay Near Murdeshwar Beach &amp; Temple
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#5b6b70] leading-relaxed">
                Cozy family homestay &amp; private gated villa with AC bedrooms,
                homemade Karavali meals, self-cooking kitchen, and free station
                pickup &amp; drop.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-[13px] font-medium text-[#0b2a35]">
              <div className="flex items-center gap-2 bg-[#f2f7f6] px-3 py-2.5 rounded-xl border border-[#d5e2e1]">
                <Check className="w-4 h-4 text-[#13606b] shrink-0" />
                <span>2–3 BHK AC Rooms</span>
              </div>
              <div className="flex items-center gap-2 bg-[#f2f7f6] px-3 py-2.5 rounded-xl border border-[#d5e2e1]">
                <Utensils className="w-4 h-4 text-[#13606b] shrink-0" />
                <span>Homemade Meals</span>
              </div>
              <div className="flex items-center gap-2 bg-[#f2f7f6] px-3 py-2.5 rounded-xl border border-[#d5e2e1]">
                <Car className="w-4 h-4 text-[#13606b] shrink-0" />
                <span>Free Station Pickup</span>
              </div>
              <div className="flex items-center gap-2 bg-[#f2f7f6] px-3 py-2.5 rounded-xl border border-[#d5e2e1]">
                <Waves className="w-4 h-4 text-[#13606b] shrink-0" />
                <span>Near Beach &amp; Temple</span>
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+919187833413"
                className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[12px] bg-[#f5a300] hover:bg-[#e09500] text-[#0b2a35] font-bold text-[14px] shadow-md transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" />
                <span>Call Homestay: +91 91878 33413</span>
              </a>
              <Link
                href="/homestays"
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[12px] bg-[#0b2a35] hover:bg-[#13606b] text-white font-bold text-[14px] transition-all"
              >
                <span>Book to Get 10% Off</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            </div>
          </div>
        </div>

        <div
          className="lg:hidden relative z-10 w-full h-[92px] overflow-hidden pointer-events-none select-none"
          aria-hidden="true"
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 560 96"
            preserveAspectRatio="xMidYMax slice"
          >
            <defs>
              <linearGradient id="mobileRoadGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#13606b" stopOpacity="0" />
                <stop offset="1" stopColor="#06191f" stopOpacity=".8" />
              </linearGradient>
            </defs>

            <path
              d="M320 26 C380 8 430 42 485 18"
              fill="none"
              stroke="#f5a300"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity=".35"
              className="route-dashes"
            />
            <g transform="translate(485 16)">
              <circle r="11" fill="#f5a300" opacity=".18" />
              <circle r="5.5" fill="#f5a300" opacity=".95" />
              <circle r="2" fill="#0b2a35" />
            </g>

            <path
              d="M0 36 Q140 26 280 36 T560 36V96H0Z"
              fill="url(#mobileRoadGlow)"
            />
            <path
              d="M0 48 Q140 38 280 48 T560 48"
              fill="none"
              stroke="#8db7ba"
              strokeOpacity=".22"
              strokeWidth="1.5"
            />
            <g fill="#f5a300" opacity=".6">
              <rect x="24" y="68" width="52" height="4" rx="2" />
              <rect x="132" y="68" width="52" height="4" rx="2" />
              <rect x="240" y="68" width="52" height="4" rx="2" />
              <rect x="348" y="68" width="52" height="4" rx="2" />
              <rect x="456" y="68" width="52" height="4" rx="2" />
            </g>

            <g className="cab-drive-mobile">
              <g transform="translate(0 25) scale(0.78)">
                <ellipse
                  cx="82"
                  cy="66"
                  rx="88"
                  ry="8"
                  fill="#00131a"
                  opacity=".4"
                />
                <path
                  d="M8 43 19 25Q24 19 38 18L57 2Q62 -2 72 -2H112Q122 -2 130 8L145 25 161 31Q169 34 169 44V56H5V48Q5 44 8 43Z"
                  fill="#f5a300"
                />
                <path
                  d="M62 5H109Q116 5 121 12L132 25H43L58 8Q59 6 62 5Z"
                  fill="#0b2a35"
                  stroke="#f8c65d"
                  strokeWidth="2"
                />
                <path d="M87 6V25" stroke="#f8c65d" strokeWidth="2" />
                <rect
                  x="72"
                  y="-12"
                  width="31"
                  height="10"
                  rx="4"
                  fill="#f5a300"
                />
                <rect
                  x="79"
                  y="-18"
                  width="17"
                  height="7"
                  rx="2"
                  fill="#fff0bd"
                />
                <path
                  d="M12 42H162"
                  stroke="#ffe2a0"
                  strokeWidth="3"
                  opacity=".8"
                />
                <rect x="4" y="39" width="9" height="7" rx="2" fill="#fff4c7" />
                <rect
                  x="160"
                  y="39"
                  width="9"
                  height="7"
                  rx="2"
                  fill="#ff6b45"
                />
                <g fill="#071b22" stroke="#7d9a9d" strokeWidth="3">
                  <circle className="wheel-spin" cx="42" cy="56" r="13" />
                  <circle className="wheel-spin" cx="132" cy="56" r="13" />
                </g>
                <g fill="#d7e4e3">
                  <circle cx="42" cy="56" r="4" />
                  <circle cx="132" cy="56" r="4" />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>

      <div className="bg-[#0b2a35] text-[#cfe3e4] overflow-hidden py-4 border-y border-[#2b6370]/40 flex whitespace-nowrap select-none">
        <div className="flex gap-4 marquee-track shrink-0">
          {[
            "Murudeshwar → Gokarna (54 km)",
            "Murudeshwar → Mangaluru Airport (IXE)",
            "Murudeshwar → Udupi & Kollur Mookambika",
            "Murudeshwar → Jog Falls & Honnavar",
            "Murudeshwar → Goa (Dabolim / Mopa)",
            "Murudeshwar → Bengaluru Express",
            "Murudeshwar → Idagunji Ganapathi",
            "Netrani Island Scuba & Watersports",
          ].map((rt, i) => (
            <span
              key={i}
              className="px-4 py-1.5 border border-[#2b6370] rounded-full text-[13px] font-medium tracking-wide bg-[#0b2a35]/60 self-center"
            >
              {rt}
            </span>
          ))}
        </div>

        {previewAvatar && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreviewAvatar(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo of ${previewAvatar.name}`}
          >
            <div
              className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreviewAvatar(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer z-10"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={previewAvatar.src}
                alt={previewAvatar.name}
                className="w-full max-h-[80vh] object-contain bg-[#0b2a35]"
              />
              <div className="px-4 py-3 bg-white border-t border-[#d5e2e1] text-center">
                <strong className="text-[15px] text-[#0b2a35]">{previewAvatar.name}</strong>
              </div>
            </div>
          </div>
        )}
        <div className="flex gap-4 marquee-track shrink-0" aria-hidden="true">
          {[
            "Murudeshwar → Gokarna (54 km)",
            "Murudeshwar → Mangaluru Airport (IXE)",
            "Murudeshwar → Udupi & Kollur Mookambika",
            "Murudeshwar → Jog Falls & Honnavar",
            "Murudeshwar → Goa (Dabolim / Mopa)",
            "Murudeshwar → Bengaluru Express",
            "Murudeshwar → Idagunji Ganapathi",
            "Netrani Island Scuba & Watersports",
          ].map((rt, i) => (
            <span
              key={`dup-${i}`}
              className="px-4 py-1.5 border border-[#2b6370] rounded-full text-[13px] font-medium tracking-wide bg-[#0b2a35]/60 self-center"
            >
              {rt}
            </span>
          ))}
        </div>

        {previewAvatar && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreviewAvatar(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo of ${previewAvatar.name}`}
          >
            <div
              className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreviewAvatar(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer z-10"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={previewAvatar.src}
                alt={previewAvatar.name}
                className="w-full max-h-[80vh] object-contain bg-[#0b2a35]"
              />
              <div className="px-4 py-3 bg-white border-t border-[#d5e2e1] text-center">
                <strong className="text-[15px] text-[#0b2a35]">{previewAvatar.name}</strong>
              </div>
            </div>
          </div>
        )}
      </div>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {[
            { label: "Book Cab in Murdeshwar", href: "/get-a-cab" },
            { label: "1 BHK AC & Non-AC Homestay", href: "/homestays/scenic-homestay" },
            { label: "Beachside Villa Arrangements", href: "/homestays/private-rented-house" },
            { label: "Mangaluru & Goa Airport Taxi", href: "/services" },
            { label: "Gokarna & Jog Falls Tour Packages", href: "/packages" },
            { label: "10% Off Direct Stay Booking", href: "/homestays" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#d5e2e1] text-[#0b2a35] text-[13px] font-semibold hover:border-[#13606b] hover:bg-[#f2f7f6] hover:-translate-y-0.5 transition-all shadow-xs"
            >
              <span>{item.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#13606b]" />
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4" id="quick-fare">
        <div className="rounded-[28px] bg-gradient-to-br from-[#0b2a35] via-[#103845] to-[#13606b] p-6 sm:p-10 shadow-2xl border border-[#1d4f5c] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 text-white space-y-4">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#f5a300] bg-[#f5a300]/15 px-3 py-1 rounded-full">
              Instant Quote · Zero Hidden Fees
            </span>
            <h2 className="font-serif font-extrabold text-[28px] sm:text-[36px] leading-tight text-white">
              Plan Your Cab &amp; Get an Instant Fare
            </h2>
            <p className="text-[15px] text-[#cfe3e4] leading-relaxed">
              Enter your pickup, drop, and travel time to receive an all-inclusive quote on WhatsApp—tolls, state permits, and driver bata included.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-[13px] text-[#cfe3e4]">
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full">
                <Check className="w-4 h-4 text-[#f5a300]" /> No surge pricing
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full">
                <Check className="w-4 h-4 text-[#f5a300]" /> 24/7 Murdeshwar dispatch
              </span>
            </div>
          </div>
          <div className="lg:col-span-7">
          <form
            id="book"
            onSubmit={handleSubmit}
            noValidate
            className="bg-white text-[#0b2a35] rounded-[24px] p-6 sm:p-7 shadow-[0_30px_60px_-20px_rgba(0,19,26,0.6)] border border-[#d5e2e1]"
          >
            <h2 className="font-serif font-bold text-[22px] leading-tight mb-1 text-[#0b2a35]">
              Check your fare
            </h2>
            <p className="text-[14px] text-[#5b6b70] mb-4">
              All-inclusive quote. Tolls and driver charges included.
            </p>

            <div
              className="relative grid grid-cols-3 bg-[#f2f7f6] border border-[#d5e2e1] p-1 rounded-[14px] mb-4"
              role="radiogroup"
              aria-label="Trip type"
            >
              <div
                className="absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-[10px] bg-[#0b2a35] transition-transform duration-400 ease-[cubic-bezier(.2,.8,.2,1)]"
                style={{
                  transform:
                    tripType === "Airport transfer"
                      ? "translateX(0%)"
                      : tripType === "Outstation"
                        ? "translateX(100%)"
                        : "translateX(200%)",
                }}
              />
              <button
                type="button"
                role="radio"
                aria-checked={tripType === "Airport transfer"}
                onClick={() => setTripType("Airport transfer")}
                className={`relative py-2 text-center text-[13px] sm:text-[14px] font-bold rounded-[10px] transition-colors z-10 cursor-pointer ${
                  tripType === "Airport transfer"
                    ? "text-white"
                    : "text-[#5b6b70] hover:text-[#0b2a35]"
                }`}
              >
                Airport
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={tripType === "Outstation"}
                onClick={() => setTripType("Outstation")}
                className={`relative py-2 text-center text-[13px] sm:text-[14px] font-bold rounded-[10px] transition-colors z-10 cursor-pointer ${
                  tripType === "Outstation"
                    ? "text-white"
                    : "text-[#5b6b70] hover:text-[#0b2a35]"
                }`}
              >
                Outstation
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={tripType === "Local sightseeing"}
                onClick={() => setTripType("Local sightseeing")}
                className={`relative py-2 text-center text-[13px] sm:text-[14px] font-bold rounded-[10px] transition-colors z-10 cursor-pointer ${
                  tripType === "Local sightseeing"
                    ? "text-white"
                    : "text-[#5b6b70] hover:text-[#0b2a35]"
                }`}
              >
                Local trip
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="home-pickup"
                  className="block text-[13px] font-semibold mb-1 text-[#5b6b70]"
                >
                  Pickup location
                </label>
                <LocationAutocompleteInput
                  id="home-pickup"
                  value={fromLocation}
                  onChange={(val) => {
                    setFromLocation(val);
                    if (errors.from)
                      setErrors((prev) => ({ ...prev, from: false }));
                  }}
                  placeholder="Hotel, beach or landmark in Murudeshwar"
                  error={errors.from ? "Pickup location is required" : undefined}
                  className={`h-12 rounded-[12px] border ${
                    errors.from
                      ? "border-[#e5484d] ring-1 ring-[#e5484d]"
                      : "border-[#d5e2e1]"
                  } bg-[#f2f7f6] text-[#0b2a35] text-[15px] focus:outline-none focus:border-[#13606b] focus:ring-4 focus:ring-[#13606b]/20 transition-all font-medium`}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="home-drop"
                  className="block text-[13px] font-semibold mb-1 text-[#5b6b70]"
                >
                  Drop location
                </label>
                <LocationAutocompleteInput
                  id="home-drop"
                  value={toLocation}
                  onChange={(val) => {
                    setToLocation(val);
                    if (errors.to)
                      setErrors((prev) => ({ ...prev, to: false }));
                  }}
                  placeholder="City, airport or destination"
                  error={errors.to ? "Drop location is required" : undefined}
                  className={`h-12 rounded-[12px] border ${
                    errors.to
                      ? "border-[#e5484d] ring-1 ring-[#e5484d]"
                      : "border-[#d5e2e1]"
                  } bg-[#f2f7f6] text-[#0b2a35] text-[15px] focus:outline-none focus:border-[#13606b] focus:ring-4 focus:ring-[#13606b]/20 transition-all font-medium`}
                />
              </div>

              <div>
                <label
                  htmlFor="home-date"
                  className="block text-[13px] font-semibold mb-1 text-[#5b6b70]"
                >
                  Date
                </label>
                <input
                  id="home-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-12 rounded-[12px] border border-[#d5e2e1] bg-[#f2f7f6] text-[#0b2a35] px-3.5 text-[15px] focus:outline-none focus:border-[#13606b] focus:ring-4 focus:ring-[#13606b]/20 transition-all font-medium"
                />
              </div>

              <div>
                <label
                  htmlFor="home-time"
                  className="block text-[13px] font-semibold mb-1 text-[#5b6b70]"
                >
                  Time
                </label>
                <input
                  id="home-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full h-12 rounded-[12px] border border-[#d5e2e1] bg-[#f2f7f6] text-[#0b2a35] px-3.5 text-[15px] focus:outline-none focus:border-[#13606b] focus:ring-4 focus:ring-[#13606b]/20 transition-all font-medium"
                />
              </div>

              <div>
                <label
                  htmlFor="home-cab-type"
                  className="block text-[13px] font-semibold mb-1 text-[#5b6b70]"
                >
                  Cab type
                </label>
                <select
                  id="home-cab-type"
                  value={cabType}
                  onChange={(e) => setCabType(e.target.value)}
                  className="w-full h-12 rounded-[12px] border border-[#d5e2e1] bg-[#f2f7f6] text-[#0b2a35] px-3.5 text-[15px] focus:outline-none focus:border-[#13606b] focus:ring-4 focus:ring-[#13606b]/20 transition-all font-medium"
                >
                  <option value="Sedan">Sedan (Dzire / Etios 4 Pax)</option>
                  <option value="SUV">SUV (Ertiga 6 Pax)</option>
                  <option value="Innova Crysta">
                    Innova Crysta (7 Pax Luxury)
                  </option>
                  <option value="Tempo Traveller">
                    Tempo Traveller (12-16 Pax)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="home-phone"
                  className="block text-[13px] font-semibold mb-1 text-[#5b6b70]"
                >
                  Phone or WhatsApp
                </label>
                <div
                  className={`flex items-center h-12 rounded-[12px] border overflow-hidden ${
                    errors.phone
                      ? "border-[#e5484d] ring-1 ring-[#e5484d]"
                      : "border-[#d5e2e1]"
                  } bg-[#f2f7f6] focus-within:border-[#13606b] focus-within:ring-4 focus-within:ring-[#13606b]/20 transition-all`}
                >
                  <span className="px-3 h-full flex items-center bg-[#e2eceb] text-[#0b2a35] font-bold text-[14px] border-r border-[#d5e2e1] select-none shrink-0">
                    +91
                  </span>
                  <input
                    id="home-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      const digits = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                      setPhone(digits);
                      if (errors.phone)
                        setErrors((prev) => ({ ...prev, phone: false }));
                    }}
                    placeholder="10-digit number"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    aria-invalid={errors.phone ? "true" : "false"}
                    className="w-full h-full bg-transparent text-[#0b2a35] px-3 text-[15px] focus:outline-none font-medium"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn-main w-full h-[54px] rounded-[12px] mt-4 text-[16px] sm:text-[17px] font-extrabold uppercase tracking-wide cursor-pointer flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5 text-[#2a1c00]" />
              <span>Get my fare on WhatsApp</span>
            </button>

            <p
              className="mt-3 text-[13px] text-[#5b6b70] text-center"
              role="status"
            >
              {statusMsg}{" "}
              {lastWaUrl && (
                <a
                  href={lastWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-[#13606b]"
                >
                  Open WhatsApp
                </a>
              )}
            </p>
          </form>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 pt-24 pb-8" id="services">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="inline-block text-[12px] font-bold uppercase tracking-wider text-[#13606b] bg-[#13606b]/10 px-3 py-1 rounded-full mb-2">
              Verified Coastal Services
            </span>
            <h2 className="font-serif font-extrabold text-[32px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-[#0b2a35] mb-2">
              Dependable travel across coastal Karnataka
            </h2>
            <p className="text-[#5b6b70] max-w-[38em] text-[16px] leading-relaxed">
              Clean air-conditioned fleet, experienced highway drivers, and
              clear advance quotes for every journey.
            </p>
          </div>
          <Link
            href="/services"
            className="text-[14px] font-bold text-[#13606b] hover:text-[#f5a300] transition-colors flex items-center gap-1 shrink-0"
          >
            <span>View all services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: "Airport Transfers",
              desc: "24/7 flight-synchronized pickups and drops to Mangaluru (IXE), Goa (GOX), and Bengaluru (BLR).",
              icon: Plane,
              image:
                "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800",
              tag: "Flight Sync",
              link: "/get-a-cab?service=airport",
            },
            {
              title: "Temple Circuits",
              desc: "Spiritual darshan tours covering Murudeshwar Shiva Temple, Idagunji, Kollur, and Udupi Krishna Mutt.",
              icon: MapPin,
              image:
                "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=800",
              tag: "Devotee Favorite",
              link: "#packages",
            },
            {
              title: "Netrani Scuba & Sports",
              desc: "PADI certified coral reef scuba diving, parasailing, jet skiing, and Arabian Sea boat rides.",
              icon: Waves,
              image: "/images/netrani-scuba.jpg",
              tag: "PADI Certified",
              link: "/services",
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative p-5 rounded-[22px] bg-white border border-[#d5e2e1] hover:border-[#f5a300] hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-22px_rgba(11,42,53,0.35)] transition-all duration-400 ease-[cubic-bezier(.2,.8,.2,1)] flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative h-44 w-full rounded-[16px] overflow-hidden bg-[#0b2a35] mb-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a35]/80 via-transparent to-transparent" />
                    <span className="absolute top-2.5 right-2.5 text-[10px] font-bold bg-[#f5a300] text-[#2a1c00] px-2.5 py-0.5 rounded-full shadow-sm">
                      {item.tag}
                    </span>
                    <div className="absolute bottom-2.5 left-2.5 w-9 h-9 rounded-xl bg-white/95 text-[#0b2a35] flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5 text-[#f5a300]" />
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-[20px] mb-2 text-[#0b2a35] group-hover:text-[#13606b] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#5b6b70] leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>
                <Link
                  href={item.link}
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#13606b] group-hover:text-[#f5a300] transition-colors pt-2 border-t border-[#d5e2e1]/70"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 pt-16 pb-8" id="fleet">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="inline-block text-[12px] font-bold uppercase tracking-wider text-[#13606b] bg-[#13606b]/10 px-3 py-1 rounded-full mb-2">
              Modern &amp; Sanitized Fleet
            </span>
            <h2 className="font-serif font-extrabold text-[32px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-[#0b2a35] mb-2">
              Choose Your Ideal Cab
            </h2>
            <p className="text-[#5b6b70] text-[16px] max-w-[34em]">
              Every vehicle in our fleet is air-conditioned, commercially
              licensed, fully insured, and cleaned prior to every pickup.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Fleet (5)" },
              { id: "sedan", label: "Sedans (4 Pax)" },
              { id: "ertiga", label: "Ertiga MPV (6+1 Pax)" },
              { id: "innova", label: "Innova Crysta (7 Pax)" },
              { id: "suv", label: "Executive SUV" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={fleetFilter === tab.id}
                onClick={() => setFleetFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all cursor-pointer ${
                  fleetFilter === tab.id
                    ? "bg-[#0b2a35] text-white shadow-sm"
                    : "bg-white border border-[#d5e2e1] text-[#0b2a35] hover:border-[#13606b]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedVehicles.slice(0, 3).map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-white rounded-[24px] border border-[#d5e2e1] p-6 hover:border-[#f5a300] hover:shadow-[0_20px_35px_-20px_rgba(11,42,53,0.25)] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="h-48 w-full overflow-hidden rounded-[16px] bg-[#f2f7f6] p-4 mb-5 flex items-center justify-center border border-[#d5e2e1]/60">
                  <img
                    src={vehicle.images[0]}
                    alt={vehicle.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-bold text-[#13606b] bg-[#13606b]/10 px-3 py-1 rounded-full">
                    {vehicle.passengerCapacity} Passenger Seater
                  </span>
                  <span className="text-[12px] font-semibold text-[#13606b] flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-[#34d399]" />
                    <span>Full AC</span>
                  </span>
                </div>

                <h3 className="font-serif font-bold text-[22px] text-[#0b2a35] mb-2">
                  {vehicle.name}
                </h3>

                <p className="text-[14px] text-[#5b6b70] leading-relaxed mb-5">
                  {vehicle.description}
                </p>

                <div className="grid grid-cols-3 gap-2 p-3 rounded-[14px] bg-[#f2f7f6] border border-[#d5e2e1] mb-5 text-center text-[12px]">
                  <div>
                    <span className="text-[#5b6b70] block text-[10px] uppercase font-bold">
                      Seats
                    </span>
                    <strong className="text-[#0b2a35] font-bold">
                      {vehicle.passengerCapacity} Adults
                    </strong>
                  </div>
                  <div className="border-x border-[#d5e2e1]">
                    <span className="text-[#5b6b70] block text-[10px] uppercase font-bold">
                      Luggage
                    </span>
                    <strong className="text-[#0b2a35] font-bold">
                      {vehicle.luggageCapacity} Bags
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#5b6b70] block text-[10px] uppercase font-bold">
                      Climate
                    </span>
                    <strong className="text-[#0b2a35] font-bold">
                      Dual AC
                    </strong>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {vehicle.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="text-[11px] font-medium text-[#0b2a35] bg-white border border-[#d5e2e1] px-2.5 py-0.5 rounded-full"
                    >
                      ✓ {feat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#d5e2e1] flex items-center gap-2.5">
                <Link
                  href={`/get-a-cab?category=${vehicle.category}`}
                  className="flex-1 py-3 rounded-[12px] btn-main text-[13px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <Car className="w-4 h-4 text-[#2a1c00]" />
                  <span>Book Taxi &rarr;</span>
                </Link>
                <a
                  href={`https://wa.me/917353837847?text=${encodeURIComponent(
                    `Hi Shrinika Travels, I would like to check availability and rate for ${vehicle.name}.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-[12px] border border-[#d5e2e1] bg-[#f2f7f6] text-[#0b2a35] hover:border-[#13606b] hover:bg-white transition-colors cursor-pointer"
                  title={`WhatsApp inquiry for ${vehicle.name}`}
                  aria-label={`WhatsApp inquiry for ${vehicle.name}`}
                >
                  <MessageCircle className="w-4 h-4 text-[#34d399]" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {previewAvatar && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreviewAvatar(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo of ${previewAvatar.name}`}
          >
            <div
              className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreviewAvatar(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer z-10"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={previewAvatar.src}
                alt={previewAvatar.name}
                className="w-full max-h-[80vh] object-contain bg-[#0b2a35]"
              />
              <div className="px-4 py-3 bg-white border-t border-[#d5e2e1] text-center">
                <strong className="text-[15px] text-[#0b2a35]">{previewAvatar.name}</strong>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <Link
            href="/fleet"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] bg-[#0b2a35] text-white font-bold text-[14px] hover:bg-[#13606b] transition-colors shadow-sm"
          >
            <span>Show More Vehicles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-8 p-6 rounded-[20px] bg-white border border-[#d5e2e1] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-[14px] bg-[#0b2a35] text-[#f5a300] flex items-center justify-center shrink-0">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <strong className="block font-serif font-bold text-[18px] text-[#0b2a35]">
                Need a 12 to 26 Seater Tempo Traveller or Mini-Bus?
              </strong>
              <p className="text-[14px] text-[#5b6b70] m-0">
                Traveling with a large family or temple pilgrimage group? We
                arrange customized Tempo Travellers with pushback seats.
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/917353837847?text=Hi%20Shrinika%20Travels,%20I%20am%20looking%20for%20a%20Tempo%20Traveller%20/%20Mini-Bus%20for%20a%20group%20trip."
            target="_blank"
            rel="noopener noreferrer"
            className="btn rounded-[12px] px-5 py-2.5 text-[13px] font-bold border border-[#d5e2e1] bg-[#f2f7f6] text-[#0b2a35] hover:border-[#13606b] shrink-0"
          >
            Inquire Group Vehicle &rarr;
          </a>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 pt-20 pb-8" id="packages">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="font-serif font-extrabold text-[32px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] mb-2 text-[#0b2a35]">
              Popular Outstation Tour Packages
            </h2>
            <p className="text-[#5b6b70] text-[16px] max-w-[34em]">
              Fixed, all-inclusive packages covering fuel, driver beta, and
              temple waiting time with no hidden fees.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Packages" },
              { id: "pilgrimage", label: "Temple Circuits" },
              { id: "coastal", label: "Coastal & Beaches" },
              { id: "nature", label: "Nature & Waterfalls" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#0b2a35] text-white shadow-sm"
                    : "bg-white border border-[#d5e2e1] text-[#0b2a35] hover:border-[#13606b]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[
            {
              id: "gokarna",
              cat: "coastal",
              route: "Murudeshwar ➔ Gokarna",
              title: "Gokarna Beach & Temple Day Tour",
              stats: "54 km · ~1 hr 15 mins · Same-day return or drop",
              image: "/images/Gokarna beach.png",
              images: ["/images/Gokarna beach.png", "/images/idgunji.png", "/images/mirjan.png"],
              stops: [
                "Idagunji Sri Vinayaka Temple (Historic 1500+ yr Ganapathi Darshan)",
                "Mirjan Fort (16th-century historic laterite citadel with moats)",
                "Gokarna Mahabaleshwar Temple (Sacred Atmalinga shrine)",
                "Om Beach & Kudle Beach (Scenic rocks, cafes & ocean sunset)",
              ],
            },
            {
              id: "udupi",
              cat: "pilgrimage",
              route: "Murudeshwar ➔ Udupi & Kollur",
              title: "Udupi Krishna Mutt & Kollur Mookambika Circuit",
              stats: "102 km · ~2 hrs · Dedicated darshan waiting included",
              image: "/images/Shri_Krishna_Matha_Udupi.png",
              images: [
                "/images/Shri_Krishna_Matha_Udupi.png",
                "/images/kolluru.png",
                "/images/maravnte.png",
                "/images/malpe.png",
              ],
              stops: [
                "Maravanthe Beach Drive (Arabian Sea on right, Souparnika river on left)",
                "Kollur Mookambika Temple (Kodachadri Western Ghats valley)",
                "Udupi Sri Krishna Mutt & Kanakana Kindi Darshan",
                "Malpe Beach & Sea Walk (Optional boat to St. Mary’s Island)",
              ],
            },
            {
              id: "jogfalls",
              cat: "nature",
              route: "Murudeshwar ➔ Jog Falls & Honnavar",
              title: "Jog Falls & Sharavathi Backwaters Adventure",
              stats: "88 km · ~2 hrs 10 mins · Misty Western Ghats excursion",
              image: "/images/jogfalls.png",
              images: [
                "/images/jogfalls.png",
                "/images/sharavati.png",
                "/images/apsarkonda.png",
                "/images/westernghast.png",
              ],
              stops: [
                "Honnavar Sharavathi River Boating & Mangrove Boardwalk",
                "Apsarakonda Waterfall & Hilltop Sea View Garden",
                "Jog Falls Viewpoints (Raja, Roarer, Rocket & Rani cascades)",
                "Scenic rainforest ghat roads with roadside tender coconut pauses",
              ],
            },
            {
              id: "mangaluru",
              cat: "pilgrimage",
              route: "Murudeshwar ➔ Mangaluru Airport (IXE)",
              title: "Mangaluru Express & Airport Flight Sync",
              stats: "155 km · ~3 hrs 30 mins · 24/7 door-to-door corridor",
              image: "/images/manglore.png",
              images: ["/images/manglore.png", "/images/katil.png"],
              stops: [
                "Live flight status tracking — driver waits if flight is rescheduled",
                "Kateel Sri Durgaparameshwari Temple (Optional devotee stopover)",
                "4-lane NH-66 coastal highway driving with spacious luggage boot",
                "Doorstep drop to terminal departure gates or city hotels",
              ],
            },
          ]
            .filter((p) => activeTab === "all" || p.cat === activeTab)
            .map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-[24px] bg-white border border-[#d5e2e1] hover:border-[#f5a300] hover:shadow-[0_20px_35px_-20px_rgba(11,42,53,0.2)] transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-[#0b2a35]">
                    <AutoImageSlider
                      images={
                        (pkg as { images?: string[] }).images || [pkg.image]
                      }
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a35]/85 via-[#0b2a35]/25 to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-white bg-[#0b2a35]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                        {pkg.route}
                      </span>
                      <span className="text-[11px] font-medium text-white bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full">
                        {pkg.stats.split("·")[0]}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pb-2">
                    <h3 className="font-serif font-bold text-[22px] sm:text-[24px] text-[#0b2a35] mb-4">
                      {pkg.title}
                    </h3>
                    <div className="space-y-2 mb-6">
                      <span className="block text-[12px] font-bold uppercase tracking-wider text-[#5b6b70]">
                        Key Sightseeing Stops:
                      </span>
                      {pkg.stops.map((st, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-[14px] text-[#0b2a35]"
                        >
                          <span className="w-4 h-4 rounded-full bg-[#f5a300] text-[#2a1c00] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span>{st}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-7 pt-4 border-t border-[#d5e2e1] flex items-center justify-between gap-3 bg-[#f2f7f6]/40">
                  <span className="text-[13px] font-bold text-[#13606b]">
                    Best Quote on Request
                  </span>
                  <a
                    href={`https://wa.me/917353837847?text=${encodeURIComponent(
                      `Hi Shrinika Travels, I’d like a fare for the "${pkg.title}" package.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-main rounded-[10px] px-4 py-2 text-[13px] font-bold inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
        </div>

        {previewAvatar && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreviewAvatar(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo of ${previewAvatar.name}`}
          >
            <div
              className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreviewAvatar(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer z-10"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={previewAvatar.src}
                alt={previewAvatar.name}
                className="w-full max-h-[80vh] object-contain bg-[#0b2a35]"
              />
              <div className="px-4 py-3 bg-white border-t border-[#d5e2e1] text-center">
                <strong className="text-[15px] text-[#0b2a35]">{previewAvatar.name}</strong>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="max-w-[1440px] mx-auto px-6 pt-16 pb-8">
        <div className="rounded-[28px] bg-white border border-[#d5e2e1] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
          <div className="lg:col-span-7">
            <span className="inline-block text-[12px] font-bold uppercase tracking-wider text-[#13606b] bg-[#13606b]/10 px-3 py-1 rounded-full mb-3">
              Accommodation in Murudeshwar
            </span>
            <h2 className="font-serif font-extrabold text-[30px] sm:text-[40px] leading-tight text-[#0b2a35] mb-4">
              Beachside Homestays &amp; Private Furnished Villas
            </h2>
            <p className="text-[16px] text-[#5b6b70] leading-relaxed mb-6">
              Experience authentic coastal hospitality just a short stroll from
              Murudeshwar beach. Fully furnished stays perfect for families,
              couples, and devotees.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="flex items-center gap-2.5 text-[14px] font-semibold text-[#0b2a35] bg-[#f2f7f6] p-3 rounded-[12px] border border-[#d5e2e1]">
                <Car className="w-4 h-4 text-[#f5a300] shrink-0" />
                <span>Free Railway Station Pickup &amp; Drop</span>
              </div>
              <div className="flex items-center gap-2.5 text-[14px] font-semibold text-[#0b2a35] bg-[#f2f7f6] p-3 rounded-[12px] border border-[#d5e2e1]">
                <Utensils className="w-4 h-4 text-[#f5a300] shrink-0" />
                <span>Authentic Karavali Home-Cooked Meals</span>
              </div>
              <div className="flex items-center gap-2.5 text-[14px] font-semibold text-[#0b2a35] bg-[#f2f7f6] p-3 rounded-[12px] border border-[#d5e2e1]">
                <Key className="w-4 h-4 text-[#f5a300] shrink-0" />
                <span>Self-Cooking Kitchen &amp; Vessels Provided</span>
              </div>
              <div className="flex items-center gap-2.5 text-[14px] font-semibold text-[#0b2a35] bg-[#f2f7f6] p-3 rounded-[12px] border border-[#d5e2e1]">
                <Waves className="w-4 h-4 text-[#f5a300] shrink-0" />
                <span>Walking Distance to Peaceful Beach</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/homestays"
                className="btn-main rounded-[12px] px-6 py-3 text-[14px] font-bold uppercase tracking-wider inline-flex items-center"
              >
                View Homestays &amp; Rented Houses &rarr;
              </Link>
              <a
                href="https://wa.me/917353837847?text=Hi%20Shrinika%20Travels,%20I%20am%20interested%20in%20staying%20at%20your%20Homestay%20/%20Rented%20House%20in%20Murudeshwar."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[12px] px-5 py-3 text-[14px] font-bold border border-[#d5e2e1] bg-[#f2f7f6] text-[#0b2a35] hover:border-[#13606b]"
              >
                <MessageCircle className="w-4 h-4 text-[#34d399]" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 h-[320px] rounded-[20px] overflow-hidden bg-[#0b2a35] relative">
            <img
              src="/images/homestay-1.jpg"
              alt="Murudeshwar Scenic Family Homestay"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a35]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-[#f5a300] text-[#2a1c00] px-2.5 py-0.5 rounded-full">
                100% Private &amp; Peaceful
              </span>
              <p className="text-[13px] text-[#cfe3e4] mt-1 font-medium">
                Murudeshwar Coastal Corridor, Karnataka
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 pt-16 pb-8">
        <h2 className="font-serif font-extrabold text-[32px] sm:text-[44px] leading-[1.1] mb-2 text-[#0b2a35]">
          Coastal Adventures &amp; Bike Rentals
        </h2>
        <p className="text-[#5b6b70] text-[16px] mb-8">
          Pre-book verified scuba guides and self-drive rentals directly through
          our Murudeshwar travel desk.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: "Netrani Scuba Diving",
              desc: "PADI certified diving at Netrani Island with speedboat transit, 4K underwater media, and zero swimming requirement.",
              badge: "Most Popular",
              img: "/images/netrani-scuba.jpg",
            },
            {
              title: "Beach Watersports",
              desc: "Parasailing over the Arabian Sea, jet skiing, banana rides, and bumper rides right on Murudeshwar main beach.",
              badge: "High Adrenaline",
              img: "/images/beach-watersports.jpg",
            },
            {
              title: "Bike & Scooter Rental",
              desc: "Clean Honda Activas and Royal Enfield bikes delivered right to your hotel or homestay doorstep with helmets.",
              badge: "Doorstep Delivery",
              img: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800",
            },
          ].map((act, i) => (
            <div
              key={i}
              className="bg-white rounded-[22px] border border-[#d5e2e1] overflow-hidden flex flex-col justify-between hover:border-[#f5a300] hover:-translate-y-1 transition-all"
            >
              <div>
                <div className="h-44 w-full relative overflow-hidden bg-[#0b2a35]">
                  <img
                    src={act.img}
                    alt={act.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 right-3 text-[10px] font-bold bg-[#f5a300] text-[#2a1c00] px-2.5 py-0.5 rounded-full shadow-sm">
                    {act.badge}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif font-bold text-[18px] text-[#0b2a35] mb-2">
                    {act.title}
                  </h3>
                  <p className="text-[14px] text-[#5b6b70] leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <a
                  href={`https://wa.me/917353837847?text=${encodeURIComponent(
                    `Hi Shrinika Travels, I would like to inquire about "${act.title}".`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#d5e2e1] bg-white text-[#0b2a35] hover:bg-[#f2f7f6] hover:border-[#0f4952] transition-colors w-full py-2.5 rounded-[10px] text-[13px] font-bold flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4 text-[#34d399]" />
                  <span>Inquire Activity</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {previewAvatar && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreviewAvatar(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo of ${previewAvatar.name}`}
          >
            <div
              className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreviewAvatar(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer z-10"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={previewAvatar.src}
                alt={previewAvatar.name}
                className="w-full max-h-[80vh] object-contain bg-[#0b2a35]"
              />
              <div className="px-4 py-3 bg-white border-t border-[#d5e2e1] text-center">
                <strong className="text-[15px] text-[#0b2a35]">{previewAvatar.name}</strong>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="max-w-[1440px] mx-auto px-6 pt-16 pb-8">
        <h2 className="font-serif font-extrabold text-[32px] sm:text-[44px] leading-[1.1] mb-2 text-[#0b2a35]">
          What travelers say
        </h2>
        <p className="text-[#5b6b70] text-[16px] mb-8">
          Trusted by over 2,400+ families, devotees, and corporate travelers
          across India.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Mr. Gopal Naik",
              avatar: "/images/Gopal_naik.jpeg",
              from: "Karnataka, India",
              designation: "Politician & Businessman",
              text: "Shrinika Travels provides excellent travel services with a strong focus on reliability, comfort, and professionalism. Their team is well-organized, courteous, and committed to ensuring a smooth travel experience. I appreciate their dedication and quality of service.",
              trip: "Personal & Professional Travel",
            },
            {
              name: "Mr. M. M. Naik",
              avatar: "/images/Mastappa_Naik.jpeg",
              from: "Karnataka, India",
              designation:
                "Founder & Chairman, Young One India | Social Worker",
              text: "I appreciate the professionalism and dedication demonstrated by Shrinika Travels. Their commitment to customer satisfaction, punctuality, and quality service reflects excellent management. Their efforts towards providing dependable travel experiences are truly commendable.",
              trip: "Business & Executive Travel",
            },
            {
              name: "Mr. Suresh R. Naik",
              avatar: "/images/Suresh_Naik.jpeg",
              from: "Karnataka, India",
              designation: "Real Estate Entrepreneur",
              text: "Shrinika Travels stands out for its professional approach, dependable service, and customer-friendly team. Their attention to detail and commitment to comfortable, hassle-free journeys make them a reliable choice for travel requirements.",
              trip: "Business & Personal Travel",
            },
          ].map((rev, idx) => (
            <div
              key={idx}
              className="p-7 rounded-[22px] bg-white border border-[#d5e2e1] flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#f5a300] mb-3"
                  aria-label="Rated 5 out of 5 stars"
                >
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#f5a300]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-[12px] font-bold text-[#13606b] uppercase tracking-wider block mb-2">
                  {rev.trip}
                </span>
                <p className="text-[14px] text-[#5b6b70] leading-relaxed italic mb-6">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-[#d5e2e1] flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewAvatar({ src: rev.avatar, name: rev.name })}
                  className="rounded-full overflow-hidden border border-[#13606b]/20 shrink-0 cursor-pointer hover:ring-2 hover:ring-[#f5a300] transition-all"
                  aria-label={`View full photo of ${rev.name}`}
                >
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    loading="lazy"
                    decoding="async"
                    className="w-14 h-14 rounded-full object-cover object-top"
                  />
                </button>
                <div>
                  <strong className="block text-[15px] text-[#0b2a35] font-bold leading-tight">
                    {rev.name}
                  </strong>
                  <span className="text-[12px] text-[#5b6b70]">{rev.from}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {previewAvatar && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreviewAvatar(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo of ${previewAvatar.name}`}
          >
            <div
              className="relative max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPreviewAvatar(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer z-10"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={previewAvatar.src}
                alt={previewAvatar.name}
                className="w-full max-h-[80vh] object-contain bg-[#0b2a35]"
              />
              <div className="px-4 py-3 bg-white border-t border-[#d5e2e1] text-center">
                <strong className="text-[15px] text-[#0b2a35]">{previewAvatar.name}</strong>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="max-w-[1440px] mx-auto px-6 pt-16 pb-8" id="faq">
        <div className="text-center mb-12">
          <span className="inline-block text-[12px] font-bold uppercase tracking-wider text-[#13606b] bg-[#13606b]/10 px-3 py-1 rounded-full mb-2">
            Clear Answers &amp; Booking Help
          </span>
          <h2 className="font-serif font-extrabold text-[32px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-[#0b2a35] mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-[#5b6b70] text-[16px] max-w-[34em] mx-auto">
            Everything you need to know about taxi billing, railway station
            pickups, airport runs, and coastal stays.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-3.5">
          {HOME_FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            const panelId = `home-faq-panel-${index}`;
            return (
              <div
                key={index}
                className="bg-white rounded-[20px] border border-[#d5e2e1] overflow-hidden shadow-sm transition-all"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-serif font-bold text-[#0b2a35] text-[16px] sm:text-[18px] hover:text-[#13606b] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-transform duration-300 shrink-0 ${
                      isOpen
                        ? "bg-[#f5a300] text-[#2a1c00] rotate-90"
                        : "bg-[#f2f7f6] text-[#0b2a35]"
                    }`}
                  >
                    &rarr;
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 sm:px-6 pb-6 pt-1 text-[14px] sm:text-[15px] text-[#5b6b70] leading-relaxed border-t border-[#f2f7f6]"
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 pt-16 pb-20">
        <div className="rounded-[28px] bg-gradient-to-r from-[#0b2a35] to-[#13606b] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="font-serif font-extrabold text-[28px] sm:text-[38px] leading-[1.1] mb-2 text-white">
              Ready to explore coastal Karnataka?
            </h2>
            <p className="text-[#cfe3e4] text-[16px] max-w-[32em]">
              Tell us where you want to go. We will reply with an all-inclusive
              quote in minutes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="tel:+917353837847"
              className="btn-ghost rounded-[12px] px-5 py-3 text-[14px] font-bold flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#f5a300]" />
              <span>Call +91 73538 37847</span>
            </a>
            <a
              href="https://wa.me/917353837847?text=Hi%20Shrinika%20Travels,%20I%20would%20like%20to%20book%20a%20cab%20/%20package."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-main rounded-[12px] px-6 py-3 text-[14px] font-extrabold flex items-center gap-2 uppercase tracking-wide cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#2a1c00]" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
