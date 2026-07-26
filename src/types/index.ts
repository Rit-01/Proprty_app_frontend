export type ListingType = 'buy' | 'rent' | 'commercial' | 'projects';

export type PropertyType = 
  | 'Apartment / Flat'
  | 'Independent Villa'
  | 'Penthouse'
  | 'Builder Floor'
  | 'Studio Flat'
  | 'Commercial Office'
  | 'Plot / Land';

export type BHKType = '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK' | '5+ BHK';
export type FurnishingType = 'Fully Furnished' | 'Semi-Furnished' | 'Unfurnished';
export type PossessionStatus = 'Ready to Move' | 'Under Construction' | 'New Launch';

export interface PropertyAgent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  phone: string;
  email: string;
  agency: string;
  experienceYears: number;
  activeListings: number;
}

export interface NearbyPlace {
  name: string;
  category: 'School' | 'Hospital' | 'Metro' | 'Shopping' | 'Park' | 'IT Park';
  distance: string; // e.g. '0.8 km'
  time: string; // e.g. '5 mins walk'
}

export interface FloorPlan {
  id: string;
  title: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  price: number;
}

export interface Property {
  id: string;
  title: string;
  tagline: string;
  description: string;
  price: number; // Stored in INR rupees (e.g., 34500000 = 3.45 Cr)
  pricePerSqft: number;
  listingType: ListingType;
  propertyType: PropertyType;
  bhk: BHKType;
  furnishing: FurnishingType;
  possessionStatus: PossessionStatus;
  reraId?: string; // e.g., 'P51900012345'
  isReraVerified: boolean;
  isOwnerListing: boolean; // Zero Brokerage tag
  isVastuCompliant: boolean;
  facingDirection?: 'East' | 'North-East' | 'North' | 'West';
  address: {
    street: string;
    neighborhood: string;
    city: 'Mumbai' | 'Bengaluru' | 'Delhi NCR' | 'Hyderabad' | 'Pune' | 'Goa' | 'Chennai';
    state: string;
    pincode: string;
    coordinates: { lat: number; lng: number };
  };
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  garages: number;
  yearBuilt: number;
  isVerified: boolean;
  isFeatured: boolean;
  isTrending: boolean;
  status: 'Available' | 'Pending' | 'Sold' | 'Rented';
  images: string[];
  amenities: string[];
  nearbyPlaces: NearbyPlace[];
  floorPlans: FloorPlan[];
  agent: PropertyAgent;
  viewsCount: number;
  inquiriesCount: number;
  postedDate: string;
}

export interface CityCategory {
  id: string;
  name: string;
  state: string;
  propertiesCount: number;
  image: string;
  startingPrice: number; // in INR
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
  propertyBought: string;
  date: string;
}

export interface FilterState {
  searchQuery: string;
  city: string;
  listingType: ListingType;
  propertyType: string[];
  bhk: string[];
  furnishing: string[];
  possessionStatus: string[];
  minPrice: number;
  maxPrice: number;
  bedrooms: number | null;
  bathrooms: number | null;
  minSqft: number;
  maxSqft: number;
  amenities: string[];
  verifiedOnly: boolean;
  ownerOnly: boolean;
  vastuOnly: boolean;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'newest' | 'rating';
}

export interface Appointment {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  agentName: string;
  agentPhone: string;
  date: string;
  timeSlot: string;
  tourType: 'In-Person' | 'Video Call';
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  senderRole: 'buyer' | 'seller' | 'agent';
  text: string;
  timestamp: string;
  attachment?: {
    type: 'image' | 'file' | 'property';
    url?: string;
    title?: string;
    price?: number;
  };
}

export interface ChatThread {
  id: string;
  participantName: string;
  participantAvatar: string;
  participantRole: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  propertyTitle?: string;
  propertyId?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: 'buyer' | 'seller' | 'agent' | 'admin';
  savedCount: number;
  inquiriesCount: number;
  bookedVisitsCount: number;
  joinedDate: string;
}

// Indian Currency Formatter Helper Function
export function formatIndianPrice(amount: number, isRent: boolean = false): string {
  if (isRent) {
    return `₹${amount.toLocaleString('en-IN')}/mo`;
  }
  if (amount >= 10000000) {
    const cr = (amount / 10000000).toFixed(2).replace(/\.00$/, '');
    return `₹${cr} Cr`;
  } else if (amount >= 100000) {
    const lakh = (amount / 100000).toFixed(2).replace(/\.00$/, '');
    return `₹${lakh} Lakh`;
  } else {
    return `₹${amount.toLocaleString('en-IN')}`;
  }
}
