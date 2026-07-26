import { Property, CityCategory, Testimonial, ChatThread, ChatMessage, Appointment, UserProfile } from '../types';

export const MOCK_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'The Skyview Duplex & Sea-Facing Penthouse',
    tagline: 'Panoramic Arabian Sea & Skyline Views in Bandra West',
    description: 'Experience ultra-luxury living in this expansive 4,200 sq.ft duplex penthouse featuring floor-to-ceiling glass walls, a private infinity plunge pool on the sun terrace, Italian Bottochino marble, Vastu-compliant East facing design, and private elevator access. Situated in Bandra West near Carter Road promenade.',
    price: 34500000, // ₹3.45 Cr
    pricePerSqft: 8214,
    listingType: 'buy',
    propertyType: 'Penthouse',
    bhk: '4 BHK',
    furnishing: 'Fully Furnished',
    possessionStatus: 'Ready to Move',
    reraId: 'MHA/RERA/P51900018920',
    isReraVerified: true,
    isOwnerListing: false,
    isVastuCompliant: true,
    facingDirection: 'East',
    address: {
      street: '45 Carter Road Promenade',
      neighborhood: 'Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
      coordinates: { lat: 19.054, lng: 72.822 }
    },
    bedrooms: 4,
    bathrooms: 5,
    sqft: 4200,
    garages: 3,
    yearBuilt: 2024,
    isVerified: true,
    isFeatured: true,
    isTrending: true,
    status: 'Available',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Private Plunge Pool',
      'Smart Home Automation',
      'Concierge Service',
      'Private Elevator',
      'Clubhouse & Gym',
      '100% Power Backup',
      'EV Charging Stations',
      '24/7 Multi-Tier Security'
    ],
    nearbyPlaces: [
      { name: 'St. Stanislaus High School', category: 'School', distance: '1.2 km', time: '5 mins drive' },
      { name: 'Lilavati Super Specialty Hospital', category: 'Hospital', distance: '1.8 km', time: '6 mins drive' },
      { name: 'Bandra Metro Station (Line 3)', category: 'Metro', distance: '0.6 km', time: '4 mins walk' },
      { name: 'BKC Business Hub', category: 'IT Park', distance: '4.5 km', time: '12 mins drive' }
    ],
    floorPlans: [
      {
        id: 'fp-1',
        title: 'Lower Level - Living & Grand Dining',
        beds: 2,
        baths: 2,
        sqft: 2200,
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
        price: 18000000
      },
      {
        id: 'fp-2',
        title: 'Upper Terrace & Master Suite',
        beds: 2,
        baths: 3,
        sqft: 2000,
        image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80',
        price: 16500000
      }
    ],
    agent: {
      id: 'agent-1',
      name: 'Vikramaditya Oberoi',
      role: 'Senior Luxury Real Estate Advisor',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
      rating: 4.9,
      reviewsCount: 142,
      phone: '+91 98200 12345',
      email: 'v.oberoi@apexrealty.in',
      agency: 'Apex Prestige Realty Mumbai',
      experienceYears: 14,
      activeListings: 18
    },
    viewsCount: 3420,
    inquiriesCount: 86,
    postedDate: '2 days ago'
  },
  {
    id: 'prop-2',
    title: 'The Botanical Glass Eco-Villa',
    tagline: 'Modern Eco-Luxury Sanctuary in Jubilee Hills',
    description: 'An architectural villa surrounded by private teakwood gardens. Designed with solar glass facades, open-concept living spaces, heated infinity pool, private sauna, North-East Vastu entry, and 4-car covered parking.',
    price: 28900000, // ₹2.89 Cr
    pricePerSqft: 6422,
    listingType: 'buy',
    propertyType: 'Independent Villa',
    bhk: '5+ BHK',
    furnishing: 'Semi-Furnished',
    possessionStatus: 'Ready to Move',
    reraId: 'TS/RERA/P02400034110',
    isReraVerified: true,
    isOwnerListing: true, // Zero Brokerage
    isVastuCompliant: true,
    facingDirection: 'North-East',
    address: {
      street: '12 Forest Ridge Enclave',
      neighborhood: 'Jubilee Hills',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500033',
      coordinates: { lat: 17.431, lng: 78.407 }
    },
    bedrooms: 5,
    bathrooms: 6,
    sqft: 4500,
    garages: 4,
    yearBuilt: 2023,
    isVerified: true,
    isFeatured: true,
    isTrending: false,
    status: 'Available',
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Private Swimming Pool',
      'Solar Power Roof',
      'Sauna & Spa Room',
      'Landscaped Lawns',
      '24/7 Gated Security',
      'Home Theater Room',
      'Zero Brokerage Owner'
    ],
    nearbyPlaces: [
      { name: 'Oakridge International School', category: 'School', distance: '1.5 km', time: '6 mins drive' },
      { name: 'Apollo Hospitals Jubilee Hills', category: 'Hospital', distance: '2.0 km', time: '7 mins drive' },
      { name: 'HITEC City Tech Hub', category: 'IT Park', distance: '3.0 km', time: '10 mins drive' }
    ],
    floorPlans: [
      {
        id: 'fp-3',
        title: 'Villa Layout - Ground & Garden Level',
        beds: 3,
        baths: 3,
        sqft: 2500,
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
        price: 15000000
      }
    ],
    agent: {
      id: 'agent-2',
      name: 'Rohan Deshmukh',
      role: 'Managing Director & Broker',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      rating: 4.8,
      reviewsCount: 98,
      phone: '+91 98490 56789',
      email: 'rohan@deshmukhproperties.com',
      agency: 'Deshmukh & Associates Hyderabad',
      experienceYears: 15,
      activeListings: 24
    },
    viewsCount: 2150,
    inquiriesCount: 44,
    postedDate: '1 week ago'
  },
  {
    id: 'prop-3',
    title: 'Minimalist Smart Loft in 100ft Road',
    tagline: 'Fully Furnished Smart Residence Near Tech Parks',
    description: 'Designed for tech executives and design connoisseurs. Features high exposed concrete ceilings, custom teakwood cabinetry, floor-to-ceiling double-glazed windows, and automated climate control. Walking distance from Indiranagar Metro Station.',
    price: 65000, // ₹65,000 / month rent
    pricePerSqft: 41,
    listingType: 'rent',
    propertyType: 'Apartment / Flat',
    bhk: '2 BHK',
    furnishing: 'Fully Furnished',
    possessionStatus: 'Ready to Move',
    reraId: 'PRM/KA/RERA/1251/446/PR/180521/001780',
    isReraVerified: true,
    isOwnerListing: true, // Zero Brokerage
    isVastuCompliant: true,
    facingDirection: 'East',
    address: {
      street: '108 Indiranagar 100ft Road',
      neighborhood: 'Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
      coordinates: { lat: 12.978, lng: 77.641 }
    },
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1550,
    garages: 1,
    yearBuilt: 2024,
    isVerified: true,
    isFeatured: false,
    isTrending: true,
    status: 'Available',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Rooftop Lounge',
      '1 Gbps High-Speed Fiber Internet',
      'Co-Working Hub',
      'Pet Friendly Lawn',
      'Gym & Yoga Studio'
    ],
    nearbyPlaces: [
      { name: 'Indiranagar Metro Station', category: 'Metro', distance: '0.2 km', time: '2 mins walk' },
      { name: 'Manipal Hospital HAL Road', category: 'Hospital', distance: '1.8 km', time: '6 mins drive' },
      { name: '100ft Road Shopping District', category: 'Shopping', distance: '0.1 km', time: '1 min walk' }
    ],
    floorPlans: [
      {
        id: 'fp-4',
        title: '2 BHK Loft Floorplan',
        beds: 2,
        baths: 2,
        sqft: 1550,
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
        price: 65000
      }
    ],
    agent: {
      id: 'agent-3',
      name: 'Ananya Sharma',
      role: 'Urban Rental Specialist',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      rating: 4.95,
      reviewsCount: 210,
      phone: '+91 98800 77112',
      email: 'ananya@urbanhabitat.in',
      agency: 'Urban Habitat Bengaluru',
      experienceYears: 8,
      activeListings: 32
    },
    viewsCount: 4890,
    inquiriesCount: 120,
    postedDate: 'Just now'
  },
  {
    id: 'prop-4',
    title: 'Luxury Golf Course Road Builder Floor',
    tagline: '3 BHK Builder Floor with Private Terrace & Elevator',
    description: 'A seamless blend of modern luxury and privacy. Located on Golf Course Road, Gurugram. Features 3 master bedroom suites, modular Italian kitchen, private terrace lawn, smart locks, and 2 dedicated basement parking slots.',
    price: 19500000, // ₹1.95 Cr
    pricePerSqft: 5571,
    listingType: 'buy',
    propertyType: 'Builder Floor',
    bhk: '3 BHK',
    furnishing: 'Semi-Furnished',
    possessionStatus: 'Ready to Move',
    reraId: 'HRERA-GGM-1420-2023',
    isReraVerified: true,
    isOwnerListing: false,
    isVastuCompliant: true,
    facingDirection: 'East',
    address: {
      street: '45 Golf Course Road, Sector 54',
      neighborhood: 'DLF Phase 5',
      city: 'Delhi NCR',
      state: 'Haryana',
      pincode: '122002',
      coordinates: { lat: 28.439, lng: 77.104 }
    },
    bedrooms: 3,
    bathrooms: 3,
    sqft: 3500,
    garages: 2,
    yearBuilt: 2024,
    isVerified: true,
    isFeatured: true,
    isTrending: false,
    status: 'Available',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Private Terrace Garden',
      'Modular Italian Kitchen',
      'Stilt Basement Parking',
      '100% Power Backup',
      '24/7 CCTV Security Patrol'
    ],
    nearbyPlaces: [
      { name: 'Sector 53-54 Rapid Metro', category: 'Metro', distance: '0.4 km', time: '3 mins walk' },
      { name: 'Fortis Memorial Research Institute', category: 'Hospital', distance: '3.5 km', time: '8 mins drive' },
      { name: 'DLF Horizon Center Tech Park', category: 'IT Park', distance: '1.2 km', time: '4 mins drive' }
    ],
    floorPlans: [
      {
        id: 'fp-5',
        title: '3 BHK Floorplan Layout',
        beds: 3,
        baths: 3,
        sqft: 3500,
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
        price: 19500000
      }
    ],
    agent: {
      id: 'agent-1',
      name: 'Vikramaditya Oberoi',
      role: 'Senior Luxury Real Estate Advisor',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
      rating: 4.9,
      reviewsCount: 142,
      phone: '+91 98200 12345',
      email: 'v.oberoi@apexrealty.in',
      agency: 'Apex Prestige Realty Delhi NCR',
      experienceYears: 14,
      activeListings: 18
    },
    viewsCount: 1890,
    inquiriesCount: 39,
    postedDate: '3 days ago'
  },
  {
    id: 'prop-5',
    title: 'Gachibowli Grade-A Tech Park Commercial Office',
    tagline: 'Furnished Office Space with 120 Workstations & Cabins',
    description: 'Grade-A commercial office space located in Gachibowli Financial District. Features 120 workstation seats, 4 glass conference rooms, executive cabins, modern cafeteria, biometric access, and 10 reserved car slots.',
    price: 185000, // ₹1,85,000 / month rent
    pricePerSqft: 23,
    listingType: 'commercial',
    propertyType: 'Commercial Office',
    bhk: '5+ BHK',
    furnishing: 'Fully Furnished',
    possessionStatus: 'Ready to Move',
    reraId: 'TS/RERA/COMM/2022/98',
    isReraVerified: true,
    isOwnerListing: false,
    isVastuCompliant: true,
    facingDirection: 'East',
    address: {
      street: 'Floor 14, Cyber Towers Block B',
      neighborhood: 'Gachibowli Financial District',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500081',
      coordinates: { lat: 17.445, lng: 78.38 }
    },
    bedrooms: 0,
    bathrooms: 6,
    sqft: 8000,
    garages: 10,
    yearBuilt: 2022,
    isVerified: true,
    isFeatured: false,
    isTrending: true,
    status: 'Available',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      '100% Power Backup',
      'Centralized VRV HVAC',
      'Biometric & RFID Security',
      'High-Speed Elevators',
      'Executive Cafeteria'
    ],
    nearbyPlaces: [
      { name: 'Raidurg Metro Terminus', category: 'Metro', distance: '0.5 km', time: '4 mins walk' },
      { name: 'Inorbit Mall Cyberabad', category: 'Shopping', distance: '1.2 km', time: '4 mins drive' }
    ],
    floorPlans: [],
    agent: {
      id: 'agent-2',
      name: 'Rohan Deshmukh',
      role: 'Managing Director & Broker',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      rating: 4.8,
      reviewsCount: 98,
      phone: '+91 98490 56789',
      email: 'rohan@deshmukhproperties.com',
      agency: 'Deshmukh & Associates Hyderabad',
      experienceYears: 15,
      activeListings: 24
    },
    viewsCount: 1420,
    inquiriesCount: 28,
    postedDate: '5 days ago'
  },
  {
    id: 'prop-6',
    title: 'Candolim Beachside Portuguese Villa',
    tagline: 'Private Pool Villa with Ocean Views in North Goa',
    description: 'Soak in coastal sunsets from your private glass terrace in Candolim. Features 3 bedroom suites, private swimming pool, landscaped gardens, Portuguese colonial architecture, and 24/7 security.',
    price: 21500000, // ₹2.15 Cr
    pricePerSqft: 7678,
    listingType: 'buy',
    propertyType: 'Independent Villa',
    bhk: '3 BHK',
    furnishing: 'Fully Furnished',
    possessionStatus: 'Ready to Move',
    reraId: 'GOA/RERA/1100234',
    isReraVerified: true,
    isOwnerListing: true, // Zero Brokerage
    isVastuCompliant: true,
    facingDirection: 'East',
    address: {
      street: '22 Candolim Beach Road',
      neighborhood: 'Candolim',
      city: 'Goa',
      state: 'Goa',
      pincode: '403515',
      coordinates: { lat: 15.517, lng: 73.763 }
    },
    bedrooms: 3,
    bathrooms: 4,
    sqft: 2800,
    garages: 2,
    yearBuilt: 2023,
    isVerified: true,
    isFeatured: true,
    isTrending: true,
    status: 'Available',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: [
      'Private Swimming Pool',
      'Beachside Ocean View',
      'Zero Brokerage Owner',
      'Smart Lighting Controls',
      'Private Lawns'
    ],
    nearbyPlaces: [
      { name: 'Candolim Beach Promenade', category: 'Park', distance: '0.2 km', time: '2 mins walk' },
      { name: 'Manipal Hospital Goa', category: 'Hospital', distance: '4.5 km', time: '10 mins drive' }
    ],
    floorPlans: [],
    agent: {
      id: 'agent-3',
      name: 'Ananya Sharma',
      role: 'Luxury Property Specialist',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      rating: 4.95,
      reviewsCount: 210,
      phone: '+91 98800 77112',
      email: 'ananya@urbanhabitat.in',
      agency: 'Apex Coastal Properties Goa',
      experienceYears: 8,
      activeListings: 32
    },
    viewsCount: 5120,
    inquiriesCount: 115,
    postedDate: '4 days ago'
  }
];

