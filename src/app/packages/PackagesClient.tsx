'use client';

import React, { useState } from 'react';
import { AutoImageSlider } from '@/components/ui/AutoImageSlider';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Car,
  CheckCircle2,
  Phone,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react';

const TOUR_PACKAGES = [
  {
    id: 'temple-circuit',
    title: 'Coastal Grand Temple Pilgrimage Circuit',
    category: 'pilgrimage',
    categoryLabel: 'Spiritual Yatra',
    duration: '2 Days / 1 Night (Customizable)',
    route: 'Murudeshwar → Idagunji → Gokarna → Kollur → Udupi',
    image: '/images/murdeshwar.png',
    images: ['/images/murdeshwar.png', '/images/idgunji.png', '/images/kolluru.png', '/images/Shri_Krishna_Matha_Udupi.png'],
    badge: 'Most Popular',
    idealVehicle: 'Toyota Innova Crysta / Maruti Ertiga',
    paxRecommendation: '4 to 7 Devotees / Family',
    overview:
      'The definitive spiritual pilgrimage across coastal Karnataka. Visit the iconic Murudeshwar Shiva Temple, Lord Ganapathi at Idagunji, the sacred Atmalinga at Gokarna Mahabaleshwar, Goddess Mookambika at Kollur, and Sri Krishna Mutt in Udupi.',
    highlights: [
      'Darshan assistance & flexible temple waiting time without rush',
      'Comfortable air-conditioned cruising through scenic coastal NH-66',
      'Hygienic vegetarian dining stop suggestions along the way',
      'Driver night halt allowance & interstate permits included',
    ],
    inclusions: ['Clean AC Sanitized Cab', 'Experienced Chauffeur', 'Fuel & Driver Allowance', 'Toll & Parking Support'],
  },
  {
    id: 'netrani-scuba',
    title: 'Netrani Island Scuba Diving & Ocean Adventure',
    category: 'adventure',
    categoryLabel: 'Marine Adventure',
    duration: 'Full Day (8:00 AM – 4:00 PM)',
    route: 'Murudeshwar Main Beach → Netrani Island → Apsarakonda',
    image: '/images/netrani-scuba.jpg',
    images: ['/images/netrani-scuba.jpg', '/images/beach-watersports.jpg'],
    badge: 'High Adrenaline',
    idealVehicle: 'Sedan / Ertiga MPV',
    paxRecommendation: 'Couples, Solo Travelers & Groups',
    overview:
      'Explore India’s premier coral reef diving sanctuary at Netrani Island (Pigeon Island). Crystal-clear turquoise waters teeming with marine life, butterflyfish, stingrays, and coral gardens under certified PADI guidance.',
    highlights: [
      'PADI certified dive master supervision (Zero swimming skills required)',
      'Speedboat transfers to and from Murudeshwar beach',
      'Complimentary 4K underwater video & action photos',
      'Parasailing, jet ski & banana rides optional add-ons',
    ],
    inclusions: ['Scuba Diving Gear & Lifejacket', 'Speedboat Transit', 'Underwater 4K Media', 'Light Snacks & Water'],
  },
  {
    id: 'gokarna-beaches',
    title: 'Gokarna Sacred Trail, Mirjan Fort & Beaches',
    category: 'coastal',
    categoryLabel: 'Coastal & Heritage',
    duration: 'Full Day (~10–12 Hours)',
    route: 'Murudeshwar → Mirjan Fort → Om Beach → Kudle Beach → Gokarna',
    image: '/images/Gokarna beach.png',
    images: ['/images/Gokarna beach.png', '/images/mirjan.png'],
    badge: 'Scenic Coastline',
    idealVehicle: 'Maruti Suzuki Dzire / Toyota Etios / Ertiga',
    paxRecommendation: 'Couples & Family Groups',
    overview:
      'A perfect blend of historical exploration, beach tranquility, and temple blessings. Explore the 16th-century laterite stone Mirjan Fort, unwind at Om and Kudle beaches, and seek blessings at Gokarna Mahabaleshwar Temple.',
    highlights: [
      'Photography walk through the lush green bastions of Mirjan Fort',
      'Relaxation and seaside dining at famous Om Beach cafes',
      'Mahabaleshwar Temple darshan & sunset viewpoint at Kudle Beach',
      'Driver waits patiently while you explore each beach cove',
    ],
    inclusions: ['Private AC Cab for Full Day', 'Doorstep Pickup & Drop', 'Fuel & Driver Bata', 'Flexible Itinerary'],
  },
  {
    id: 'jog-falls',
    title: 'Western Ghats, Rainforests & Jog Falls Tour',
    category: 'nature',
    categoryLabel: 'Western Ghats & Falls',
    duration: 'Full Day (~10–12 Hours)',
    route: 'Murudeshwar → Honnavar → Sharavathi Valley → Jog Falls → Yana',
    image: '/images/jogfalls.png',
    images: ['/images/jogfalls.png', '/images/yana.png', '/images/sharavati.png', '/images/westernghast.png'],
    badge: 'Nature Lover',
    idealVehicle: 'Mahindra XUV700 / Toyota Innova Crysta',
    paxRecommendation: 'Families, Nature Lovers & Photographers',
    overview:
      'Climb the misty Western Ghats to witness India’s magnificent Jog Falls where the Sharavathi river cascades down 830 feet. Continue onwards to the monolithic, prehistoric Yana karst rock formations nestled in dense rainforests.',
    highlights: [
      'Breathtaking viewpoints of Raja, Roarer, Rocket, and Rani cascades',
      'Scenic ghat road drive through evergreen tropical rainforest corridors',
      'Short nature trek to the geological marvel of Yana monolithic rocks',
      'Expert chauffeurs experienced in ghat curve navigation',
    ],
    inclusions: ['High-Ground Clearance AC Vehicle', 'Skilled Ghat Chauffeur', 'Fuel & Driver Allowance', 'Flexible Sightseeing'],
  },
  {
    id: 'airport-express',
    title: 'Mangaluru Airport Express & Scenic Coastal Highway',
    category: 'airport',
    categoryLabel: 'Airport Express',
    duration: 'Direct Non-Stop (~3.5 Hours)',
    route: 'Murudeshwar ⇄ Maravanthe Beach ⇄ Udupi ⇄ Mangaluru (IXE)',
    image: '/images/manglore.png',
    images: ['/images/manglore.png', '/images/maravnte.png', '/images/Shri_Krishna_Matha_Udupi.png'],
    badge: '100% Punctual',
    idealVehicle: 'Maruti Dzire / Toyota Innova Crysta',
    paxRecommendation: 'Business & Flight Travelers',
    overview:
      'Guaranteed on-time airport pickup or drop for Mangaluru International Airport (IXE). Drive along the breathtaking Maravanthe Beach stretch of NH-66 where the Arabian Sea is on your right and the Suparnika River is on your left.',
    highlights: [
      'Punctual early-morning and late-night transfers (24/7 dispatch)',
      'Flight delay monitoring with zero waiting fee for first 60 minutes',
      'Photo stop at spectacular Maravanthe Sea & River highway viewpoint',
      'Door-to-door luggage loading and terminal meet-and-greet',
    ],
    inclusions: ['Spotless AC Sedan or MPV', 'Highway Toll Coordination', 'Driver Night Allowance', 'Zero Flight Delay Penalty'],
  },
  {
    id: 'dharmasthala-kukke',
    title: 'Dharmasthala, Kukke Subramanya & Kateel Yatra',
    category: 'pilgrimage',
    categoryLabel: 'South Kanara Pilgrimage',
    duration: '2 Days / 1 Night',
    route: 'Murudeshwar → Kateel → Dharmasthala Manjunatha → Kukke',
    image: '/images/darmstla.png',
    images: ['/images/darmstla.png', '/images/kukke.png', '/images/katil.png'],
    badge: 'Sacred Seva',
    idealVehicle: 'Toyota Innova Crysta (Plush Captain Seats)',
    paxRecommendation: 'Devotees & Extended Families',
    overview:
      'A deeply revered pilgrimage circuit across Dakshina Kannada. Visit Goddess Durgaparameshwari on the island temple at Kateel, Lord Manjunatha and the Anna Daana Kshetra at Dharmasthala, and the powerful serpent shrine at Kukke Subramanya.',
    highlights: [
      'Smooth coordination around temple sevas and Darshan queues',
      'Spacious luggage space for traditional offerings and pooja items',
      'Plush captain seats ensuring comfort for elderly family members',
      'Assistance with local lodge and dharamshala halts',
    ],
    inclusions: ['Dedicated Innova Crysta Cab', 'Experienced Pilgrim Chauffeur', 'All Fuel & Driver Night Bata', 'Flexible Pooja Timing'],
  },
  {
    id: 'goa-gateway',
    title: 'Murudeshwar to Goa Coastal Gateway Tour',
    category: 'coastal',
    categoryLabel: 'Interstate Tour',
    duration: '1 to 2 Days',
    route: 'Murudeshwar → Karwar Beach → South Goa / North Goa / MOPA',
    image: '/images/goa.png',
    images: ['/images/goa.png', '/images/goaC.png', '/images/karwar.png', '/images/goairpot.png'],
    badge: 'Interstate Drop',
    idealVehicle: 'Sedan / Innova Crysta',
    paxRecommendation: 'Couples, Families & Vacationers',
    overview:
      'Seamless transit between Murudeshwar and Goa with coastal sightseeing on the way. Pause at Karwar’s serene Tagore Beach, Warship Museum, and Kali River Bridge before arriving at your Goa resort or MOPA airport.',
    highlights: [
      'Interstate road tax & border entry permit assistance handled',
      'Scenic lunch break at Karwar seaside seafood restaurants',
      'Direct drop to Panaji, Calangute, Candolim, South Goa, or GOX Airport',
      'Smooth four-lane coastal highway cruising',
    ],
    inclusions: ['Air-Conditioned Intercity Cab', 'Driver Interstate Bata', 'Commercial Taxi Documentation', 'Luggage Care'],
  },
  {
    id: 'custom-package',
    title: 'Custom Coastal Karnataka & Western Ghats Holiday',
    category: 'custom',
    categoryLabel: 'Build Your Own',
    duration: 'Flexible (3 to 6 Days)',
    route: 'Tailored to your family’s wish list and train / flight schedule',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=900',
    badge: '100% Flexible',
    idealVehicle: 'Sedan / Ertiga / Innova Crysta / Tempo Traveller',
    paxRecommendation: 'Any Group Size (1 to 14 Pax)',
    overview:
      'Design your personalized coastal dream holiday! Combine Murudeshwar beach homestays, temple darshans, scuba diving, island cruises, and private taxi transfers into one unified, stress-free itinerary.',
    highlights: [
      'Personalized route planning with local Murudeshwar travel experts',
      'Bundle private homestay rooms & cabs for special discount rates',
      'Freedom to modify stops, departure times, and rest breaks on the go',
      'Single point of contact on WhatsApp from arrival to departure',
    ],
    inclusions: ['Dedicated Vehicle & Driver for Entire Duration', 'Homestay Combo Booking Assistance', 'Customized Route Map', '24/7 Travel Desk Support'],
  },
];

