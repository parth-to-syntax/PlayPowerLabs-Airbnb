export const listingData = {
  id: "listing-001",
  title: "Minimalist Coastal Villa with Panoramic Ocean Views",
  type: "Entire villa",
  location: "Malibu, California, United States",
  rating: 4.98,
  reviewCount: 128,
  isSuperhost: true,
  host: {
    name: "Parth Srivastava",
    avatar: "/images/Parth.png",
    joinedDate: "March 2018",
    superhost: true,
    responseRate: "100%",
    responseTime: "within an hour",
    coHosts: ["David"]
  },
  guestCapacity: {
    guests: 6,
    bedrooms: 3,
    beds: 3,
    baths: 2.5
  },
  pricing: {
    perNight: 45000,
    currency: "₹",
    cleaningFee: 1500,
    serviceFee: 850,
    taxRate: 0.12
  },
  highlights: [
    {
      id: "h1",
      icon: "workspace",
      title: "Dedicated workspace",
      description: "A room with wifi that's well-suited for working."
    },
    {
      id: "h2",
      icon: "checkin",
      title: "Self check-in",
      description: "Check yourself in with the keypad."
    },
    {
      id: "h3",
      icon: "cancellation",
      title: "Free cancellation for 48 hours",
      description: "Get a full refund if you change your mind."
    }
  ],
  description: [
    "Experience uncompromised coastal luxury in this custom architect-designed oceanfront retreat. Built directly into the cliffs of Malibu, every room features floor-to-ceiling windows with unobstructed views of the Pacific Ocean.",
    "The minimalist interior emphasizes natural oak, travertine stone, and high-end modern finishes. Enjoy your private infinity pool sunset, gourmet kitchen, and private path down to a secluded beach."
  ],
  photos: [
    {
      id: "p1",
      url: "/images/hero.jpg",
      alt: "Main living room with floor to ceiling ocean view windows",
      category: "Living Room",
      isHero: true
    },
    {
      id: "p1_2",
      url: "/images/photo2.jpg",
      alt: "Living area from different angle",
      category: "Living Room",
      isHero: false
    },
    {
      id: "p1_3",
      url: "/images/photo3.jpg",
      alt: "Living area sunset",
      category: "Living Room",
      isHero: false
    },
    {
      id: "p1_4",
      url: "/images/photo4.jpg",
      alt: "Living area night",
      category: "Living Room",
      isHero: false
    },
    {
      id: "p1_5",
      url: "/images/photo5.jpg",
      alt: "Living area detail",
      category: "Living Room",
      isHero: false
    },
    {
      id: "p2",
      url: "/images/photo2.jpg",
      alt: "Master bedroom with sunset balcony",
      category: "Bedroom",
      isHero: true
    },
    {
      id: "p2_2",
      url: "/images/photo3.jpg",
      alt: "Bedroom view",
      category: "Bedroom",
      isHero: false
    },
    {
      id: "p2_3",
      url: "/images/photo4.jpg",
      alt: "Bedroom balcony",
      category: "Bedroom",
      isHero: false
    },
    {
      id: "p3",
      url: "/images/photo3.jpg",
      alt: "Gourmet kitchen with marble waterfall island",
      category: "Kitchen",
      isHero: true
    },
    {
      id: "p4",
      url: "/images/photo4.jpg",
      alt: "Spa bathroom with freestanding bathtub",
      category: "Bathroom",
      isHero: true
    },
    {
      id: "p5",
      url: "/images/photo5.jpg",
      alt: "Outdoor oceanfront infinity pool deck",
      category: "Exterior",
      isHero: true
    }
  ],
  amenities: [
    { name: "Ocean view", category: "Views", icon: "ocean" },
    { name: "Private infinity pool", category: "Pool & Spa", icon: "pool" },
    { name: "Fast wifi (500 Mbps)", category: "Internet", icon: "wifi" },
    { name: "Free parking on premises", category: "Parking", icon: "parking" },
    { name: "Chef's kitchen", category: "Kitchen", icon: "kitchen" },
    { name: "Dedicated workspace", category: "Work", icon: "laptop" },
    { name: "EV charger", category: "Parking", icon: "ev" },
    { name: "Central air conditioning", category: "Climate", icon: "ac" },
    { name: "Washer & Dryer", category: "Laundry", icon: "laundry" },
    { name: "Security cameras on property", category: "Safety", icon: "shield" }
  ],
  ratingsBreakdown: {
    cleanliness: 4.9,
    accuracy: 5.0,
    checkIn: 5.0,
    communication: 4.9,
    location: 5.0,
    value: 4.8
  },
  reviews: [
    {
      id: "r1",
      author: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      date: "October 2025",
      rating: 5,
      content: "This home is beyond incredible! The sunsets from the deck were unforgettable, and Parth was an exceptionally thoughtful host. We will definitely be back!"
    },
    {
      id: "r2",
      author: "Marcus Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      date: "September 2025",
      rating: 5,
      content: "The photos don't even do it justice. The attention to architectural detail, clean design, and immaculate cleanliness made this our favorite stay ever."
    }
  ]
};