export const POPULAR_CITIES: CityCategory[] = [
  {
    id: 'city-1',
    name: 'Mumbai',
    state: 'Maharashtra',
    propertiesCount: 1420,
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80',
    startingPrice: 8500000 // ₹85 Lakh
  },
  {
    id: 'city-2',
    name: 'Bengaluru',
    state: 'Karnataka',
    propertiesCount: 2180,
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=600&q=80',
    startingPrice: 6500000 // ₹65 Lakh
  },
  {
    id: 'city-3',
    name: 'Delhi NCR',
    state: 'Delhi / Haryana',
    propertiesCount: 1890,
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80',
    startingPrice: 7500000 // ₹75 Lakh
  },
  {
    id: 'city-4',
    name: 'Hyderabad',
    state: 'Telangana',
    propertiesCount: 1540,
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=600&q=80',
    startingPrice: 5500000 // ₹55 Lakh
  },
  {
    id: 'city-5',
    name: 'Goa',
    state: 'Goa',
    propertiesCount: 860,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80',
    startingPrice: 9500000 // ₹95 Lakh
  },
  {
    id: 'city-6',
    name: 'Pune',
    state: 'Maharashtra',
    propertiesCount: 1120,
    image: 'https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?auto=format&fit=crop&w=600&q=80',
    startingPrice: 4800000 // ₹48 Lakh
  }
];

