'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Car,
  Users,
  Luggage,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Phone,
  MessageCircle,
  ArrowRight,
  Wind,
  Fuel,
  Gauge,
  Check,
} from 'lucide-react';
import SEO from '../../components/seo/SEO';

const FLEET_CABS = [
  {
    id: 'dzire',
    name: 'Maruti Suzuki Dzire (Sedan)',
    category: 'sedan',
    categoryLabel: 'Comfort Sedan',
    image: '/images/suzuki_dzire_sedan_1791655389614.jpg',
    pax: '3 + 1 Passengers',
    luggage: '2 Large Suitcases + 2 Handbags',
    acType: 'Chilled Air Conditioning',
    fuel: 'Petrol / Clean Hybrid',
    bootSpace: '378 Litres',
    badge: 'Most Popular',
    idealFor: 'Daily city commutes, local temple visits, couples & quick airport transfers to Mangaluru/Goa.',
    features: [
      'Soft fabric seating with generous rear legroom',
      'Chilled climate control AC with rear vents',
      'Smooth suspension for coastal highway cruising',
      'High fuel efficiency ensuring budget-friendly rates',
    ],
    fareHint: 'Best Rates on Request',
  },
  {
    id: 'etios',
    name: 'Toyota Etios (Highway Sedan)',
    category: 'sedan',
    categoryLabel: 'Spacious Highway Sedan',
    image: '/images/toyota_etios_sedan_1791655421795.jpg',
    pax: '4 + 1 Passengers',
    luggage: '3 Large Suitcases + 2 Handbags',
    acType: 'High-Power Tropical AC',
    fuel: 'Highway Diesel',
    bootSpace: '592 Litres (Massive Boot)',
    badge: 'Extra Boot Space',
    idealFor: 'Devotees with multiple luggage bags, airport runs, and outstation pilgrimage tours across Karnataka.',
    features: [
      'Massive 592L boot space accommodating big suitcases',
      'Heavy-duty highway suspension with superior stability',
      'Exceptional rear bench space with flat floor board',
      'Reliable Toyota engineering ensuring zero breakdowns',
    ],
    fareHint: 'Best Rates on Request',
  },
  {
    id: 'ertiga',
    name: 'Maruti Suzuki Ertiga (Family MPV)',
    category: 'ertiga',
    categoryLabel: '6-Seater Family MPV',
    image: '/images/suzuki_ertiga_mpv_1791655400635.jpg',
    pax: '6 + 1 Passengers',
    luggage: '3 Medium Bags + Hand Luggage',
    acType: 'Roof-Mounted AC Vents (All 3 Rows)',
    fuel: 'Smart Hybrid Petrol',
    bootSpace: 'Flexible Reclining 3rd Row',
    badge: 'Family Favorite',
    idealFor: 'Joint families, small groups, and temple yatras to Gokarna, Jog Falls, and Kollur Mookambika.',
    features: [
      'Versatile 3-row seating with reclining backrests',
      'Dedicated ceiling-mounted AC blowers for 2nd and 3rd row',
      'Effortless ingress and egress for children and seniors',
      'Cost-effective family pricing balancing comfort and economy',
    ],
    fareHint: 'Best Rates on Request',
  },
  {
    id: 'innova',
    name: 'Toyota Innova Crysta (Luxury MPV)',
    category: 'innova',
    categoryLabel: 'Executive VIP MPV',
    image: '/images/toyota_innova_crysta_1791655410701.jpg',
    pax: '6 + 1 / 7 Passengers',
    luggage: '4 Large Bags + 3 Handbags',
    acType: 'Dual Automatic Climate Control',
    fuel: 'Powerful 2.4L Diesel',
    bootSpace: 'Large Cargo Bay with Roof Carrier Option',
    badge: 'Supreme Luxury',
    idealFor: 'VIP delegates, long highway journeys, corporate retreats, and supreme comfort over Western Ghats curves.',
    features: [
      'Plush middle-row Captain Seats with armrests',
      'Whisper-quiet acoustic cabin insulation',
      'Unrivaled ride quality over mountain roads and ghat bends',
      'Individual reading lamps and smartphone charging ports',
    ],
    fareHint: 'Best Rates on Request',
  },
  {
    id: 'suv',
    name: 'Mahindra XUV700 / Scorpio (Executive SUV)',
    category: 'suv',
    categoryLabel: 'High Ground Clearance SUV',
    image: '/images/suzuki_ertiga_mpv_1791655400635.jpg',
    pax: '6 Passengers',
    luggage: '3 Large Bags',
    acType: 'Dual-Zone Climate Control',
    fuel: 'mHawk Turbo Diesel',
    bootSpace: 'High-Volume Cargo Space',
    badge: 'Western Ghats Ready',
    idealFor: 'Adventure expeditions, Jog Falls, Yana monolithic caves, rainforest trails, and monsoon sightseeing.',
    features: [
      'High ground clearance effortlessly gliding over rugged trails',
      'Commanding high seating position with panoramic window views',
      'Advanced safety chassis and multi-airbag architecture',
      'Potent turbo engine delivering effortless hill climbs',
    ],
    fareHint: 'Best Rates on Request',
  },
  {
    id: 'tempo',
    name: 'Force Tempo Traveller (12–14 Seater)',
    category: 'tempo',
    categoryLabel: 'Group Mini-Coach',
    image: '/images/toyota_innova_crysta_1791655410701.jpg',
    pax: '12 to 14 Passengers',
    luggage: 'Dedicated Rear Trunk & Overhead Racks',
    acType: 'Dual-Compressor AC System',
    fuel: 'Commercial Diesel',
    bootSpace: 'Extra Large Dedicated Luggage Bay',
    badge: 'Large Groups',
    idealFor: 'Pilgrimage samitis, destination weddings, school / college groups, and large joint family reunions.',
    features: [
      'Individual high-back pushback reclining seats',
      'Full standing height interior aisle with wide walkway',
      'High-power dual air-conditioning keeping all 14 guests cool',
      'LED screen entertainment system & mic for tour guides',
    ],
    fareHint: 'Best Rates on Request',
  },
];

