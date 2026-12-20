'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  MapPin,
  Star,
  Users,
  Bed,
  Bath,
  Check,
  Sparkles,
  ArrowRight,
  Coffee,
  Utensils,
  Car,
  MessageCircle,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { STAYS_DATA } from '../../data/staysData';
import { StayType } from '../../types';

export function HomestaysClient() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState<'all' | StayType>('all');

  const filteredStays =
    selectedFilter === 'all'
      ? STAYS_DATA
      : STAYS_DATA.filter((stay) => stay.type === selectedFilter);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative min-h-[60vh] flex items-center justify-center pt-28 pb-20 bg-dark-950 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/homestay_scenic_exterior_1791654079456.jpg"
            alt="Murudeshwar Homestays & Stays"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/85 to-dark-950/60" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/20 border border-primary-500/40 text-primary-400 text-xs font-bold tracking-widest uppercase mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary-500" />
            <span>AUTHENTIC COASTAL HOSPITALITY · MURUDESHWAR, KARNATAKA</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white drop-shadow-lg mb-6 leading-tight"
          >
            Homestays &amp; Furnished Rented Houses
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-gray-300 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed mb-8"
          >
            Escape the rush of commercial hotels. Enjoy serene valley breezes, spotlessly clean AC rooms, delicious home-cooked Karavali meals, and full private villas equipped with modular kitchens—just minutes from Murudeshwar Temple and Beach.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-300"
          >
            <div className="flex items-center gap-1.5 bg-dark-900/80 px-4 py-2 rounded-full border border-gray-800">
              <Car className="w-4 h-4 text-primary-500" />
              <span>Free Station Pickup &amp; Drop</span>
            </div>
            <div className="flex items-center gap-1.5 bg-dark-900/80 px-4 py-2 rounded-full border border-gray-800">
              <Utensils className="w-4 h-4 text-primary-500" />
              <span>Authentic Home-Cooked Food</span>
            </div>
            <div className="flex items-center gap-1.5 bg-dark-900/80 px-4 py-2 rounded-full border border-gray-800">
              <Coffee className="w-4 h-4 text-primary-500" />
              <span>Kitchen with Cooking Vessels Provided</span>
            </div>
            <div className="flex items-center gap-1.5 bg-dark-900/80 px-4 py-2 rounded-full border border-gray-800">
              <MapPin className="w-4 h-4 text-primary-500" />
              <span>Close Beach Access &amp; Sea Breeze</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-12 border-b border-gray-100 sticky top-16 z-30 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-primary-600 font-bold tracking-widest uppercase text-xs block mb-1">
                ACCOMMODATION CHOICES
              </span>
              <h2 className="text-2xl font-serif font-bold text-dark-950">
                Choose Your Preferred Stay
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-gray-100 rounded-xl">
              <button
                type="button"
                aria-pressed={selectedFilter === 'all'}
                onClick={() => setSelectedFilter('all')}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedFilter === 'all'
                    ? 'bg-dark-950 text-white shadow-md'
                    : 'text-gray-600 hover:text-dark-950'
                }`}
              >
                All Stays ({STAYS_DATA.length})
              </button>
              <button
                type="button"
                aria-pressed={selectedFilter === 'homestay'}
                onClick={() => setSelectedFilter('homestay')}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedFilter === 'homestay'
                    ? 'bg-primary-500 text-dark-950 shadow-md'
                    : 'text-gray-600 hover:text-dark-950'
                }`}
              >
                Family Homestay
              </button>
              <button
                type="button"
                aria-pressed={selectedFilter === 'rented-house'}
                onClick={() => setSelectedFilter('rented-house')}
                className={`px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedFilter === 'rented-house'
                    ? 'bg-primary-500 text-dark-950 shadow-md'
                    : 'text-gray-600 hover:text-dark-950'
                }`}
              >
                Private Rented House
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 flex-grow">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredStays.map((stay, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <motion.div
                key={stay.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => router.push(`/homestays/${stay.slug}`)}
                className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  <div
                    className={`lg:col-span-6 relative h-[360px] sm:h-[420px] lg:h-auto overflow-hidden ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <img
                      src={stay.heroImage}
                      alt={stay.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-black/20" />

                    <div className="absolute top-6 left-6">
                      <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-primary-500 text-dark-950 shadow-md">
                        {stay.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                      <div className="flex items-center gap-2 bg-dark-950/70 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs border border-white/10">
                        <MapPin className="w-3.5 h-3.5 text-primary-400" />
                        <span>{stay.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-dark-950/70 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs border border-white/10">
                        <span className="font-bold">Visited by 100+ families</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold text-primary-600 uppercase tracking-widest">
                          {stay.type === 'homestay' ? 'Boutique Homestay' : 'Private Gated Villa'}
                        </span>
                        <span className="text-gray-300">•</span>
                        <span className="text-xs text-gray-500">{stay.tagline}</span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-950 mb-3 hover:text-primary-600 transition-colors">
                        <Link href={`/homestays/${stay.slug}`}>{stay.title}</Link>
                      </h3>

                      <p className="text-gray-600 text-sm leading-relaxed mb-6">
                        {stay.summary}
                      </p>

                      <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100 mb-6 text-center text-xs">
                        <div className="flex flex-col items-center">
                          <Users className="w-4 h-4 text-primary-500 mb-1" />
                          <span className="text-gray-400 font-medium">Capacity</span>
                          <span className="font-bold text-dark-900">{stay.guestCapacity}</span>
                        </div>
                        <div className="flex flex-col items-center border-x border-gray-200">
                          <Bed className="w-4 h-4 text-primary-500 mb-1" />
                          <span className="text-gray-400 font-medium">Bedrooms</span>
                          <span className="font-bold text-dark-900">{stay.bedroomCount}</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <Bath className="w-4 h-4 text-primary-500 mb-1" />
                          <span className="text-gray-400 font-medium">Bathrooms</span>
                          <span className="font-bold text-dark-900">{stay.bathroomCount}</span>
                        </div>
                      </div>

                      <div className="space-y-2 mb-8">
                        {stay.keyHighlights.slice(0, 3).map((item, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs text-gray-700">
                            <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3" />
                            </div>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-gray-400 block font-semibold">
                          Pricing &amp; Inquiries
                        </span>
                        <span className="text-xl sm:text-2xl font-serif font-black text-primary-600 block">
                          Best Rates on Request
                        </span>
                        <span className="text-[11px] text-emerald-600 font-semibold block">
                          ✓ Includes Free Station Pickup &amp; Drop
                        </span>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <Link href={`/homestays/${stay.slug}`} className="flex-1 sm:flex-initial">
                          <Button className="w-full sm:w-auto px-6 py-3.5 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-primary-500/20">
                            <span>View Full Details &amp; Photos</span>
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </Link>
                        <a
                          href={`https://wa.me/917353837847?text=${encodeURIComponent(
                            `Hello Shrinika Travels, I would like to check availability and get the best rate quote for ${stay.title}. Please share available dates.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="shrink-0 p-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors"
                          title={`WhatsApp inquiry for ${stay.title}`}
                          aria-label={`WhatsApp inquiry for ${stay.title}`}
                        >
                          <MessageCircle className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-dark-950 text-white relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-r from-primary-950/60 via-dark-900 to-primary-950/60 p-8 sm:p-12 rounded-3xl border border-primary-500/30 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-primary-500 font-bold tracking-widest uppercase text-xs block mb-2">
                EXCLUSIVE TRAVEL PACKAGE
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white mb-4">
                Stay + Taxi Combo Discount
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Book your accommodation with Shrinika Travels and receive an exclusive 10% discount on local temple sightseeing and outstation cab trips to Gokarna, Jog Falls, Udupi, and Mangaluru Airport.
              </p>
              <div className="flex flex-wrap gap-4 mt-3 text-xs font-bold">
                <Link href="/packages" className="text-primary-400 hover:underline">
                  View Coastal Tour Packages &rarr;
                </Link>
                <Link href="/guides/best-places-to-stay-near-murudeshwar" className="text-gray-300 hover:text-white underline">
                  Read Murudeshwar Stay Guide &rarr;
                </Link>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <a
                href="https://wa.me/917353837847?text=Hello%20Shrinika%20Travels,%20I%20would%20like%20to%20book%20a%20Stay%20+%20Taxi%20Combo%20Package%20for%20Murudeshwar."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full sm:w-auto px-8 py-3.5 font-bold rounded-xl text-xs flex items-center justify-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Stay + Cab Combo</span>
                </Button>
              </a>
              <a href="tel:7353837847">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto px-8 py-3.5 font-bold rounded-xl text-xs border-gray-700 text-white hover:bg-white hover:text-dark-950"
                >
                  Call +91 7353837847
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white relative">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-500 font-bold tracking-widest uppercase text-xs sm:text-sm block mb-2">
              WHY CHOOSE SHRINIKA STAYS
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-dark-950 mb-4">
              Your Peace of Mind is Our Priority
            </h2>
            <p className="text-gray-500 text-base">
              Carefully curated hospitality that balances coastal serenity, hygienic comfort, and effortless local transport.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-6">
                  <Car className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-lg text-dark-950 mb-2">
                  Free Station Pickup &amp; Drop
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">
                  Complimentary pickup &amp; drop from Murudeshwar Railway Station and bus depot. Arrive relaxed without negotiating with local autos.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-6">
                  <Utensils className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-lg text-dark-950 mb-2">
                  Fresh Home-Cooked Food
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">
                  Enjoy hot authentic Karavali cuisine prepared with love by local hosts: fluffy neer dosa, coastal fish fry, and pure vegetarian thalis.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-6">
                  <Coffee className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-lg text-dark-950 mb-2">
                  Self-Cooking with Vessels
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">
                  Full modular kitchen equipped with gas stove, pressure cooker, pots, pans, and dinnerware so you can cook your own family meals anytime.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center mb-6">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-lg text-dark-950 mb-2">
                  Beach Access &amp; Sea Breeze
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">
                  Just a short walk to quiet coastal shores. Unwind with fresh Arabian Sea breezes and gorgeous sunset viewpoints in total tranquility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

