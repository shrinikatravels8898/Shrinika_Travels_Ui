'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plane, Briefcase, Map, ShieldCheck, Clock, Users, Car, Fuel, Leaf, Zap, 
  Home, Key, Wifi, Utensils, Shield, Sparkles, Phone, CheckCircle2, ChevronDown, 
  Compass, MapPin, Calendar, HelpCircle, Waves, Bike, Anchor, MessageCircle, ArrowRight
} from 'lucide-react';
import SEO from '../../components/seo/SEO';
import { fadeUp, staggerContainer } from '../../animations/variants';
import { Button } from '../../components/ui/Button';
import Link from 'next/link';

const VEHICLE_CATEGORIES = [
  {
    id: 'petrol',
    title: 'Petrol Sedans',
    desc: 'Smooth and reliable petrol-powered vehicles for daily city commutes and local sightseeing.',
    icon: Car,
    image: '/images/suzuki_dzire_sedan_1791655389614.jpg',
    capacity: '3+1 Seater',
    idealFor: 'City & Daily Rides',
    comfort: 'Full AC & Music System'
  },
  {
    id: 'diesel',
    title: 'Highway Diesel Sedans',
    desc: 'Powerful and efficient, ideal for long-distance coastal travel and airport runs.',
    icon: Fuel,
    image: '/images/toyota_etios_sedan_1791655421795.jpg',
    capacity: '4+1 Seater',
    idealFor: 'Outstation & Highway',
    comfort: 'Full AC & Spacious Boot'
  },
  {
    id: 'gas',
    title: 'Family MPV (Ertiga)',
    desc: 'Spacious 6-passenger vehicle offering comfortable, cost-effective family outings.',
    icon: Zap,
    image: '/images/suzuki_ertiga_mpv_1791655400635.jpg',
    capacity: '6+1 Seater',
    idealFor: 'Family & Group Tours',
    comfort: 'Rear AC & Reclining Seats'
  },
  {
    id: 'ev',
    title: 'Luxury MPV (Innova Crysta)',
    desc: 'Premium captain-seat comfort for long-distance highway cruising and corporate delegates.',
    icon: Leaf,
    image: '/images/toyota_innova_crysta_1791655410701.jpg',
    capacity: '7 Seater',
    idealFor: 'Executive & Outstation Travel',
    comfort: 'Plush Captain Seats & Dual AC'
  }
];