export default function FleetPage() {
  const [filter, setFilter] = useState<string>('all');

  const filteredCabs =
    filter === 'all'
      ? FLEET_CABS
      : FLEET_CABS.filter((c) => c.category === filter);

  return (
    <div className="flex flex-col min-h-screen bg-[#f2f7f6]">
      <SEO
        title="Our Taxi Fleet & Specifications | Shrinika Travels"
        description="Browse our verified, sanitized air-conditioned vehicle fleet in Murudeshwar. Sedans, Ertiga MPVs, Toyota Innova Crysta, and Tempo Travellers."
      />

      {/* Hero Header */}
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
            <span>COMMERCIALLY LICENSED &amp; SANITIZED FLEET · MURUDESHWAR</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-black text-white tracking-tight leading-tight max-w-4xl mx-auto mb-4"
          >
            Our Modern &amp; Sanitized Taxi Fleet
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-[#cfe3e4] max-w-3xl mx-auto leading-relaxed mb-8"
          >
            Every vehicle is air-conditioned, vacuumed clean, commercially insured, and driven by polite, police-verified chauffeurs with deep coastal road expertise.
          </motion.p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {[
              { id: 'all', label: 'All Fleet (6)' },
              { id: 'sedan', label: 'Sedans (4 Pax)' },
              { id: 'ertiga', label: 'Ertiga MPV (6 Pax)' },
              { id: 'innova', label: 'Innova Crysta (7 Pax)' },
              { id: 'suv', label: 'Executive SUV' },
              { id: 'tempo', label: 'Tempo Traveller' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#f5a300] text-[#2a1c00] shadow-md scale-105'
                    : 'bg-[#0b2a35]/70 text-[#cfe3e4] border border-[#3a7580]/60 hover:bg-[#10333f]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Vehicle Fleet Cards */}
      <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCabs.map((cab) => (
            <motion.div
              key={cab.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-3xl border border-gray-200/90 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Vehicle Photo Container */}
                <div className="h-56 w-full p-4 bg-gradient-to-b from-gray-50 to-white flex items-center justify-center relative overflow-hidden border-b border-gray-100">
                  <img
                    src={cab.image}
                    alt={cab.name}
                    className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 text-xs font-bold uppercase tracking-wider bg-[#0b2a35] text-white px-3 py-1 rounded-full">
                    {cab.categoryLabel}
                  </span>
                  <span className="absolute top-4 right-4 text-xs font-black bg-[#f5a300] text-[#2a1c00] px-3 py-1 rounded-full shadow-sm">
                    {cab.badge}
                  </span>
                </div>

                {/* Vehicle Specs & Information */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div>
                    <h3 className="font-serif font-bold text-xl text-[#0b2a35] leading-tight mb-1">
                      {cab.name}
                    </h3>
                    <p className="text-xs text-[#5b6b70] leading-relaxed">
                      {cab.idealFor}
                    </p>
                  </div>

                  {/* Core Capacity Specs */}
                  <div className="grid grid-cols-2 gap-2 bg-[#f2f7f6] p-3 rounded-2xl border border-[#d5e2e1] text-xs">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#13606b] shrink-0" />
                      <div>
                        <span className="text-[10px] text-gray-400 block uppercase font-bold">Capacity</span>
                        <span className="font-bold text-[#0b2a35]">{cab.pax}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Luggage className="w-4 h-4 text-[#f5a300] shrink-0" />
                      <div>
                        <span className="text-[10px] text-gray-400 block uppercase font-bold">Luggage</span>
                        <span className="font-bold text-[#0b2a35]">{cab.luggage.split('+')[0]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Feature Checkpoints */}
                  <div className="space-y-1.5 pt-1">
                    {cab.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-gray-600">
                        <Check className="w-3.5 h-3.5 text-[#34d399] shrink-0 mt-0.5 stroke-[3]" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technical Amenities */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <Wind className="w-3.5 h-3.5 text-[#13606b]" />
                      <span>{cab.acType}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Fuel className="w-3.5 h-3.5 text-[#f5a300]" />
                      <span>{cab.fuel}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="p-6 sm:p-7 pt-0 flex flex-col sm:flex-row items-center gap-2.5">
                <a
                  href={`https://wa.me/917353837847?text=${encodeURIComponent(
                    `Hello Shrinika Travels, I would like to book the "${cab.name}" (${cab.categoryLabel}). Please share availability and fare quotes.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-[#f5a300] hover:bg-[#ffb71f] text-dark-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-dark-950" />
                  <span>Book on WhatsApp</span>
                </a>
                <Link
                  href="/get-a-cab"
                  className="w-full sm:w-auto py-3 px-4 rounded-xl border border-gray-300 hover:border-[#0b2a35] text-dark-950 font-bold text-xs flex items-center justify-center gap-1 transition-all"
                >
                  <span>Reserve Online &rarr;</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Fleet Comparison Matrix Table */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#13606b] block mb-2">
            SIDE-BY-SIDE COMPARISON
          </span>
          <h2 className="text-3xl font-serif font-bold text-dark-950">
            Fleet Specifications Matrix
          </h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto mt-2">
            Compare passenger seating, luggage capabilities, and ideal journey profiles at a glance.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-gray-200 shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-dark-950 border-collapse">
              <thead>
                <tr className="bg-[#0b2a35] text-white text-xs font-bold uppercase tracking-wider">
                  <th className="py-4 px-6">Vehicle Class</th>
                  <th className="py-4 px-6">Passenger Capacity</th>
                  <th className="py-4 px-6">Luggage Boot Space</th>
                  <th className="py-4 px-6">Climate AC System</th>
                  <th className="py-4 px-6">Best Suited For</th>
                  <th className="py-4 px-6 text-right">Inquire</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {FLEET_CABS.map((cab) => (
                  <tr key={cab.id} className="hover:bg-amber-50/40 transition-colors">
                    <td className="py-4 px-6 font-bold text-dark-950">
                      <div className="flex items-center gap-2">
                        <Car className="w-4 h-4 text-[#f5a300] shrink-0" />
                        <span>{cab.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium text-gray-700">{cab.pax}</td>
                    <td className="py-4 px-6 text-gray-600">{cab.luggage}</td>
                    <td className="py-4 px-6 text-gray-600">{cab.acType}</td>
                    <td className="py-4 px-6 text-xs text-gray-500 max-w-xs">{cab.idealFor}</td>
                    <td className="py-4 px-6 text-right">
                      <a
                        href={`https://wa.me/917353837847?text=Hello%20Shrinika%20Travels,%20please%20quote%20fare%20for%20${encodeURIComponent(cab.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0b2a35] hover:bg-[#13606b] text-white text-xs font-bold transition-all"
                      >
                        <span>Quote</span>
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

      {/* Fleet Maintenance & Safety Guarantee */}
      <section className="py-16 bg-[#0b2a35] text-white relative overflow-hidden mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5a300] block mb-2">
              UNCOMPROMISED SAFETY STANDARDS
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              The Shrinika Fleet Standard
            </h2>
            <p className="text-[#9db8bb] text-sm max-w-xl mx-auto mt-2">
              Every trip is operated under strict vehicle hygiene and commercial compliance standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#10333f] border border-[#245462] text-center">
              <div className="w-12 h-12 rounded-xl bg-[#f5a300]/20 text-[#f5a300] flex items-center justify-center mx-auto mb-4 border border-[#f5a300]/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-base text-white mb-2">Yellow Board Licensed</h4>
              <p className="text-xs text-[#9db8bb] leading-relaxed">
                100% legal commercial tourist permits with authorized interstate tax compliance across Karnataka and Goa.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#10333f] border border-[#245462] text-center">
              <div className="w-12 h-12 rounded-xl bg-[#34d399]/20 text-[#34d399] flex items-center justify-center mx-auto mb-4 border border-[#34d399]/30">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-base text-white mb-2">Pre-Trip Sanitization</h4>
              <p className="text-xs text-[#9db8bb] leading-relaxed">
                Cabins are thoroughly vacuumed, seat fabric wiped down, and air vents cleaned prior to your arrival.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#10333f] border border-[#245462] text-center">
              <div className="w-12 h-12 rounded-xl bg-[#f5a300]/20 text-[#f5a300] flex items-center justify-center mx-auto mb-4 border border-[#f5a300]/30">
                <Gauge className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-base text-white mb-2">Speed Governors &amp; GPS</h4>
              <p className="text-xs text-[#9db8bb] leading-relaxed">
                Safe, regulated highway speeds with continuous dispatch tracking for total peace of mind on night trips.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#10333f] border border-[#245462] text-center">
              <div className="w-12 h-12 rounded-xl bg-[#34d399]/20 text-[#34d399] flex items-center justify-center mx-auto mb-4 border border-[#34d399]/30">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-base text-white mb-2">Police-Verified Drivers</h4>
              <p className="text-xs text-[#9db8bb] leading-relaxed">
                Courteous local chauffeurs fluent in Kannada, Hindi, and English who drive gently with families and seniors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Immediate Dispatch Call Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-20">
        <div className="rounded-3xl bg-gradient-to-r from-[#0b2a35] via-[#10333f] to-[#0b2a35] text-white p-8 sm:p-12 border border-[#f5a300]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5a300] block">
              INSTANT VEHICLE ALLOCATION
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Need a Cab Dispatched Right Now?
            </h3>
            <p className="text-[#9db8bb] text-sm max-w-xl">
              Call our Murudeshwar central desk for immediate 20-minute vehicle dispatch at Murudeshwar Railway Station, temple gates, or beach resorts.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href="tel:+917353837847"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#f5a300] hover:bg-[#ffb71f] text-dark-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Call +91 73538 37847</span>
            </a>
            <Link
              href="/get-a-cab"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl btn-ghost text-white font-bold text-sm flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10"
            >
              <span>Online Reservation &rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

