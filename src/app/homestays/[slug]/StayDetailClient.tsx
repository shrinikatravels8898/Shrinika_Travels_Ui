'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Star,
  Check,
  Phone,
  Clock,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Share2,
  CheckCircle2,
} from 'lucide-react';
import { Stay } from '../../../types';
import { Button } from '../../../components/ui/Button';

interface StayDetailClientProps {
  stay: Stay;
  otherStays: Stay[];
}

export function StayDetailClient({ stay, otherStays }: StayDetailClientProps) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [selectedRoomId, setSelectedRoomId] = useState(stay.roomConfigurations[0]?.id || '');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [includeCab, setIncludeCab] = useState(true);
  const [copiedShare, setCopiedShare] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const activePhoto = stay.images[selectedPhotoIndex] || stay.images[0];
  const selectedRoom =
    stay.roomConfigurations.find((r) => r.id === selectedRoomId) ||
    stay.roomConfigurations[0];

  const [shareOpen, setShareOpen] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  const getShareUrl = () =>
    typeof window !== 'undefined' ? window.location.href : '';

  const getShareText = () =>
    `Check out ${stay.title} in Murdeshwar — Shrinika Travels`;

  const generateWhatsAppUrl = () => {
    const text = [
      `*Inquiry for ${stay.title}*`,
      `• *Room / Villa Type:* ${selectedRoom ? selectedRoom.name : 'Standard'} (${selectedRoom?.pricePerNight || stay.startingPrice})`,
      `• *Check-in Date:* ${checkInDate || 'Flexible / To be confirmed'}`,
      `• *Check-out Date:* ${checkOutDate || 'Flexible / To be confirmed'}`,
      `• *Number of Guests:* ${guestCount}`,
      `• *Include Standby Cab / Airport Pickup:* ${includeCab ? 'Yes, please share taxi combo options' : 'No, stay only'}`,
      ``,
      `Hello Shrinika Travels, please confirm availability and provide the best package quote for these dates!`,
    ].join('\n');

    return `https://wa.me/917353837847?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="bg-dark-950 text-white pt-28 pb-12 border-b border-gray-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-gray-400 mb-6 flex-wrap">
            <Link href="/" className="hover:text-primary-400 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
            <Link href="/homestays" className="hover:text-primary-400 transition-colors">
              Homestays & Stays
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
            <span className="text-primary-400 font-semibold truncate max-w-[200px] sm:max-w-none">
              {stay.title}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary-500 text-dark-950">
                  {stay.badge}
                </span>
                <span className="text-xs text-gray-300 font-medium">
                  {stay.type === 'homestay' ? 'Boutique Coastal Homestay' : 'Private Gated Villa'}
                </span>
                <div className="flex items-center gap-1.5 bg-dark-900 px-3 py-1 rounded-full text-xs border border-gray-800 text-primary-400">
                  <Star className="w-3.5 h-3.5 fill-primary-400" />
                  <span className="font-bold">{stay.rating}</span>
                  <span className="text-gray-400">({stay.reviewCount} verified reviews)</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-3">
                {stay.title}
              </h1>

              <div className="flex items-center gap-2 text-gray-300 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-primary-500 shrink-0" />
                <span>{stay.address}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 relative">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShareOpen((prev) => !prev)}
                  className="px-4 py-2.5 rounded-xl bg-dark-900 text-gray-300 border border-gray-800 hover:text-white hover:border-gray-600 transition-all text-xs font-bold flex items-center gap-2 cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share Property</span>
                </button>

                {shareOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white text-dark-950 shadow-2xl border border-gray-200 p-2 z-50">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`${getShareText()} ${getShareUrl()}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShareOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold hover:bg-emerald-50 text-dark-900 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600" />
                      <span>Share on WhatsApp</span>
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getShareUrl())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShareOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold hover:bg-blue-50 text-dark-900 transition-colors"
                    >
                      <Share2 className="w-4 h-4 text-blue-600" />
                      <span>Share on Facebook</span>
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(getShareText())}&url=${encodeURIComponent(getShareUrl())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShareOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold hover:bg-gray-100 text-dark-900 transition-colors"
                    >
                      <Share2 className="w-4 h-4 text-gray-800" />
                      <span>Share on X</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        handleCopyLink();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold hover:bg-gray-100 text-dark-900 transition-colors cursor-pointer"
                    >
                      {copiedShare ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span className="text-emerald-600">Link Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-4 h-4 text-gray-500" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              <a
                href="tel:7353837847"
                className="px-5 py-2.5 rounded-xl bg-primary-500 text-dark-950 font-bold hover:bg-primary-400 transition-all text-xs flex items-center gap-2 shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span>Call Caretaker</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-8 space-y-4">
            <div className="relative h-[340px] sm:h-[480px] w-full rounded-3xl overflow-hidden bg-dark-900 shadow-xl border border-gray-200">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.url}
                  src={activePhoto.url}
                  alt={activePhoto.caption}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-white text-xs sm:text-sm">
                <span className="bg-dark-950/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 font-medium">
                  {activePhoto.caption}
                </span>
                <span className="bg-dark-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 font-bold">
                  {selectedPhotoIndex + 1} / {stay.images.length} Photos
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {stay.images.map((img, index) => {
                const isSelected = selectedPhotoIndex === index;

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSelectedPhotoIndex(index)}
                    className={`relative h-20 sm:h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                      isSelected
                        ? 'border-primary-500 scale-[0.98] ring-2 ring-primary-500/30'
                        : 'border-transparent opacity-75 hover:opacity-100 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.caption}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xl space-y-6">
              <div className="border-b border-gray-100 pb-5">
                <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold block mb-1">
                  Availability & Booking
                </span>
                <span className="text-2xl sm:text-3xl font-serif font-black text-primary-600 block">
                  Best Rates on Request
                </span>
                <p className="text-xs text-emerald-700 font-medium mt-1">
                  ✓ Free Murudeshwar station pickup & drop included
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="stay-room-select" className="block text-xs font-bold text-dark-900 uppercase tracking-wider mb-2">
                    Select Room / Villa Setup
                  </label>
                  <select
                    id="stay-room-select"
                    value={selectedRoomId}
                    onChange={(e) => setSelectedRoomId(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs font-semibold text-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white"
                  >
                    {stay.roomConfigurations.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name} ({room.capacity})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="stay-checkin" className="block text-xs font-bold text-dark-900 uppercase tracking-wider mb-1.5">
                      Check-in
                    </label>
                    <div className="relative">
                      <input
                        id="stay-checkin"
                        type="date"
                        min={today}
                        value={checkInDate}
                        onChange={(e) => setCheckInDate(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="stay-checkout" className="block text-xs font-bold text-dark-900 uppercase tracking-wider mb-1.5">
                      Check-out
                    </label>
                    <div className="relative">
                      <input
                        id="stay-checkout"
                        type="date"
                        min={checkInDate || today}
                        value={checkOutDate}
                        onChange={(e) => setCheckOutDate(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="stay-guests" className="block text-xs font-bold text-dark-900 uppercase tracking-wider mb-1.5">
                    Total Guests
                  </label>
                  <select
                    id="stay-guests"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests (Couple / Friends)</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5-6">5 to 6 Guests (Family)</option>
                    <option value="7-10">7 to 10 Guests (Large Family / Group)</option>
                    <option value="10+">10+ Guests (Group Vacation)</option>
                  </select>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCab}
                      onChange={(e) => setIncludeCab(e.target.checked)}
                      className="mt-0.5 rounded text-primary-600 focus:ring-primary-500 w-4 h-4"
                    />
                    <div>
                      <span className="font-bold text-dark-950 block">
                        Add Standby Cab (10% Combo Discount)
                      </span>
                      <span className="text-gray-600">
                        Include temple transfers, station pickups, or Gokarna sightseeing cab.
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block"
                >
                  <Button className="w-full py-4 font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-primary-500/25">
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire / Book on WhatsApp</span>
                  </Button>
                </a>

                <a href={`tel:${stay.contactPhone.replace(/\s+/g, '')}`} className="w-full block">
                  <Button
                    variant="outline"
                    className="w-full py-3.5 font-bold text-xs rounded-xl border-gray-300 text-dark-950 hover:bg-gray-100 flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-primary-600" />
                    <span>Direct Call: {stay.contactPhone}</span>
                  </Button>
                </a>
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2 text-[11px] text-gray-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>No prepayment needed — pay upon check-in</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Caretaker responds on WhatsApp within 10 minutes</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-8 space-y-12">
            <section className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-sm">
              <h2 className="text-2xl font-serif font-bold text-dark-950 mb-6 pb-4 border-b border-gray-100">
                About This Property
              </h2>
              <div className="space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                {stay.detailedDescription.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <h3 className="font-serif font-bold text-dark-950 text-base mb-4">
                  Key Property Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {stay.keyHighlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                      <div className="w-5 h-5 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <div>
                  <h2 className="text-2xl font-serif font-bold text-dark-950">
                    Room Configurations & Pricing
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Select the option that matches your group size.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5" role="radiogroup" aria-label="Room configuration options">
                {stay.roomConfigurations.map((room) => {
                  const isSelected = selectedRoomId === room.id;

                  return (
                    <button
                      key={room.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`text-left p-6 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-primary-500 bg-primary-50/30 shadow-md'
                          : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-gray-200 text-dark-900 inline-block mb-3">
                          {room.capacity}
                        </span>
                        <h3 className="font-serif font-bold text-dark-950 text-lg mb-2">
                          {room.name}
                        </h3>
                        <p className="text-gray-600 text-xs leading-relaxed mb-4">
                          {room.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-gray-200/60 flex items-center justify-between w-full">
                        <div>
                          <span className="text-xs text-emerald-700 font-bold block">
                            ✓ Station Pickup &amp; Vessels
                          </span>
                          <span className="text-[11px] text-gray-500">Inquire for Dates</span>
                        </div>
                        <span
                          className={`text-xs font-bold px-3 py-1.5 rounded-lg ${
                            isSelected
                              ? 'bg-primary-500 text-dark-950'
                              : 'bg-white text-gray-700 border border-gray-200'
                          }`}
                        >
                          {isSelected ? 'Selected' : 'Select'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-sm">
              <h2 className="text-2xl font-serif font-bold text-dark-950 mb-6 pb-4 border-b border-gray-100">
                All Property Amenities
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {stay.amenityCategories.map((cat, idx) => (
                  <div key={idx} className="space-y-3">
                    <h3 className="font-serif font-bold text-base text-dark-950 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary-500" />
                      <span>{cat.category}</span>
                    </h3>
                    <ul className="space-y-2">
                      {cat.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-center gap-2 text-xs text-gray-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-sm">
              <h2 className="text-2xl font-serif font-bold text-dark-950 mb-6 pb-4 border-b border-gray-100">
                Proximity & Nearby Attractions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {stay.nearbyAttractions.map((attraction, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                    <span className="text-[11px] font-bold text-primary-600 block mb-1">
                      {attraction.distance} • {attraction.driveTime}
                    </span>
                    <h4 className="font-bold text-dark-950 text-sm mb-1">{attraction.name}</h4>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-sm">
              <h2 className="text-2xl font-serif font-bold text-dark-950 mb-6 pb-4 border-b border-gray-100">
                House Policies & Rules
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <span className="text-xs text-gray-400 font-semibold block">Check-in Time</span>
                  <span className="font-serif font-bold text-lg text-dark-950">{stay.checkInTime}</span>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <span className="text-xs text-gray-400 font-semibold block">Check-out Time</span>
                  <span className="font-serif font-bold text-lg text-dark-950">{stay.checkOutTime}</span>
                </div>
              </div>
              <ul className="space-y-3">
                {stay.houseRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-serif font-bold text-dark-950">
                    Guest Reviews & Ratings
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Read verified guest feedback and ratings on Google.
                  </p>
                </div>
                <a
                  href="https://www.google.com/search?q=Shrinika+Homestay+Murdeshwar&stick=H4sIAAAAAAAA_-NgU1I1qDBOSko2MTc2MTIxTEoxTTK3MqhItTQ2NzUyNrY0SkqzAMosYpUJzijKzMvMTlTwyM9NLS5JrFTwLS1KSS3OKE8sAgA4oEC4SAAAAA&hl=en&mat=CVlTpsBYCQdcElcB88OiL1BaGrFq3bjNKG8ETaqpFguAKLFmLvN1QBFFv_lX7MHdjNhhldEFV694L0EKUrbDy38jc3YjauEG-vGz4tx33qJroThjwlouJPOogBUep6rZKO0&authuser=0&ved=1t:350944#mpd=~6631279253120242521/customers/reviews"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-dark-950 text-white hover:bg-primary-500 hover:text-dark-950 font-bold text-xs sm:text-sm transition-colors shrink-0"
                >
                  View Google Reviews
                </a>
              </div>
            </section>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-dark-950 text-white border border-gray-800 shadow-xl">
                <span className="text-primary-500 font-bold tracking-widest uppercase text-xs block mb-2">
                  INTEGRATED TRANSPORT
                </span>
                <h3 className="font-serif font-bold text-xl mb-3">
                  Need Cab Pickup or Sightseeing?
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed mb-6">
                  Shrinika Travels has a dedicated fleet stationed near the homestay. Get punctual pickups from Murudeshwar Railway Station, Mangaluru Airport, or book day tours to Gokarna and Jog Falls.
                </p>
                <Link href="/get-a-cab">
                  <Button className="w-full py-3 font-bold text-xs rounded-xl">
                    Check Cab Rates
                  </Button>
                </Link>
              </div>

              <div className="p-6 rounded-3xl bg-primary-50 border border-primary-200">
                <h4 className="font-serif font-bold text-dark-950 text-base mb-2">
                  Have Questions Before Booking?
                </h4>
                <p className="text-xs text-gray-700 leading-relaxed mb-4">
                  Talk directly to our local manager for custom check-in timings, meal requests, or multi-day family discounts.
                </p>
                <a
                  href={`tel:${stay.contactPhone.replace(/\s+/g, '')}`}
                  className="font-bold text-xs text-primary-700 hover:text-primary-800 flex items-center gap-1.5"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {stay.contactPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {otherStays.length > 0 && (
          <div className="pt-12 border-t border-gray-200">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-primary-600 font-bold tracking-widest uppercase text-xs block mb-1">
                EXPLORE ALTERNATIVES
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-950">
                Other Accommodations in Murudeshwar
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {otherStays.map((other) => (
                <div
                  key={other.id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={other.heroImage}
                      alt={other.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full bg-primary-500 text-dark-950">
                      {other.type === 'homestay' ? 'Homestay' : 'Private Villa'}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <h4 className="font-serif font-bold text-lg text-dark-950 mb-2">
                        {other.title}
                      </h4>
                      <p className="text-xs text-gray-500 line-clamp-2 mb-4">
                        {other.summary}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-700">
                        Station Pickup & Vessels Included
                      </span>
                      <Link href={`/homestays/${other.slug}`}>
                        <Button size="sm" className="font-bold text-xs px-4">
                          View Details &rarr;
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

