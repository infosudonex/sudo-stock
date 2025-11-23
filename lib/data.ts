// Dummy data for the stock exchange app

export interface Stock {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
}

export interface Portfolio {
  totalValue: number;
  totalChange: number;
  totalChangePercent: number;
  holdings: Holding[];
}

export interface Holding {
  stockId: string;
  symbol: string;
  name: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
  value: number;
  change: number;
  changePercent: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  balance: number;
  totalInvested: number;
}

export const stocks: Stock[] = [
  {
    id: '1',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
    volume: 45234567,
    marketCap: 2800000000000,
    high: 176.20,
    low: 173.10,
    open: 173.50,
    previousClose: 173.28,
  },
  {
    id: '2',
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 142.56,
    change: -1.23,
    changePercent: -0.85,
    volume: 23456789,
    marketCap: 1800000000000,
    high: 144.20,
    low: 141.80,
    open: 143.20,
    previousClose: 143.79,
  },
  {
    id: '3',
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 378.85,
    change: 5.42,
    changePercent: 1.45,
    volume: 18923456,
    marketCap: 2800000000000,
    high: 380.10,
    low: 375.20,
    open: 375.50,
    previousClose: 373.43,
  },
  {
    id: '4',
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 152.34,
    change: 3.21,
    changePercent: 2.15,
    volume: 34567890,
    marketCap: 1600000000000,
    high: 153.50,
    low: 150.20,
    open: 150.80,
    previousClose: 149.13,
  },
  {
    id: '5',
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    price: 248.50,
    change: -4.20,
    changePercent: -1.66,
    volume: 56789012,
    marketCap: 790000000000,
    high: 253.40,
    low: 246.80,
    open: 251.20,
    previousClose: 252.70,
  },
  {
    id: '6',
    symbol: 'META',
    name: 'Meta Platforms Inc.',
    price: 485.23,
    change: 8.45,
    changePercent: 1.77,
    volume: 12345678,
    marketCap: 1230000000000,
    high: 487.50,
    low: 480.20,
    open: 481.50,
    previousClose: 476.78,
  },
  {
    id: '7',
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 875.42,
    change: 15.67,
    changePercent: 1.82,
    volume: 23456789,
    marketCap: 2200000000000,
    high: 880.20,
    low: 865.30,
    open: 870.50,
    previousClose: 859.75,
  },
  {
    id: '8',
    symbol: 'JPM',
    name: 'JPMorgan Chase & Co.',
    price: 198.76,
    change: 1.23,
    changePercent: 0.62,
    volume: 9876543,
    marketCap: 580000000000,
    high: 199.50,
    low: 197.20,
    open: 197.80,
    previousClose: 197.53,
  },
  {
    id: '9',
    symbol: 'V',
    name: 'Visa Inc.',
    price: 275.89,
    change: -2.34,
    changePercent: -0.84,
    volume: 5432109,
    marketCap: 570000000000,
    high: 278.50,
    low: 274.20,
    open: 277.20,
    previousClose: 278.23,
  },
  {
    id: '10',
    symbol: 'JNJ',
    name: 'Johnson & Johnson',
    price: 162.45,
    change: 0.89,
    changePercent: 0.55,
    volume: 7654321,
    marketCap: 420000000000,
    high: 163.20,
    low: 161.50,
    open: 161.80,
    previousClose: 161.56,
  },
];

export const user: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  balance: 125000.50,
  totalInvested: 87500.00,
};

export const portfolio: Portfolio = {
  totalValue: 125000.50,
  totalChange: 3250.75,
  totalChangePercent: 2.67,
  holdings: [
    {
      stockId: '1',
      symbol: 'AAPL',
      name: 'Apple Inc.',
      shares: 50,
      avgPrice: 170.00,
      currentPrice: 175.43,
      value: 8771.50,
      change: 271.50,
      changePercent: 3.19,
    },
    {
      stockId: '3',
      symbol: 'MSFT',
      name: 'Microsoft Corporation',
      shares: 30,
      avgPrice: 365.00,
      currentPrice: 378.85,
      value: 11365.50,
      change: 415.50,
      changePercent: 3.79,
    },
    {
      stockId: '7',
      symbol: 'NVDA',
      name: 'NVIDIA Corporation',
      shares: 10,
      avgPrice: 850.00,
      currentPrice: 875.42,
      value: 8754.20,
      change: 254.20,
      changePercent: 2.99,
    },
    {
      stockId: '4',
      symbol: 'AMZN',
      name: 'Amazon.com Inc.',
      shares: 40,
      avgPrice: 148.00,
      currentPrice: 152.34,
      value: 6093.60,
      change: 173.60,
      changePercent: 2.93,
    },
    {
      stockId: '6',
      symbol: 'META',
      name: 'Meta Platforms Inc.',
      shares: 15,
      avgPrice: 470.00,
      currentPrice: 485.23,
      value: 7278.45,
      change: 228.45,
      changePercent: 3.24,
    },
  ],
};

export interface IPO {
  id: string;
  companyName: string;
  symbol: string;
  industry: string;
  expectedPrice: number;
  priceRange: {
    low: number;
    high: number;
  };
  date: string;
  status: 'upcoming' | 'priced' | 'listed';
  description: string;
}

export const ipos: IPO[] = [
  {
    id: '1',
    companyName: 'TechFlow AI',
    symbol: 'TFAI',
    industry: 'Artificial Intelligence',
    expectedPrice: 45.00,
    priceRange: { low: 42.00, high: 48.00 },
    date: '2024-12-20',
    status: 'upcoming',
    description: 'Leading AI solutions provider for enterprise automation',
  },
  {
    id: '2',
    companyName: 'GreenEnergy Corp',
    symbol: 'GREN',
    industry: 'Renewable Energy',
    expectedPrice: 28.50,
    priceRange: { low: 25.00, high: 32.00 },
    date: '2024-12-25',
    status: 'upcoming',
    description: 'Solar and wind energy infrastructure development',
  },
  {
    id: '3',
    companyName: 'MedTech Innovations',
    symbol: 'MEDI',
    industry: 'Healthcare Technology',
    expectedPrice: 65.00,
    priceRange: { low: 60.00, high: 70.00 },
    date: '2025-01-05',
    status: 'upcoming',
    description: 'Revolutionary medical devices and diagnostic tools',
  },
  {
    id: '4',
    companyName: 'CloudSecure Inc',
    symbol: 'CLDS',
    industry: 'Cybersecurity',
    expectedPrice: 52.00,
    priceRange: { low: 48.00, high: 56.00 },
    date: '2025-01-10',
    status: 'upcoming',
    description: 'Enterprise cloud security and data protection solutions',
  },
  {
    id: '5',
    companyName: 'SpaceX Ventures',
    symbol: 'SPXV',
    industry: 'Aerospace',
    expectedPrice: 85.00,
    priceRange: { low: 80.00, high: 90.00 },
    date: '2025-01-15',
    status: 'upcoming',
    description: 'Commercial space exploration and satellite services',
  },
];

export const chartData = [
  { date: 'Mon', value: 120000 },
  { date: 'Tue', value: 121500 },
  { date: 'Wed', value: 122000 },
  { date: 'Thu', value: 123500 },
  { date: 'Fri', value: 124200 },
  { date: 'Sat', value: 124800 },
  { date: 'Sun', value: 125000 },
];

