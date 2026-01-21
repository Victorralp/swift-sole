// Color palette exports
export const colors = {
  primary: '#111827',
  secondary: '#1f2937',
  tertiary: '#0f172a',
  textPrimary: '#ffffff',
  textSecondary: '#e5e7eb',
  accent: '#10b981',
  accentHover: '#059669',
  border: '#374151',
  muted: '#9ca3af',
};

// Typography scale
export const typography = {
  h1: 'text-4xl md:text-5xl lg:text-6xl font-bold',
  h2: 'text-3xl md:text-4xl font-bold',
  h3: 'text-2xl md:text-3xl font-bold',
  body: 'text-base',
  small: 'text-sm',
};

// Spacing scale
export const spacing = {
  section: 'py-16 md:py-24',
  container: 'mx-auto px-4 sm:px-6 lg:px-8',
};

// Navigation links
export const navLinks = [
  { label: 'Releases', href: '#releases' },
  { label: 'Restocks', href: '#restocks' },
  { label: 'News', href: '#news' },
  { label: 'About', href: '#about' },
];

// CTA copy strings
export const cta = {
  hero: 'Get Early Access',
  features: 'Learn More',
  newsletter: 'Subscribe',
};

// Sample data for releases
export const upcomingReleases = [
  {
    id: 1,
    name: 'Air Jordan 1 High OG "Lost and Found"',
    brand: 'Nike',
    releaseDate: '2024-02-15',
    price: '$180',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  },
  {
    id: 2,
    name: 'Yeezy Boost 350 V2 "Mono Mist"',
    brand: 'Adidas',
    releaseDate: '2024-02-20',
    price: '$230',
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400',
  },
  {
    id: 3,
    name: 'Dunk Low "Panda"',
    brand: 'Nike',
    releaseDate: '2024-02-25',
    price: '$115',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400',
  },
  {
    id: 4,
    name: 'New Balance 550 "Green"',
    brand: 'New Balance',
    releaseDate: '2024-03-01',
    price: '$120',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400',
  },
];

// Sample data for news
export const newsData = [
  {
    id: 1,
    title: 'Nike Announces New Sustainable Material Initiative',
    excerpt:
      'Nike commits to using 50% recycled materials by 2025 in all sneaker production.',
    date: '2024-01-18',
    category: 'Industry',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400',
  },
  {
    id: 2,
    title: 'Limited Edition Yeezy Release Breaks Sales Records',
    excerpt:
      'The latest Yeezy drop sold out in under 2 minutes across all platforms.',
    date: '2024-01-17',
    category: 'Releases',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
  },
  {
    id: 3,
    title: 'Sneaker Resale Market Hits All-Time High',
    excerpt:
      'New report shows the secondary sneaker market reached $6 billion in 2023.',
    date: '2024-01-15',
    category: 'Market',
    image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=400',
  },
];

// Sample data for restocks
export const restockData = [
  {
    id: 1,
    name: 'Air Jordan 4 "Bred"',
    brand: 'Nike',
    restockDate: 'Just now',
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
    price: '$210',
    available: true,
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400',
  },
  {
    id: 2,
    name: 'Yeezy Slide "Bone"',
    brand: 'Adidas',
    restockDate: '5 min ago',
    sizes: ['5', '6', '7', '8', '9', '10', '11', '12', '13'],
    price: '$60',
    available: true,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400',
  },
  {
    id: 3,
    name: 'New Balance 990v6 "Silver"',
    brand: 'New Balance',
    restockDate: '12 min ago',
    sizes: [
      '6',
      '6.5',
      '7',
      '7.5',
      '8',
      '8.5',
      '9',
      '9.5',
      '10',
      '10.5',
      '11',
      '12',
      '13',
      '14',
    ],
    price: '$200',
    available: true,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400',
  },
];

// Feature cards data
export const featuresData = [
  {
    id: 1,
    title: 'SwiftSole V3',
    description:
      'Real-time release tracking with instant notifications. Never miss a drop again with our advanced monitoring system.',
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600',
    features: ['Instant Alerts', 'Price Tracking', 'Release Calendar'],
  },
  {
    id: 2,
    title: 'SwiftSole Pro',
    description:
      'Advanced analytics and exclusive early access for serious collectors. Get the edge with Pro features.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    features: ['Early Access', 'Bot Protection', 'Analytics Dashboard'],
  },
];

// Copy text
export const copy = {
  hero: {
    headline: 'Stay Ahead of Every Drop',
    subheadline:
      'Track releases, monitor restocks, and get exclusive news from the sneaker world. SwiftSole is your ultimate companion.',
  },
  features: {
    headline: 'Choose Your Level',
    subheadline:
      'From casual tracking to professional monitoring, we have the tools you need.',
  },
  upcoming: {
    headline: 'Upcoming Releases',
    subheadline: 'Mark your calendars for these highly anticipated drops.',
  },
  news: {
    headline: 'Latest News',
    subheadline: 'Stay informed with breaking news from the sneaker industry.',
  },
  restocks: {
    headline: 'Live Restocks',
    subheadline: 'Real-time restock notifications for your favorite sneakers.',
  },
  newsletter: {
    headline: 'Never Miss a Drop',
    subheadline:
      'Subscribe to get weekly release updates, restock alerts, and exclusive content delivered to your inbox.',
  },
  footer: {
    company: 'SwiftSole',
    tagline: 'Your sneaker intelligence platform.',
    copyright: '© 2024 SwiftSole. All rights reserved.',
  },
};