const SERVICES = [
  {
    id: 'scuba-diving',
    title: 'Netrani Island Scuba Diving',
    desc: 'Explore India’s premier coral reef diving at Netrani Island (Pigeon Island), Murudeshwar. Certified PADI instructors, speedboat transfers, and underwater 4K photography included.',
    icon: Waves,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
    category: 'water',
    categoryLabel: 'Ocean Adventure',
    badge: 'PADI Certified',
    perks: ['PADI Certified Instructors', 'Speedboat Transfer from Beach', 'Underwater Photos & 4K Video', 'No Swimming Skills Required'],
  },
  {
    id: 'beach-games',
    title: 'Beach Watersports & Games',
    desc: 'Thrilling water adventures right at Murudeshwar Beach: Jet Ski rides, Parasailing, Banana rides, Speedboat cruises, and family beach sports.',
    icon: Compass,
    image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&q=80&w=800',
    category: 'water',
    categoryLabel: 'Beach Action',
    badge: 'High Thrill',
    perks: ['Jet Ski & Speedboat Rides', 'Parasailing over Arabian Sea', 'Life Jackets & Certified Lifeguards', 'Family & Group Packages'],
  },
  {
    id: 'bike-rental',
    title: 'Self-Drive Bike & Scooter Rental',
    desc: 'Explore Murudeshwar, hidden beach coves, and scenic coastal highways at your own pace with well-maintained Honda Activa scooters and Royal Enfield bikes.',
    icon: Bike,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    category: 'rentals',
    categoryLabel: 'Self-Drive',
    badge: 'Doorstep Delivery',
    perks: ['Helmets & Documents Provided', 'Clean, Well-Maintained Fleet', 'Doorstep Delivery to Homestay', 'Daily & Weekly Flexible Rentals'],
  },
  {
    id: 'boat-cruise',
    title: 'Arabian Sea Sunset Boat Cruise',
    desc: 'Mesmerizing evening boat cruises along the Murudeshwar coastline with dolphin spotting and unobstructed ocean views of the giant Shiva statue and Rajagopuram.',
    icon: Anchor,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800',
    category: 'water',
    categoryLabel: 'Coastal Cruise',
    badge: 'Dolphin Spotting',
    perks: ['Sunset Dolphin Spotting', 'Panoramic Shiva Statue Sea Views', 'Private Family Boat Charters', 'Life Jackets Included'],
  },
  {
    id: 'airport',
    title: 'Airport Transfer (24/7)',
    desc: 'Reliable, on-time airport drop-offs and pickups. We track your flight to ensure we are always there when you land at Mangaluru (IXE), Goa (GOX), or Bengaluru (BLR).',
    icon: Plane,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800',
    category: 'taxi',
    categoryLabel: 'Airport Express',
    badge: '100% Punctual',
    perks: ['Zero Toll Surcharge Surprises', 'Flight Delay Monitoring', 'Luggage Loading Assistance', 'Door-to-Door Pickup'],
  },
  {
    id: 'city',
    title: 'Pilgrimage & Temple Tours',
    desc: 'Customized temple and coastal circuits covering Murudeshwar, Gokarna, Kollur Mookambika, Udupi, and Idagunji with courteous local chauffeurs.',
    icon: Map,
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=800',
    category: 'tours',
    categoryLabel: 'Spiritual Trail',
    badge: 'Darshan Assistance',
    perks: ['Knowledgeable Local Drivers', 'Flexible Darshan Waiting', 'Door-to-Door Pickup', 'Multiple Shrine Stops'],
  },
  {
    id: 'corporate',
    title: 'Corporate Travel & Delegations',
    desc: 'Professional chauffeur services for executives, business delegates, and corporate retreats along the coastal corridor.',
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800',
    category: 'taxi',
    categoryLabel: 'Corporate',
    badge: 'GST Invoicing',
    perks: ['GST Invoicing Available', 'Uniformed Chauffeurs', 'Spotless AC Sedans', 'Direct Billing Accounts'],
  },
  {
    id: 'security',
    title: 'VIP & Luxury MPV Transport',
    desc: 'Discreet, high-end transportation with top-tier Toyota Innova Crysta and executive sedans for high-profile clients.',
    icon: ShieldCheck,
    image: '/images/toyota_innova_crysta_1791655410701.jpg',
    category: 'taxi',
    categoryLabel: 'Luxury Travel',
    badge: 'Captain Seats',
    perks: ['Premium Captain Seats', 'Enhanced Sanitization', 'Priority 24/7 Dispatch', 'Chauffeur in Formal Attire'],
  },
  {
    id: 'hourly',
    title: 'Hourly & Daily City Rental',
    desc: 'Book a vehicle with chauffeur by the hour or full day. Perfect for wedding functions, shopping trips, or multi-stop meetings.',
    icon: Clock,
    image: '/images/suzuki_dzire_sedan_1791655389614.jpg',
    category: 'taxi',
    categoryLabel: 'Flexible Cabs',
    badge: 'Unlimited Stops',
    perks: ['Unlimited Stops Allowed', 'Transparent Hourly Rates', 'Driver Allowance Included', 'Local Guide Suggestions'],
  },
  {
    id: 'events',
    title: 'Group & Event Shuttles',
    desc: 'Coordinated multi-vehicle transportation for family celebrations, destination weddings, and tourist groups across Karnataka.',
    icon: Users,
    image: '/images/suzuki_ertiga_mpv_1791655400635.jpg',
    category: 'tours',
    categoryLabel: 'Group Travel',
    badge: 'Multi-Cab Combos',
    perks: ['Multi-Cab Coordination', 'Luggage Carrier Options', 'Pre-Scheduled Timetable', 'Dedicated Coordinator'],
  },
];