export function PackagesClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredPackages =
    selectedCategory === 'all'
      ? TOUR_PACKAGES
      : TOUR_PACKAGES.filter((p) => p.category === selectedCategory);

  return (
    <div className="flex flex-col min-h-screen bg-[#f2f7f6]">
      <section className="relative pt-32 pb-16 md:pt-36 md:pb-20 bg-gradient-to-b from-[#0b2a35] via-[#0f4552] to-[#13606b] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(245,163,0,0.12)_0,transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#f2f7f6] rounded-t-[2.5rem] z-10" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0b2a35]/80 border border-[#f5a300]/40 text-[#cfe3e4] text-xs font-bold tracking-widest uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#f5a300]" />
            <span>CURATED COASTAL EXPERIENCES · MURUDESHWAR &amp; KARNATAKA</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-black text-white tracking-tight leading-tight max-w-4xl mx-auto mb-4"
          >
            Tour Packages &amp; Sightseeing Circuits
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-[#cfe3e4] max-w-3xl mx-auto leading-relaxed mb-8"
          >
            Spiritual temple yatras, coral reef scuba diving, and Western Ghats waterfall tours with dedicated air-conditioned vehicles and experienced local chauffeurs.
          </motion.p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {[
              { id: 'all', label: 'All Packages (8)' },
              { id: 'pilgrimage', label: 'Temple Circuits' },
              { id: 'adventure', label: 'Scuba & Adventure' },
              { id: 'coastal', label: 'Beaches & Heritage' },
              { id: 'nature', label: 'Western Ghats' },
              { id: 'airport', label: 'Airport Express' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={selectedCategory === tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCategory === tab.id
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

      <section className="relative z-20 pt-6 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPackages.map((pkg) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl border border-gray-200/90 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-60 w-full relative overflow-hidden bg-[#0b2a35]">
                  <AutoImageSlider
                    images={(pkg as { images?: string[] }).images || [pkg.image]}
                    alt={pkg.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a35]/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 text-xs font-bold uppercase tracking-wider bg-[#0b2a35]/90 text-white px-3 py-1 rounded-full border border-white/20">
                    {pkg.categoryLabel}
                  </span>
                  <span className="absolute top-4 right-4 text-xs font-black bg-[#f5a300] text-[#2a1c00] px-3 py-1 rounded-full shadow-md">
                    {pkg.badge}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs font-medium text-[#cfe3e4] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#f5a300]" />
                      <span>{pkg.duration}</span>
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <h2 className="font-serif font-bold text-2xl text-[#0b2a35] leading-tight">
                    {pkg.title}
                  </h2>

                  <div className="p-3 rounded-xl bg-[#f2f7f6] border border-[#d5e2e1] text-xs font-semibold text-[#0b2a35] flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#f5a300] shrink-0 mt-0.5" />
                    <span>{pkg.route}</span>
                  </div>

                  <p className="text-sm text-[#5b6b70] leading-relaxed">
                    {pkg.overview}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#13606b] block">
                      Tour Highlights:
                    </span>
                    {pkg.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#34d399] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <Car className="w-3.5 h-3.5 text-[#f5a300]" />
                      <span><strong>Ideal Cab:</strong> {pkg.idealVehicle}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#13606b]" />
                      <span>{pkg.paxRecommendation}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={`https://wa.me/917353837847?text=${encodeURIComponent(
                    `Hello Shrinika Travels, I would like to inquire about the package: "${pkg.title}" (${pkg.duration}). Please share the exact fare and itinerary options.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-[#f5a300] hover:bg-[#ffb71f] text-dark-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-dark-950" />
                  <span>Inquire on WhatsApp</span>
                </a>
                <Link
                  href={`/get-a-cab?circuit=${encodeURIComponent(pkg.title)}`}
                  className="w-full sm:w-auto py-3 px-4 rounded-xl border border-gray-300 hover:border-[#0b2a35] text-dark-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>Book Cab Online &rarr;</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full mb-20">
        <div className="rounded-3xl bg-gradient-to-r from-[#0b2a35] to-[#13606b] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f5a300] block">
              CUSTOM FAMILY &amp; PILGRIM TOUR BUILDER
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Have a Specific Coastal Itinerary in Mind?
            </h2>
            <p className="text-[#cfe3e4] text-sm max-w-xl">
              Tell us your arrival train/flight, family member count, and temples or beaches you wish to visit. We will design a custom route with verified vehicle and homestay combinations.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs font-bold">
              <Link href="/guides" className="text-[#f5a300] hover:underline">
                Read Coastal Travel Guides &rarr;
              </Link>
              <Link href="/homestays" className="text-[#cfe3e4] hover:text-white underline">
                Explore Murudeshwar Homestays &rarr;
              </Link>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
            <a
              href="tel:+917353837847"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl btn-ghost text-white font-bold text-xs flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10"
            >
              <Phone className="w-4 h-4 text-[#f5a300]" />
              <span>Call +91 73538 37847</span>
            </a>
            <a
              href="https://wa.me/917353837847?text=Hello%20Shrinika%20Travels,%20I%20would%20like%20to%20plan%20a%20custom%20tour%20package."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#f5a300] hover:bg-[#ffb71f] text-dark-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4 fill-dark-950" />
              <span>Plan Custom Tour &rarr;</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