export const BANK_PARTNERS = [
  { name: 'SBI Home Loans', rate: '8.40%', logo: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=150&q=80' },
  { name: 'HDFC Bank', rate: '8.50%', logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=150&q=80' },
  { name: 'ICICI Bank', rate: '8.60%', logo: 'https://images.unsplash.com/photo-1616803689943-5601631c7fec?auto=format&fit=crop&w=150&q=80' },
  { name: 'Axis Bank', rate: '8.75%', logo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=150&q=80' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Dr. Sameer Roy',
    role: 'Cardiologist',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'Finding our sea-facing penthouse in Bandra West was seamless. The RERA ID verification and instant 3D floorplan previews gave us complete legal confidence.',
    propertyBought: 'The Skyview Duplex Penthouse',
    date: 'March 2026'
  },
  {
    id: 't-2',
    name: 'Natasha Kapoor',
    role: 'Creative Director',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'The Zero-Brokerage direct owner listing tag on ApexEstate saved me over ₹3.5 Lakhs in broker fees for my Indiranagar flat! Better than 99acres and Housing.com.',
    propertyBought: 'Indiranagar Smart Loft',
    date: 'February 2026'
  },
  {
    id: 't-3',
    name: 'Vikramaditya Rao',
    role: 'Tech Founder & Investor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'Listed my Gachibowli commercial office space and received 4 verified buyer inquiries within 24 hours. The seller analytics dashboard is unmatched in India.',
    propertyBought: 'Gachibowli Commercial Space',
    date: 'January 2026'
  }
];

export const MOCK_USER: UserProfile = {
  id: 'usr-1',
  name: 'Aarav Mehta',
  email: 'aarav.mehta@example.com',
  phone: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
  role: 'buyer',
  savedCount: 4,
  inquiriesCount: 6,
  bookedVisitsCount: 2,
  joinedDate: 'November 2025'
};

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    propertyId: 'prop-1',
    propertyTitle: 'The Skyview Duplex & Sea-Facing Penthouse',
    propertyImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    agentName: 'Vikramaditya Oberoi',
    agentPhone: '+91 98200 12345',
    date: '2026-07-29',
    timeSlot: '11:00 AM - 12:00 PM',
    tourType: 'In-Person',
    status: 'Confirmed',
    buyerName: 'Aarav Mehta',
    buyerEmail: 'aarav.mehta@example.com',
    buyerPhone: '+91 98765 43210'
  },
  {
    id: 'apt-2',
    propertyId: 'prop-2',
    propertyTitle: 'The Botanical Glass Eco-Villa',
    propertyImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80',
    agentName: 'Rohan Deshmukh',
    agentPhone: '+91 98490 56789',
    date: '2026-07-30',
    timeSlot: '03:30 PM - 04:30 PM',
    tourType: 'Video Call',
    status: 'Pending',
    buyerName: 'Aarav Mehta',
    buyerEmail: 'aarav.mehta@example.com',
    buyerPhone: '+91 98765 43210'
  }
];

