export type VehicleCategory = 'hybrid' | 'town' | 'limousine' | 'suv';

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  category: VehicleCategory;
  images: string[];
  passengerCapacity: number;
  luggageCapacity: number;
  hasAC: boolean;
  features: string[];
  pricing: {
    perKm: number;
    hourly: number;
    airportTransfer: number;
    outstation: number;
    baseRate: number;
  };
  description: string;
  specs: Record<string, string>;
  logo: string;
}

export interface BookingFormData {
  pickup: string;
  drop: string;
  date: Date | undefined;
  time: string;
  passengers: number;
  vehicleCategoryId: string;
  specialRequests?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  review: string;
  photo?: string;
  date: string;
}

export type StayType = 'homestay' | 'rented-house';

export interface StayRoomOption {
  id: string;
  name: string;
  capacity: string;
  pricePerNight: string;
  description: string;
}

export interface StayReview {
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
}

export interface StayNearbyAttraction {
  name: string;
  distance: string;
  driveTime: string;
}

export interface StayAmenityCategory {
  category: string;
  items: string[];
}

export interface StayImage {
  url: string;
  caption: string;
  category: 'exterior' | 'interior' | 'bedroom' | 'kitchen' | 'view' | 'bathroom';
}

export interface Stay {
  id: string;
  slug: string;
  type: StayType;
  title: string;
  subtitle: string;
  tagline: string;
  badge: string;
  location: string;
  address: string;
  rating: number;
  reviewCount: number;
  startingPrice: string;
  priceUnit: string;
  guestCapacity: string;
  bedroomCount: string;
  bathroomCount: string;
  heroImage: string;
  images: StayImage[];
  summary: string;
  detailedDescription: string[];
  keyHighlights: string[];
  amenityCategories: StayAmenityCategory[];
  roomConfigurations: StayRoomOption[];
  houseRules: string[];
  checkInTime: string;
  checkOutTime: string;
  nearbyAttractions: StayNearbyAttraction[];
  reviews: StayReview[];
  contactPhone: string;
  categoryParam: string;
}
