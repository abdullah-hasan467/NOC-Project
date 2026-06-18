export interface CityData {
  name: string;
  country: string;
  timezone: string;
  lat: number;
  lon: number;
  flag: string;
}

export const cities: CityData[] = [
  { name: 'Adelaide', country: 'Australia', timezone: 'Australia/Adelaide', lat: -34.92, lon: 138.6, flag: '🇦🇺' },
  { name: 'Toronto', country: 'Canada', timezone: 'America/Toronto', lat: 43.65, lon: -79.38, flag: '🇨🇦' },
  { name: 'Sydney', country: 'Australia', timezone: 'Australia/Sydney', lat: -33.87, lon: 151.21, flag: '🇦🇺' },
  { name: 'Melbourne', country: 'Australia', timezone: 'Australia/Melbourne', lat: -37.81, lon: 144.96, flag: '🇦🇺' },
  { name: 'New York', country: 'USA', timezone: 'America/New_York', lat: 40.71, lon: -74.01, flag: '🇺🇸' },
  { name: 'Los Angeles', country: 'USA', timezone: 'America/Los_Angeles', lat: 34.05, lon: -118.24, flag: '🇺🇸' },
  { name: 'London', country: 'UK', timezone: 'Europe/London', lat: 51.51, lon: -0.13, flag: '🇬🇧' },
  { name: 'Dubai', country: 'UAE', timezone: 'Asia/Dubai', lat: 25.2, lon: 55.27, flag: '🇦🇪' },
  { name: 'Tokyo', country: 'Japan', timezone: 'Asia/Tokyo', lat: 35.68, lon: 139.69, flag: '🇯🇵' },
  { name: 'Singapore', country: 'Singapore', timezone: 'Asia/Singapore', lat: 1.35, lon: 103.82, flag: '🇸🇬' },
  { name: 'Mumbai', country: 'India', timezone: 'Asia/Kolkata', lat: 19.08, lon: 72.88, flag: '🇮🇳' },
  { name: 'Berlin', country: 'Germany', timezone: 'Europe/Berlin', lat: 52.52, lon: 13.41, flag: '🇩🇪' },
  { name: 'Paris', country: 'France', timezone: 'Europe/Paris', lat: 48.86, lon: 2.35, flag: '🇫🇷' },
  { name: 'Vancouver', country: 'Canada', timezone: 'America/Vancouver', lat: 49.28, lon: -123.12, flag: '🇨🇦' },
  { name: 'Karachi', country: 'Pakistan', timezone: 'Asia/Karachi', lat: 24.86, lon: 67.01, flag: '🇵🇰' },
  { name: 'Riyadh', country: 'Saudi Arabia', timezone: 'Asia/Riyadh', lat: 24.71, lon: 46.68, flag: '🇸🇦' },
  { name: 'Istanbul', country: 'Turkey', timezone: 'Europe/Istanbul', lat: 41.01, lon: 28.98, flag: '🇹🇷' },
  { name: 'Seoul', country: 'South Korea', timezone: 'Asia/Seoul', lat: 37.57, lon: 126.98, flag: '🇰🇷' },
  { name: 'Beijing', country: 'China', timezone: 'Asia/Shanghai', lat: 39.9, lon: 116.4, flag: '🇨🇳' },
  { name: 'Bangkok', country: 'Thailand', timezone: 'Asia/Bangkok', lat: 13.76, lon: 100.5, flag: '🇹🇭' },
  { name: 'Cairo', country: 'Egypt', timezone: 'Africa/Cairo', lat: 30.04, lon: 31.24, flag: '🇪🇬' },
  { name: 'Moscow', country: 'Russia', timezone: 'Europe/Moscow', lat: 55.76, lon: 37.62, flag: '🇷🇺' },
  { name: 'São Paulo', country: 'Brazil', timezone: 'America/Sao_Paulo', lat: -23.55, lon: -46.63, flag: '🇧🇷' },
  { name: 'Mexico City', country: 'Mexico', timezone: 'America/Mexico_City', lat: 19.43, lon: -99.13, flag: '🇲🇽' },
  { name: 'Nairobi', country: 'Kenya', timezone: 'Africa/Nairobi', lat: -1.29, lon: 36.82, flag: '🇰🇪' },
  { name: 'Auckland', country: 'New Zealand', timezone: 'Pacific/Auckland', lat: -36.85, lon: 174.76, flag: '🇳🇿' },
  { name: 'Chicago', country: 'USA', timezone: 'America/Chicago', lat: 41.88, lon: -87.63, flag: '🇺🇸' },
  { name: 'Perth', country: 'Australia', timezone: 'Australia/Perth', lat: -31.95, lon: 115.86, flag: '🇦🇺' },
  { name: 'Dhaka', country: 'Bangladesh', timezone: 'Asia/Dhaka', lat: 23.81, lon: 90.41, flag: '🇧🇩' },
  { name: 'Jakarta', country: 'Indonesia', timezone: 'Asia/Jakarta', lat: -6.21, lon: 106.85, flag: '🇮🇩' },
];

export const featuredCities = ['Adelaide', 'Toronto', 'New York', 'London', 'Dubai', 'Karachi'];

export interface CurrencyRate {
  code: string;
  name: string;
  flag: string;
  rate: number;
  change: number;
  symbol: string;
}

export const currencyRates: CurrencyRate[] = [
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸', rate: 1.0000, change: 0.00, symbol: '$' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', rate: 1.3692, change: 0.15, symbol: 'C$' },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', rate: 1.5341, change: -0.23, symbol: 'A$' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺', rate: 0.9187, change: -0.08, symbol: '\u20AC' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧', rate: 0.7924, change: 0.12, symbol: '\u00A3' },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵', rate: 157.42, change: -0.45, symbol: '\u00A5' },
  { code: 'AED', name: 'UAE Dirham', flag: '🇦🇪', rate: 3.6725, change: 0.01, symbol: 'AED' },
  { code: 'PKR', name: 'Pakistani Rupee', flag: '🇵🇰', rate: 278.50, change: -0.32, symbol: 'Rs' },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳', rate: 83.42, change: -0.05, symbol: '\u20B9' },
  { code: 'SAR', name: 'Saudi Riyal', flag: '🇸🇦', rate: 3.7500, change: 0.00, symbol: 'SAR' },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳', rate: 7.2485, change: -0.18, symbol: '\u00A5' },
  { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬', rate: 1.3462, change: 0.04, symbol: 'S$' },
];
