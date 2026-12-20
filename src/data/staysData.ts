import { Stay } from "../types";

export const STAYS_DATA: Stay[] = [
  {
    id: "scenic-homestay",
    slug: "scenic-homestay",
    type: "homestay",
    title: "Shrinika Scenic Family Homestay",
    subtitle:
      "Warm Coastal Hospitality · Close to Beach · Fresh Home-Cooked Food",
    tagline:
      "Peaceful retreat with station pickup/drop, home cooking, and self-cooking vessels",
    badge: "Recommended for Families & Couples",
    location: "Murudeshwar, Coastal Karnataka",
    address:
      "Near Murudeshwar Beach & Temple Road, Murudeshwar, Karnataka 581350",
    rating: 4.9,
    reviewCount: 128,
    startingPrice: "Best Rates on Request",
    priceUnit: "Contact for Availability & Dates",
    guestCapacity: "Up to 6–8 Guests",
    bedroomCount: "3 Rooms (1 BHK · Deluxe AC & Non-AC)",
    bathroomCount: "Attached Bathrooms with 24/7 Geysers",
    heroImage: "/images/shrinika_01.jpeg",
    images: [
      {
        url: "/images/homestay-rooms/room-3-ac.jpg",
        caption: "1 BHK Deluxe AC Bedroom with Wooden Ceiling & Warm Lighting",
        category: "bedroom",
      },
      {
        url: "/images/homestay-rooms/room-1.jpg",
        caption: "1 BHK Deluxe Room with Fresh Linens & Attached Bath",
        category: "bedroom",
      },
      {
        url: "/images/homestay-rooms/room-2.jpg",
        caption: "Spacious 1 BHK Non-AC / AC Room for Families",
        category: "bedroom",
      },
      {
        url: "/images/homestay-rooms/room-4.jpg",
        caption: "Bright & Airy 1 BHK Room with Window View",
        category: "bedroom",
      },
      {
        url: "/images/homestay-rooms/bath-1.jpg",
        caption: "Modern Attached Bathroom with LED Mirror",
        category: "bathroom",
      },
      {
        url: "/images/homestay-rooms/bath-2.jpg",
        caption: "Clean & Hygienic Attached Western Bathroom",
        category: "bathroom",
      },
      {
        url: "/images/homestay-1.jpg",
        caption: "Scenic Greenery & Garden Exterior with Sea Breeze",
        category: "exterior",
      },
      {
        url: "/images/homestay-rooms/utility-washbasin.jpg",
        caption: "Clean Washbasin & Utility Counter Area",
        category: "interior",
      },
      {
        url: "/images/homestay-rooms/terrace-balcony.jpg",
        caption: "Spacious Open Terrace & Evening Sitout with Coconut Grove View",
        category: "exterior",
      },
    ],
    summary:
      "Experience authentic coastal Karavali hospitality just a short stroll from the beach. Features complimentary railway station pickup & drop, fresh home-cooked meals by loving hosts, full cooking vessels & gas stove for self-cooking, and peaceful green surroundings with soothing sea breezes.",
    detailedDescription: [
      "Welcome to Shrinika Scenic Family Homestay, a tranquil coastal retreat located within walking distance of quiet beach stretches and just moments from the iconic Murudeshwar Shiva Temple.",
      "We take pride in offering true home comfort: enjoy hassle-free complimentary pickup and drop from Murudeshwar Railway Station and bus terminal. Savor authentic Karavali vegetarian breakfasts and fresh coastal seafood meals cooked fresh at home by our family hosts.",
      "Prefer to cook your own meals for kids, elderly family members, or personal diet? We provide a dedicated kitchen stocked with complete cooking vessels, pots, pans, gas stove, and utensils. Relax on the breezy balcony listening to the rustling palms and distant Arabian Sea waves.",
      "Our dedicated Shrinika Travels taxi fleet is stationed right on property, ready for Netrani Island scuba diving transfers, beach water sports, temple visits, and outstation trips.",
    ],
    keyHighlights: [
      "Free Murudeshwar Railway Station / Bus Stand Pickup & Drop",
      "Fresh Home-Cooked Food prepared by local hosts (Veg & Coastal Non-Veg)",
      "Complete Cooking Vessels, gas stove & utensils provided for self-cooking",
      "Short walking distance / quick access to quiet sea beach & sunset viewpoints",
      "Spacious AC bedrooms with attached western bathrooms & 24/7 hot water geysers",
      "Standby Shrinika Travels cabs & scooter/bike rental assistance at doorstep",
    ],
    amenityCategories: [
      {
        category: "Food, Cooking & Kitchen",
        items: [
          "Fresh Authentic Home-Cooked Meals by Hosts",
          "Cooking Vessels, Pots & Pans for Self-Cooking",
          "LPG Gas Stove & Kitchen Utensils Provided",
          "Morning Filter Coffee & Herbal Tea",
          "Pure RO Drinking Water",
        ],
      },
      {
        category: "Transport & Beach Access",
        items: [
          "Free Railway Station & Bus Stand Pickup / Drop",
          "Walking Distance / Quick Access to Sea Beach",
          "Standby Taxi Service for Temple & Sightseeing",
          "Bike & Scooter Rental Assistance",
          "Private Car Parking inside Compound",
        ],
      },
      {
        category: "Comfort & Rooms",
        items: [
          "Split Air Conditioning in Bedrooms",
          "Inverter Power Backup",
          "Balcony Sitout with Palm & Sea Breeze",
          "King-Size Spring Mattresses",
          "Luggage Storage Space",
        ],
      },
      {
        category: "Bath & Connectivity",
        items: [
          "Attached Western Bathrooms",
          "24/7 Hot Water Geysers",
          "Free High-Speed Wi-Fi",
          "Daily Housekeeping & Fresh Linens",
          "24/7 Host & Caretaker Support",
        ],
      },
    ],
    roomConfigurations: [
      {
        id: "deluxe-ac-room",
        name: "Deluxe AC Double Room",
        capacity: "2 Adults (+ 1 Child)",
        pricePerNight: "Custom Quote on Request",
        description:
          "King bed, attached western bath with geyser, private balcony, home food & self-cooking access.",
      },
      {
        id: "family-suite",
        name: "Family 2 BHK Suite",
        capacity: "4–5 Guests",
        pricePerNight: "Custom Quote on Request",
        description:
          "Two interconnected AC bedrooms, living lounge, balcony with sea breeze, self-cooking kitchen access.",
      },
      {
        id: "full-homestay-floor",
        name: "Entire 3 BHK Floor",
        capacity: "6–8 Guests",
        pricePerNight: "Custom Quote on Request",
        description:
          "Three AC bedrooms, private hall, full kitchen with cooking vessels, exclusive privacy for families.",
      },
    ],
    houseRules: [
      "Check-in: 12:00 PM | Check-out: 11:00 AM (Early check-in subject to room availability)",
      "Complimentary station pickup/drop: please share train/bus arrival time in advance",
      "Self-cooking kitchen and vessels available for guest use; please keep the area clean after cooking",
      "Govt-issued photo ID required at check-in for adult guests",
      "Family and couple friendly atmosphere; quiet hours from 10:00 PM to 7:00 AM",
    ],
    checkInTime: "12:00 PM",
    checkOutTime: "11:00 AM",
    nearbyAttractions: [
      {
        name: "Murudeshwar Beach & Watersports",
        distance: "1.0 km",
        driveTime: "3 mins",
      },
      {
        name: "Murudeshwar Shiva Temple & Rajagopuram",
        distance: "1.2 km",
        driveTime: "3 mins",
      },
      {
        name: "Netrani Island Scuba Diving Boat Point",
        distance: "1.8 km",
        driveTime: "5 mins",
      },
      {
        name: "Murudeshwar Railway Station (Free Pickup)",
        distance: "1.2 km",
        driveTime: "3 mins",
      },
      {
        name: "Idagunji Maha Ganapathi Temple",
        distance: "18 km",
        driveTime: "25 mins",
      },
      {
        name: "Gokarna (Om Beach & Mahabaleshwar)",
        distance: "54 km",
        driveTime: "1 hr 15 mins",
      },
    ],
    reviews: [
      {
        author: "Kiran Rao",
        location: "Bengaluru",
        rating: 5,
        date: "October 2026",
        comment:
          "Outstanding homestay! Cleanliness was 10/10. The host picked us up from Murudeshwar station on time. The home-cooked neer dosa and fish fry were heavenly, and having cooking vessels to make warm milk and snacks for our toddler was a huge bonus!",
      },
      {
        author: "Ananya Sharma",
        location: "Pune",
        rating: 5,
        date: "September 2026",
        comment:
          "Much better than staying in crowded commercial hotels near the temple. Quiet, green, walking distance to the beach, super hospitable hosts. They also arranged a scooter for us to explore coastal viewpoints.",
      },
      {
        author: "Mahesh Kulkarni",
        location: "Hubballi",
        rating: 5,
        date: "August 2026",
        comment:
          "Stayed with my parents and kids. Very peaceful environment with soothing sea breeze. The self-cooking kitchen with gas stove and cooking vessels made cooking South Indian meals for my elderly parents so convenient.",
      },
    ],
    contactPhone: "+91 7353837847",
    categoryParam: "homestay",
  },
  {
    id: "private-rented-house",
    slug: "private-rented-house",
    type: "rented-house",
    title: "Beachside Villa & Custom Stay Arrangements",
    subtitle:
      "Curated Partner Villas Near Beach · Group Stays · Complete Arrangement",
    tagline:
      "We help arrange verified beachside villas, group stays, and custom accommodations near Murdeshwar Beach",
    badge: "Beachside Villa Arrangements",
    location: "Murudeshwar Coastal Corridor, Karnataka",
    address:
      "Near Murudeshwar Beach Approach Road, Murudeshwar, Karnataka 581350",
    rating: 4.95,
    reviewCount: 94,
    startingPrice: "Best Rates on Request",
    priceUnit: "Contact for Daily, Weekly & Monthly Quotes",
    guestCapacity: "Up to 10–12 Guests",
    bedroomCount: "2 to 3 BHK Independent Villa",
    bathroomCount: "3 Full Bathrooms with Geysers",
    heroImage: "/images/homestay-1.jpg",
    images: [
      {
        url: "/images/rented_house_villa_exterior_1791654105127.jpg",
        caption:
          "Independent Gated Private Villa Exterior & Compound with Sea Breeze",
        category: "exterior",
      },
      {
        url: "/images/rented_house_living_kitchen_1791654114319.jpg",
        caption:
          "Furnished Living Hall, Dining Table & Modular Kitchen with Vessels",
        category: "interior",
      },
      {
        url: "/images/homestay_cozy_bedroom_1791654092190.jpg",
        caption: "Master Air-Conditioned Bedroom with King Bed",
        category: "bedroom",
      },
      {
        url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200",
        caption:
          "Fully Equipped Modular Kitchen with Gas Stove, Vessels & Refrigerator",
        category: "kitchen",
      },
      {
        url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
        caption: "Private Open Terrace with Arabian Sea Sunsets",
        category: "view",
      },
    ],
    summary:
      "Enjoy complete independence and privacy in a standalone, fully furnished gated villa. Features a complete modular kitchen equipped with gas stove and cooking vessels for self-cooking, optional homemade food, free railway station pickup/drop, parking for multiple cars, and easy beach access.",
    detailedDescription: [
      "Shrinika Private Rented House offers the exclusivity of having an entire home to yourself. Situated in a safe, peaceful coastal neighborhood close to Murudeshwar Beach, this property is the premier choice for large families, wedding groups, and workcations.",
      "Cook whatever you love: the kitchen comes fully equipped with a gas stove, pressure cooker, frying pans, kadai, mixer grinder, refrigerator, microwave, and complete dinnerware. Alternatively, authentic Karavali home-cooked meals can be arranged directly from our homestay kitchen.",
      "We provide complimentary pickup and drop from Murudeshwar Railway Station and bus depot. The compound includes secure gated parking for up to 3 cars, private garden lawn, and an open rooftop terrace to watch Arabian Sea sunsets in full privacy.",
    ],
    keyHighlights: [
      "100% exclusive private property — no sharing with strangers",
      "Complete modular kitchen with gas stove, refrigerator & all cooking vessels",
      "Free Murudeshwar Railway Station / Bus Stand Pickup & Drop",
      "Fresh home-cooked Karavali breakfast, lunch & dinner available on request",
      "Quick direct access to beach, sunset views & temple road",
      "Gated private parking for 3+ cars with perimeter security",
    ],
    amenityCategories: [
      {
        category: "Kitchen & Cooking Setup",
        items: [
          "Full Set of Cooking Vessels, Pots & Pans",
          "LPG Gas Stove & Kitchen Chimney",
          "Double-Door Refrigerator & Microwave",
          "Mixer Grinder, Cookware & Complete Dinnerware",
          "RO Drinking Water Purifier",
          "Home-Cooked Food Deliveries Available on Request",
        ],
      },
      {
        category: "Transport & Proximity",
        items: [
          "Free Murudeshwar Railway Station Pickup & Drop",
          "Easy Walk/Drive to Murudeshwar Beach",
          "Standby Taxi (Innova/Ertiga) at Doorstep",
          "Bike & Scooter Rentals on Demand",
          "Secure Gated Parking for 3+ Cars",
        ],
      },
      {
        category: "Living & Leisure",
        items: [
          "Air-Conditioned Living Hall & Bedrooms",
          "55-inch 4K Smart TV & Ultra High-Speed Wi-Fi",
          "Plush L-Shaped Leatherette Sofa & 6-Seater Dining",
          "Private Terrace Sitout with Sunset Sea Views",
          "Private Garden Lawn for Kids to Play",
        ],
      },
      {
        category: "Bedrooms, Baths & Safety",
        items: [
          "King-Size Beds with Orthopedic Mattresses",
          "3 Full Western Bathrooms with 24/7 Geysers",
          "Washing Machine & Drying Rack",
          "Inverter Power Backup",
          "Dedicated Caretaker on Call 24/7",
        ],
      },
    ],
    roomConfigurations: [
      {
        id: "villa-2bhk",
        name: "Full 2 BHK Private Villa",
        capacity: "Up to 6 Guests",
        pricePerNight: "Custom Quote on Request",
        description:
          "Two AC bedrooms, spacious hall, full kitchen with cooking vessels, station pickup & drop.",
      },
      {
        id: "villa-3bhk",
        name: "Full 3 BHK Luxury Villa",
        capacity: "Up to 10–12 Guests",
        pricePerNight: "Custom Quote on Request",
        description:
          "Three AC bedrooms, large living hall, modular kitchen with vessels, terrace with sea view.",
      },
      {
        id: "villa-extended",
        name: "Weekly & Monthly Long Stay Lease",
        capacity: "Flexible Group Size",
        pricePerNight: "Custom Quote on Request",
        description:
          "Special discounted packages for family retreats, corporate groups, and workcations.",
      },
    ],
    houseRules: [
      "Check-in: 1:00 PM | Check-out: 11:00 AM (Flexible upon prior arrangement)",
      "Free railway station/bus pickup provided; please inform your travel schedule",
      "Full self-cooking kitchen and vessels available; please handle appliances with care",
      "Valid photo identification required for all occupants at arrival",
      "Quiet hours from 10:30 PM to preserve residential tranquility",
    ],
    checkInTime: "1:00 PM",
    checkOutTime: "11:00 AM",
    nearbyAttractions: [
      {
        name: "Murudeshwar Beach & Main Gate",
        distance: "1.2 km",
        driveTime: "3 mins",
      },
      {
        name: "Murudeshwar Shiva Temple & Rajagopuram",
        distance: "1.5 km",
        driveTime: "4 mins",
      },
      {
        name: "Murudeshwar Railway Station (Free Pickup)",
        distance: "1.1 km",
        driveTime: "3 mins",
      },
      {
        name: "Netrani Island Scuba Diving Desk",
        distance: "1.8 km",
        driveTime: "5 mins",
      },
      {
        name: "Jog Falls (Famous Waterfalls)",
        distance: "88 km",
        driveTime: "2 hrs 10 mins",
      },
      {
        name: "Mangaluru International Airport (IXE)",
        distance: "155 km",
        driveTime: "3 hrs 30 mins",
      },
    ],
    reviews: [
      {
        author: "Ravi Teja & Family",
        location: "Hyderabad",
        rating: 5,
        date: "October 2026",
        comment:
          "We were a group of 9 people including my grandparents. Having the entire house with our own kitchen and all cooking vessels was a true blessing. Shrinika Travels picked us up from Murudeshwar station for free and arranged cabs for our entire trip!",
      },
      {
        author: "Sunil Shenoy",
        location: "Mangaluru",
        rating: 5,
        date: "September 2026",
        comment:
          "Booked the full villa for a weekend family temple function in Murudeshwar. Excellent parking space for our two cars, peaceful locality, and very close to the beach. The home-cooked food deliveries were delicious.",
      },
      {
        author: "David & Sarah",
        location: "Goa",
        rating: 5,
        date: "July 2026",
        comment:
          "Stayed for a week for a remote workcation. Fast Wi-Fi, great sunset sea views from the terrace, self-cooking kitchen, and complete peace of mind. Highly recommend!",
      },
    ],
    contactPhone: "+91 7353837847",
    categoryParam: "rented-house",
  },
];

export function getStayBySlug(slug: string): Stay | undefined {
  return STAYS_DATA.find((stay) => stay.slug === slug);
}