export const MOCK_CHAT_THREADS: ChatThread[] = [
  {
    id: 'chat-1',
    participantName: 'Vikramaditya Oberoi',
    participantAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    participantRole: 'Senior Luxury Real Estate Advisor',
    lastMessage: 'I have arranged the private elevator key for your Thursday site visit in Bandra.',
    lastMessageTime: '10:45 AM',
    unreadCount: 2,
    propertyTitle: 'The Skyview Duplex & Sea-Facing Penthouse',
    propertyId: 'prop-1'
  },
  {
    id: 'chat-2',
    participantName: 'Rohan Deshmukh',
    participantAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    participantRole: 'Managing Broker',
    lastMessage: 'The RERA certificate and land registry documents are attached.',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    propertyTitle: 'The Botanical Glass Eco-Villa',
    propertyId: 'prop-2'
  }
];

export const MOCK_MESSAGES_MAPPING: Record<string, ChatMessage[]> = {
  'chat-1': [
    {
      id: 'msg-1',
      senderId: 'agent-1',
      senderName: 'Vikramaditya Oberoi',
      senderAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
      senderRole: 'agent',
      text: 'Good morning Aarav! Thank you for inquiring about The Skyview Penthouse in Bandra West.',
      timestamp: '10:30 AM'
    },
    {
      id: 'msg-2',
      senderId: 'usr-1',
      senderName: 'Aarav Mehta',
      senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      senderRole: 'buyer',
      text: 'Hi Vikram! Is the penthouse available for an in-person site visit this Thursday morning? Also wanted to check if the RERA document is clear.',
      timestamp: '10:35 AM'
    },
    {
      id: 'msg-3',
      senderId: 'agent-1',
      senderName: 'Vikramaditya Oberoi',
      senderAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
      senderRole: 'agent',
      text: 'Yes! RERA registration MHA/RERA/P51900018920 is 100% verified with clear title deed. I have arranged the private elevator key for your Thursday site visit at 11:00 AM.',
      timestamp: '10:45 AM',
      attachment: {
        type: 'property',
        title: 'The Skyview Duplex & Sea-Facing Penthouse',
        price: 34500000,
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80'
      }
    }
  ]
};