const TOUR_CIRCUITS = [
  {
    title: 'Coastal Pilgrimage & Temple Trail',
    route: 'Murudeshwar → Idagunji → Gokarna → Kollur',
    duration: '1 to 2 Days',
    idealCar: 'Dzire / Ertiga / Innova',
    image: 'https://images.unsplash.com/photo-1600100397608-f010e4479e0a?auto=format&fit=crop&q=80&w=900',
    desc: 'Visit the world-famous Murudeshwar Shiva Temple, Lord Ganesha at Idagunji, Mahabaleshwar in Gokarna, and Goddess Mookambika at Kollur with calm, patient drivers.',
    badge: 'Most Popular',
  },
  {
    title: 'Mangaluru International Airport Express',
    route: 'IXE Airport ↔ Udupi / Manipal / Murudeshwar',
    duration: 'Direct Non-Stop (~3.5 hrs)',
    idealCar: 'Sedan / Crysta MPV',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=900',
    desc: 'Seamless highway transfers with meet-and-greet service at Mangaluru Airport. Never worry about missed flights or late night arrivals.',
    badge: 'Fixed Fare',
  },
  {
    title: 'Beaches, Islands & Watersports Circuit',
    route: 'Om Beach → Kudle Beach → Malpe & St. Mary’s',
    duration: 'Full Day Sightseeing',
    idealCar: 'Ertiga / XUV700 / Sedan',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=900',
    desc: 'Experience Karnataka’s most stunning coastal beaches, water adventures, Netrani Island scuba transfers, and picturesque sunset viewpoints.',
    badge: 'Scenic Route',
  },
  {
    title: 'Western Ghats & Waterfalls Explorer',
    route: 'Murudeshwar → Jog Falls → Yana Rocks → Sirsi',
    duration: 'Full Day (~10–12 hrs)',
    idealCar: 'Mahindra XUV700 / Innova',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&q=80&w=900',
    desc: 'Ascend the lush Western Ghats to witness the awe-inspiring Jog Falls, the mysterious monolithic Yana Rocks, and ancient rainforest trails.',
    badge: 'Nature Lover',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose Route or Vehicle',
    desc: 'Select your pickup point, destination, date, and preferred vehicle (Sedan, Ertiga, Innova, or Stay Option).',
  },
  {
    step: '02',
    title: 'Instant Transparent Quote',
    desc: 'Get an immediate, all-inclusive fare quote with zero hidden extras. Confirm via WhatsApp in under 60 seconds.',
  },
  {
    step: '03',
    title: 'Chauffeur Dispatched',
    desc: 'Receive your driver details, phone number, and vehicle registration well ahead of time. Your driver arrives 10 mins early.',
  },
  {
    step: '04',
    title: 'Travel in Luxury & Safety',
    desc: 'Sit back in a clean, air-conditioned cabin. Enjoy smooth highway cruising and safe door-to-door arrival.',
  },
];

