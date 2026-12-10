'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShieldCheck, Mail, Phone, MapPin, ArrowLeft } from 'lucide-react';

interface LegalPageContentProps {
  title: string;
}

export function LegalPageContent({ title }: LegalPageContentProps) {
  const isPrivacy = title.toLowerCase().includes('privacy');
  const isRefund = title.toLowerCase().includes('refund');
  const isTerms = title.toLowerCase().includes('terms');

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <section className="relative pt-32 pb-24 flex-grow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#13606b] hover:text-[#0b2a35] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 sm:p-12 md:p-16 rounded-3xl border border-gray-200/90 shadow-xl"
          >
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-primary-600 mb-3">
              <ShieldCheck className="w-4 h-4 text-primary-500" />
              <span>Shrinika Travels · Official Legal Policy</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-dark-950 mb-6 pb-6 border-b border-gray-100">
              {title}
            </h1>

            <div className="text-gray-600 space-y-8 leading-relaxed text-sm sm:text-base">
              {isPrivacy && (
                <>
                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">1. Information We Collect</h2>
                    <p className="mb-2">
                      When you book a cab, inquire about homestays, or contact Shrinika Travels, we collect the necessary personal information required to safely and reliably fulfill your transportation and hospitality requests. This includes:
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-gray-500">
                      <li>Your full name and contact telephone/WhatsApp number.</li>
                      <li>Travel itinerary: pickup location, destination, travel dates, and scheduled pickup timings.</li>
                      <li>Passenger count, luggage capacity requirements, and specific vehicle category preferences.</li>
                      <li>Government photo ID details (Aadhaar, Passport, or Voter ID) exclusively when checking into our homestays and private rental properties in accordance with local hospitality regulations.</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">2. How We Use Your Information</h2>
                    <p className="mb-2">Your information is used strictly to:</p>
                    <ul className="list-disc pl-5 space-y-1 text-gray-500">
                      <li>Coordinate your taxi dispatch, assign designated local chauffeurs, and share vehicle registration details.</li>
                      <li>Send instant booking confirmations, fare receipts, and live driver updates via WhatsApp or SMS.</li>
                      <li>Ensure punctual doorstep pickup at railway stations (Murudeshwar MRDW, Bhatkal, Honnavar) and airports (Mangaluru IXE, Goa GOI/GOX).</li>
                      <li>Respond to customer support inquiries and provide 24/7 travel desk assistance.</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">3. Data Protection &amp; Confidentiality</h2>
                    <p>
                      Shrinika Travels does <strong>not sell, rent, or trade</strong> your personal information to third-party telemarketers or external commercial aggregators. Your contact details are shared only with the assigned verified chauffeur strictly for pickup coordination.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">4. WhatsApp Communications</h2>
                    <p>
                      By submitting an inquiry or fare request on our website, you consent to receive direct WhatsApp messages or phone calls from our official Murudeshwar dispatch desk (+91 7353837847) regarding your travel reservation. You may opt out of future notifications at any time by replying &quot;STOP&quot;.
                    </p>
                  </div>
                </>
              )}

              {isRefund && (
                <>
                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">1. Flexible Cancellation Policy</h2>
                    <p className="mb-2">
                      At Shrinika Travels, we recognize that travel plans can change unexpectedly. We provide clear, customer-friendly cancellation guidelines:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-gray-500">
                      <li><strong>Local Cabs &amp; Station Pickups:</strong> Free cancellation up to <strong>2 hours</strong> before the scheduled pickup time with zero cancellation fee.</li>
                      <li><strong>Outstation &amp; Airport Transfers:</strong> Free cancellation up to <strong>6 hours</strong> prior to departure. Cancellations made within 6 hours may incur a nominal driver mobilization fee.</li>
                      <li><strong>Homestay &amp; Villa Stays:</strong> Full refund for cancellations made at least <strong>48 hours</strong> prior to standard check-in (12:00 PM). Cancellations made within 48 hours are eligible for free date rescheduling based on room availability.</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">2. Train &amp; Flight Delay Guarantee</h2>
                    <p>
                      If your train (arriving at Murudeshwar, Bhatkal, or Honnavar) or flight (at Mangaluru IXE or Goa GOI/GOX) is delayed, our dispatch desk monitors the arrival status. Your assigned driver will wait with <strong>zero extra waiting fee</strong> for the first 60 minutes after actual arrival.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">3. Vehicle Breakdown &amp; Replacement Assurance</h2>
                    <p>
                      In the rare event of a mechanical breakdown or road impediment, Shrinika Travels guarantees an immediate standby substitute vehicle dispatched from our coastal fleet at no additional cost to you. If a suitable replacement cannot be arranged within 45 minutes, a 100% full refund for the affected leg of the journey is issued immediately.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">4. Weather &amp; Sea Conditions (Watersports &amp; Scuba)</h2>
                    <p>
                      For ocean activities such as Netrani Island scuba diving or beach sports, activities are subject to Coast Guard permissions and maritime sea safety. If a trip is cancelled due to rough sea conditions or inclement weather, a 100% full refund or complimentary reschedule is provided.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">5. Refund Processing Timeline</h2>
                    <p>
                      Approved refunds are processed via UPI (Google Pay, PhonePe, Paytm) or original bank transfer within <strong>24 to 48 hours</strong>.
                    </p>
                  </div>
                </>
              )}

              {isTerms && (
                <>
                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">1. Service Agreement &amp; Bookings</h2>
                    <p>
                      Shrinika Travels operates verified tourist taxi services, outstation cabs, homestay accommodations, and guided coastal tours in and around Murudeshwar, Karnataka. A booking is deemed confirmed upon mutual acceptance via our online booking engine, phone hotline, or WhatsApp communication.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">2. Passenger Responsibilities &amp; Code of Conduct</h2>
                    <p className="mb-2">To maintain safety and comfort across our vehicle fleet:</p>
                    <ul className="list-disc pl-5 space-y-1 text-gray-500">
                      <li>Smoking, tobacco chewing, and consumption of illicit substances are strictly prohibited inside all air-conditioned vehicles and homestay premises.</li>
                      <li>Passengers must wear seatbelts at all times during highway cruising in compliance with Indian Motor Vehicle regulations.</li>
                      <li>Please ensure all personal luggage and valuables are checked before alighting. Shrinika Travels is not liable for items left unattended, though our drivers make every effort to return forgotten articles immediately.</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">3. Tolls, Parking &amp; State Border Permits</h2>
                    <p>
                      Unless expressly booked as an all-inclusive package, government toll charges, temple parking fees, and interstate state entry permits (e.g., crossing into Goa or Maharashtra) are payable at actuals. All applicable charges are communicated transparently before your journey begins.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-xl font-serif font-bold text-dark-900 mb-3">4. Force Majeure &amp; Legal Jurisdiction</h2>
                    <p>
                      Shrinika Travels shall not be held liable for travel delays caused by unavoidable circumstances, including natural landslides in the Western Ghats, extreme monsoon flooding, civic strikes, or sudden police road diversions. All contracts and disputes are subject to the jurisdiction of the courts of Bhatkal / Karwar, Karnataka.
                    </p>
                  </div>
                </>
              )}

              <div className="pt-8 border-t border-gray-100 bg-gray-50 -mx-8 -mb-8 sm:-mx-12 sm:-mb-12 md:-mx-16 md:-mb-16 p-8 sm:p-12 rounded-b-3xl">
                <h3 className="text-lg font-serif font-bold text-dark-900 mb-2">Have Questions Regarding This Policy?</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Our travel support desk is available 24 hours a day to assist you with any questions or clarifications.
                </p>
                <div className="flex flex-wrap gap-4 text-sm font-semibold">
                  <a
                    href="tel:+917353837847"
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700"
                  >
                    <Phone className="w-4 h-4 text-primary-500" />
                    <span>+91 73538 37847</span>
                  </a>
                  <a
                    href="mailto:shrinikatravels8898@gmail.com"
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700"
                  >
                    <Mail className="w-4 h-4 text-primary-500" />
                    <span>shrinikatravels8898@gmail.com</span>
                  </a>
                  <div className="inline-flex items-center gap-2 text-gray-400">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>Bastimakki, Doddbalse, Murdesawar, Bailur, Karnataka 581350</span>
                  </div>
                </div>
                <div className="mt-4 text-xs text-gray-400">
                  Last updated &amp; verified: November 2026.
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default LegalPageContent;