export default function ServicesPage() {
  const [serviceCategory, setServiceCategory] = useState<string>('all');

  const filteredServices = serviceCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === serviceCategory);

  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Our Services | Shrinika Travels" 
        description="Explore our range of premium taxi services, homestays, and rented house accommodations with Shrinika Travels." 
      />

      <section className="relative h-[55vh] min-h-[420px] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2000" 
            alt="Shrinika Travels Services" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/80 to-dark-950/60" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/20 border border-primary-500/40 text-primary-400 text-xs font-bold tracking-widest uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary-500" />
            <span>PREMIER TAXI, TOUR CIRCUITS & STAYS</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white drop-shadow-lg mb-4"
          >
            Our Services & Offerings
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-gray-300 max-w-3xl mx-auto text-base sm:text-lg"
          >
            From airport pickups and coastal pilgrimage routes to scenic homestays and furnished villas, explore all the ways we make your journey memorable.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-gray-50 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-500 font-bold tracking-widest uppercase text-xs sm:text-sm block mb-2">WHAT WE OFFER</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-dark-950 mb-4">Comprehensive Travel Solutions</h2>
            <p className="text-gray-500 text-base sm:text-lg">
              Tailored transportation and stay packages designed to meet the highest expectations of punctuality, hygiene, and convenience.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {[
              { label: "All Services", value: "all" },
              { label: "Water & Ocean Adventures", value: "water" },
              { label: "Airport & Taxi Transfers", value: "taxi" },
              { label: "Tours & Sightseeing", value: "tours" },
              { label: "Bike & Scooter Rentals", value: "rentals" },
            ].map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setServiceCategory(cat.value)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                  serviceCategory === cat.value
                    ? "bg-dark-950 text-white shadow-md shadow-dark-950/20"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-primary-500 hover:text-dark-950"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-md hover:shadow-2xl hover:border-primary-500 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Visual Card Cover with Hover Zoom */}
                    <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-dark-950/20 to-transparent" />
                      
                      {/* Top floating badges */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-primary-500 text-dark-950 shadow-md">
                          {service.badge}
                        </span>
                        <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-dark-900/80 backdrop-blur-md text-white border border-white/20">
                          {service.categoryLabel}
                        </span>
                      </div>

                      {/* Floating bottom icon badge */}
                      <div className="absolute -bottom-4 right-6 w-12 h-12 bg-white text-primary-600 rounded-2xl flex items-center justify-center shadow-lg border border-gray-100 group-hover:bg-primary-500 group-hover:text-dark-950 transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>

                    <div className="p-7 pt-8">
                      <h3 className="text-2xl font-serif font-bold text-dark-950 mb-3 group-hover:text-primary-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-6">
                        {service.desc}
                      </p>
                      {service.perks && (
                        <ul className="space-y-2 mb-6 pt-4 border-t border-gray-100">
                          {service.perks.map((perk, i) => (
                            <li key={i} className="flex items-center text-xs font-semibold text-gray-800">
                              <span className="text-emerald-500 font-bold mr-2">✓</span>
                              <span>{perk}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="p-7 pt-0 flex items-center gap-3">
                    <Link href={`/get-a-cab?service=${service.id}`} className="flex-1">
                      <Button className="w-full text-xs font-bold py-3.5 rounded-xl shadow-md">
                        Book Service &rarr;
                      </Button>
                    </Link>
                    <a
                      href={`https://wa.me/917353837847?text=${encodeURIComponent(
                        `Hello Shrinika Travels, I would like to inquire about "${service.title}". Please share pricing and availability.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors"
                      title="WhatsApp Inquiry"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white relative overflow-hidden border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-500 font-bold tracking-widest uppercase text-xs sm:text-sm block mb-2">CURATED ITINERARIES</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-dark-950 mb-4">Popular Outstation & Pilgrimage Packages</h2>
            <p className="text-gray-500 text-base sm:text-lg">
              Explore the most requested sightseeing circuits with experienced local drivers who know the best routes and darshan timings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TOUR_CIRCUITS.map((circuit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white rounded-3xl overflow-hidden border border-gray-200/90 shadow-md hover:shadow-2xl hover:border-primary-500 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-60 w-full overflow-hidden bg-gray-100">
                    <img
                      src={circuit.image}
                      alt={circuit.title}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-dark-950/30 to-transparent" />
                    
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3 py-1 bg-primary-500 text-dark-950 text-xs font-bold rounded-full shadow-md">
                        {circuit.badge}
                      </span>
                      <span className="text-xs font-semibold text-white bg-dark-950/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-primary-400" />
                        {circuit.duration}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-white bg-dark-950/80 backdrop-blur-md p-2.5 rounded-xl border border-white/10">
                        <MapPin className="w-4 h-4 shrink-0 text-primary-400" />
                        <span className="truncate">{circuit.route}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-7">
                    <h3 className="text-2xl font-serif font-bold text-dark-950 mb-3 group-hover:text-primary-600 transition-colors">
                      {circuit.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                      {circuit.desc}
                    </p>

                    <div className="flex items-center justify-between text-xs font-medium text-gray-500 py-3 px-4 rounded-xl bg-gray-50 border border-gray-100">
                      <span>Recommended Fleet:</span>
                      <span className="font-bold text-primary-700">{circuit.idealCar}</span>
                    </div>
                  </div>
                </div>

                <div className="p-7 pt-0 flex items-center gap-4">
                  <Link href={`/get-a-cab?circuit=${encodeURIComponent(circuit.title)}`} className="flex-1">
                    <Button className="w-full font-bold text-xs py-3.5 rounded-xl shadow-md">Book Circuit &rarr;</Button>
                  </Link>
                  <a
                    href={`https://wa.me/917353837847?text=${encodeURIComponent(
                      `Hello Shrinika Travels, I would like to book the "${circuit.title}" (${circuit.route}). Please share rates and details.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors"
                    title="WhatsApp Inquiry"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Showcase with Real Car Imagery */}
      <section className="py-24 bg-gray-50 relative overflow-hidden border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-500 font-bold tracking-widest uppercase text-xs sm:text-sm block mb-2">OUR MODERN FLEET</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-dark-950 mb-4">Well-Maintained, Sanitized Vehicles</h2>
            <p className="text-gray-500 text-base sm:text-lg">
              Choose from compact sedans, spacious Ertiga MPVs, and luxury Toyota Innova Crystas for your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VEHICLE_CATEGORIES.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-primary-500 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="h-44 w-full overflow-hidden bg-gray-50 flex items-center justify-center p-3">
                    <img
                      src={v.image}
                      alt={v.title}
                      className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-serif font-bold text-lg text-dark-950">{v.title}</h4>
                      <span className="text-[11px] font-bold text-primary-600 bg-primary-50 px-2.5 py-0.5 rounded-full">
                        {v.capacity}
                      </span>
                    </div>
                    <p className="text-gray-500 text-xs leading-relaxed mb-4">{v.desc}</p>
                    <div className="space-y-1.5 text-xs text-gray-700 pt-3 border-t border-gray-100">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Comfort:</span>
                        <span className="font-semibold text-dark-900">{v.comfort}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Ideal For:</span>
                        <span className="font-semibold text-dark-900">{v.idealFor}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <Link href="/get-a-cab">
                    <Button variant="outline" className="w-full text-xs font-bold py-2.5 bg-gray-50 border-gray-200 hover:bg-dark-950 hover:text-white">
                      Book This Vehicle
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Homestay Banner (replacing bulky duplicate cards) */}
      <section className="py-20 bg-dark-950 relative overflow-hidden text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-r from-primary-950/60 via-dark-900 to-primary-950/60 p-8 sm:p-12 rounded-3xl border border-primary-500/30 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-2xl text-left">
              <span className="text-primary-500 font-bold tracking-widest uppercase text-xs block mb-2">
                AUTHENTIC COASTAL ACCOMMODATION
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white mb-3">
                Looking for Coastal Homestays or Private Rented Villas?
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Enjoy peaceful stays near Murudeshwar beach with complimentary railway station pickup & drop, authentic Karavali home-cooked meals by local hosts, and self-cooking kitchens with full cooking vessels provided. Short & long stay bookings available.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <Link href="/homestays" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto px-8 py-4 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-primary-500/20">
                  Explore Homestays & Villas &rarr;
                </Button>
              </Link>
              <a
                href="https://wa.me/917353837847?text=Hello%20Shrinika%20Travels,%20I%20am%20interested%20in%20booking%20a%20Homestay%20or%20Rented%20House%20in%20Murudeshwar."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button variant="outline" className="w-full sm:w-auto px-6 py-4 font-bold text-xs uppercase tracking-wider rounded-xl border-gray-700 text-white hover:bg-white hover:text-dark-950">
                  Inquire on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-500 font-bold tracking-widest uppercase text-xs sm:text-sm block mb-2">SIMPLE & FAST</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-dark-950 mb-4">How Your Booking Works</h2>
            <p className="text-gray-500 text-base sm:text-lg">
              From inquiry to door-to-door arrival in 4 transparent steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map((step, idx) => (
              <div key={idx} className="relative p-8 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col justify-between">
                <div>
                  <span className="text-4xl font-serif font-black text-primary-500/40 block mb-4">
                    {step.step}
                  </span>
                  <h3 className="text-xl font-bold font-serif text-dark-950 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-dark-950 text-white relative text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-6">Ready to Book Your Next Journey?</h2>
          <p className="text-gray-300 mb-10 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Reserve your verified taxi or scenic homestay in Murudeshwar today. We ensure prompt pickup and transparent pricing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/get-a-cab">
              <Button size="lg" className="w-full sm:w-auto px-10 py-4 font-bold text-base">Book a Ride Online</Button>
            </Link>
            <a href="tel:7353837847">
              <Button size="lg" variant="outline" className="w-full sm:w-auto px-10 py-4 font-bold text-base border-gray-600 text-white hover:bg-primary-500 hover:text-dark-950">
                Call +91 7353837847
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
