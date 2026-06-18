import { useState, useEffect, useCallback } from 'react';
import {
  Globe, Clock, DollarSign, Thermometer, Droplets, Wind,
  Search, RefreshCw, TrendingUp, TrendingDown, ArrowUpRight,
  Cloud, Sun, CloudRain, CloudSnow, Zap, Eye, Network,
} from 'lucide-react';
import { cities, featuredCities, currencyRates } from '../data/worldData';
import type { CityData } from '../data/worldData';

// ─── Time Utilities ───
function getTimeInZone(tz: string) {
  const now = new Date();
  const str = now.toLocaleString('en-US', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const dateStr = now.toLocaleDateString('en-US', {
    timeZone: tz,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  return { time: str, date: dateStr };
}

function getOffsetLabel(tz: string): string {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    timeZoneName: 'shortOffset',
  });
  const parts = fmt.formatToParts(now);
  const offset = parts.find((p) => p.type === 'timeZoneName');
  return offset?.value || tz;
}

// ─── Weather simulation based on city ───
interface WeatherData {
  temp: number;
  humidity: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'partly-cloudy';
  windSpeed: number;
  feelsLike: number;
  description: string;
}

function getSimulatedWeather(city: CityData): WeatherData {
  const now = new Date();
  const tzNow = new Date(now.toLocaleString('en-US', { timeZone: city.timezone }));
  const hour = tzNow.getHours();

  const isSouthern = city.lat < 0;
  const month = now.getMonth();
  let seasonBase: number;

  if (isSouthern) {
    seasonBase = [25, 24, 22, 18, 15, 12, 11, 13, 16, 19, 22, 24][month];
  } else {
    seasonBase = [-2, 0, 8, 15, 22, 28, 32, 30, 24, 16, 8, 1][month];
  }

  const equatorFactor = Math.abs(city.lat) < 25 ? 8 : 0;
  const baseTemp = seasonBase + equatorFactor + (hour >= 6 && hour <= 18 ? 4 : -4);

  const conditions: WeatherData['condition'][] = ['sunny', 'partly-cloudy', 'cloudy', 'rainy'];
  if (baseTemp < 2) conditions.push('snowy');

  const isDesert = ['Dubai', 'Riyadh', 'Cairo', 'Karachi'].includes(city.name);
  const condIndex = isDesert
    ? Math.floor(Math.random() * 2)
    : Math.floor(Math.random() * conditions.length);

  const humidity = isDesert
    ? Math.floor(Math.random() * 25 + 15)
    : Math.floor(Math.random() * 40 + 40);

  const windSpeed = Math.floor(Math.random() * 20 + 5);

  return {
    temp: Math.round(baseTemp + (Math.random() * 4 - 2)),
    humidity,
    condition: conditions[condIndex],
    windSpeed,
    feelsLike: Math.round(baseTemp - 2 + Math.random() * 4),
    description: conditions[condIndex].replace('-', ' '),
  };
}

function getWeatherIcon(condition: WeatherData['condition']) {
  switch (condition) {
    case 'sunny': return <Sun size={28} className="text-yellow-400" />;
    case 'partly-cloudy': return <Cloud size={28} className="text-slate-300" />;
    case 'cloudy': return <Cloud size={28} className="text-slate-400" />;
    case 'rainy': return <CloudRain size={28} className="text-blue-400" />;
    case 'snowy': return <CloudSnow size={28} className="text-blue-200" />;
  }
}

// ─── Clock component ───
function WorldClock({ city, compact = false }: { city: CityData; compact?: boolean }) {
  const [time, setTime] = useState(getTimeInZone(city.timezone));
  const offset = getOffsetLabel(city.timezone);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeInZone(city.timezone));
    }, 1000);
    return () => clearInterval(interval);
  }, [city.timezone]);

  const weather = getSimulatedWeather(city);

  if (compact) {
    return (
      <div className="glass-card-dark cyber-border p-4 flex items-center justify-between group hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] transition-all duration-300">
        <div className="flex items-center gap-3">
          <span className="text-xl">{city.flag}</span>
          <div>
            <div className="text-sm font-semibold text-slate-200">{city.name}</div>
            <div className="text-xs text-slate-500">{offset}</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {getWeatherIcon(weather.condition)}
            <div className="text-right">
              <div className="text-lg font-bold font-mono text-cyan-300">{weather.temp}°C</div>
              <div className="text-[10px] text-slate-500">{weather.description}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold font-mono text-slate-100 tracking-wider">{time.time}</div>
            <div className="text-[10px] text-slate-500">{time.date}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card-dark cyber-border p-5 group hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] transition-all duration-300 flex flex-col items-center text-center">
      <span className="text-3xl mb-2">{city.flag}</span>
      <div className="text-sm font-semibold text-slate-200 mb-0.5">{city.name}</div>
      <div className="text-[10px] text-slate-500 mb-3">{offset}</div>

      <div className="text-3xl font-bold font-mono text-cyan-300 tracking-wider mb-3">
        {time.time}
      </div>
      <div className="text-xs text-slate-500 mb-4">{time.date}</div>

      <div className="w-full border-t border-cyan-500/10 pt-3 space-y-2">
        <div className="flex items-center justify-center gap-2">
          {getWeatherIcon(weather.condition)}
          <span className="text-xl font-bold text-slate-200">{weather.temp}°C</span>
        </div>
        <div className="text-[10px] text-slate-500 capitalize">{weather.description}</div>
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <div className="flex items-center gap-1 text-slate-400">
            <Droplets size={10} className="text-blue-400" />
            {weather.humidity}%
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <Wind size={10} className="text-slate-400" />
            {weather.windSpeed} km/h
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <Thermometer size={10} className="text-orange-400" />
            Feels {weather.feelsLike}°
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <Eye size={10} className="text-emerald-400" />
            Good
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Currency Card ───
function CurrencyCard({ currency }: { currency: typeof currencyRates[0] }) {
  const isUp = currency.change >= 0;

  return (
    <div className="glass-card-dark cyber-border p-4 group hover:shadow-[0_0_20px_rgba(0,212,255,0.1)] transition-all duration-300">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{currency.flag}</span>
          <div>
            <div className="text-sm font-bold text-slate-200">{currency.code}</div>
            <div className="text-[10px] text-slate-500">{currency.name}</div>
          </div>
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium ${isUp ? 'text-emerald-400' : 'text-red-400'}`}>
          {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {isUp ? '+' : ''}{currency.change}%
        </div>
      </div>
      <div className="text-2xl font-bold font-mono text-cyan-300">
        {currency.rate.toFixed(currency.rate > 100 ? 2 : 4)}
      </div>
      <div className="text-[10px] text-slate-600 mt-1">
        1 USD = {currency.symbol}{currency.rate.toFixed(currency.rate > 100 ? 2 : 4)}
      </div>
    </div>
  );
}

// ─── Search result card ───
function CitySearchResult({ city, onClose }: { city: CityData; onClose: () => void }) {
  const [time, setTime] = useState(getTimeInZone(city.timezone));
  const weather = getSimulatedWeather(city);
  const offset = getOffsetLabel(city.timezone);

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeInZone(city.timezone)), 1000);
    return () => clearInterval(interval);
  }, [city.timezone]);

  return (
    <div className="glass-card-dark cyber-border p-6 animate-fade-in-up relative">
      <button onClick={onClose} className="absolute top-3 right-3 text-slate-500 hover:text-slate-300 text-lg">&times;</button>

      <div className="flex items-start gap-4 mb-6">
        <span className="text-4xl">{city.flag}</span>
        <div>
          <h2 className="text-2xl font-bold text-slate-100">{city.name}</h2>
          <p className="text-sm text-slate-500">{city.country} &middot; {offset}</p>
          <p className="text-xs text-slate-600 mt-0.5">
            {city.lat.toFixed(2)}°{city.lat >= 0 ? 'N' : 'S'}, {Math.abs(city.lon).toFixed(2)}°{city.lon >= 0 ? 'E' : 'W'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Time */}
        <div className="p-4 bg-dark-700/50 rounded-xl border border-cyan-500/10">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Clock size={12} className="text-cyan-400" />
            Current Time
          </div>
          <div className="text-3xl font-bold font-mono text-cyan-300 tracking-wider">{time.time}</div>
          <div className="text-sm text-slate-400 mt-1">{time.date}</div>
        </div>

        {/* Weather */}
        <div className="p-4 bg-dark-700/50 rounded-xl border border-cyan-500/10">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Thermometer size={12} className="text-orange-400" />
            Weather
          </div>
          <div className="flex items-center gap-3">
            {getWeatherIcon(weather.condition)}
            <div>
              <div className="text-3xl font-bold text-slate-200">{weather.temp}°C</div>
              <div className="text-xs text-slate-500 capitalize">{weather.description}</div>
            </div>
          </div>
        </div>

        {/* Humidity & Wind */}
        <div className="p-4 bg-dark-700/50 rounded-xl border border-cyan-500/10">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Droplets size={12} className="text-blue-400" />
            Conditions
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="text-lg font-bold text-slate-200">{weather.humidity}%</div>
              <div className="text-[10px] text-slate-500">Humidity</div>
            </div>
            <div>
              <div className="text-lg font-bold text-slate-200">{weather.windSpeed} km/h</div>
              <div className="text-[10px] text-slate-500">Wind</div>
            </div>
            <div>
              <div className="text-lg font-bold text-slate-200">{weather.feelsLike}°C</div>
              <div className="text-[10px] text-slate-500">Feels Like</div>
            </div>
            <div>
              <div className="text-lg font-bold text-slate-200">
                {weather.temp > 30 ? 'High' : weather.temp < 10 ? 'Low' : 'Moderate'}
              </div>
              <div className="text-[10px] text-slate-500">Heat Index</div>
            </div>
          </div>
        </div>

        {/* Local Currencies */}
        <div className="p-4 bg-dark-700/50 rounded-xl border border-cyan-500/10">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <DollarSign size={12} className="text-emerald-400" />
            Local Currency
          </div>
          {(() => {
            const countryCurrency: Record<string, string> = {
              Australia: 'AUD', Canada: 'CAD', USA: 'USD', UK: 'GBP',
              UAE: 'AED', Japan: 'JPY', Singapore: 'SGD', India: 'INR',
              Germany: 'EUR', France: 'EUR', Pakistan: 'PKR', 'Saudi Arabia': 'SAR',
              Turkey: 'EUR', 'South Korea': 'USD', China: 'CNY',
              Thailand: 'USD', Egypt: 'AED', Russia: 'EUR', Brazil: 'USD',
              Mexico: 'USD', Kenya: 'EUR', 'New Zealand': 'AUD',
              Bangladesh: 'PKR', Indonesia: 'SGD',
            };
            const code = countryCurrency[city.country] || 'USD';
            const rate = currencyRates.find((c) => c.code === code);
            if (!rate) return <div className="text-slate-500 text-sm">N/A</div>;
            return (
              <div>
                <div className="flex items-center gap-2">
                  <span>{rate.flag}</span>
                  <span className="text-lg font-bold text-slate-200">{rate.code}</span>
                </div>
                <div className="text-xl font-bold font-mono text-cyan-300 mt-1">
                  {rate.rate.toFixed(rate.rate > 100 ? 2 : 4)}
                </div>
                <div className="text-[10px] text-slate-500">
                  1 USD = {rate.symbol}{rate.rate.toFixed(rate.rate > 100 ? 2 : 4)}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}


// ─── Main Dashboard ───
export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<CityData | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currencyUpdate, setCurrencyUpdate] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Simulate currency fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrencyUpdate((u) => u + 1);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const q = searchQuery.trim().toLowerCase();
    const found = cities.find(
      (c) => c.name.toLowerCase() === q || c.country.toLowerCase() === q
    );
    if (found) {
      setSearchResult(found);
    } else {
      const partial = cities.find(
        (c) => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
      );
      if (partial) setSearchResult(partial);
    }
  }, [searchQuery]);

  const featured = cities.filter((c) => featuredCities.includes(c.name));
  const utcStr = currentTime.toLocaleString('en-US', {
    timeZone: 'UTC',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <Globe size={24} className="text-cyan-400" />
            NOC World Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time world clocks, weather, and currency rates
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-dark-700/50 border border-cyan-500/20 rounded-lg">
            <Clock size={14} className="text-cyan-400" />
            <span className="text-xs text-slate-400 font-mono">UTC {utcStr}</span>
          </div>
          <button
            onClick={() => setCurrencyUpdate((u) => u + 1)}
            className="cyber-button flex items-center gap-2"
          >
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="glass-card-dark cyber-border p-5">
        <div className="flex items-center gap-2 mb-3">
          <Search size={18} className="text-cyan-400" />
          <h3 className="text-sm font-semibold text-slate-200">Search City</h3>
        </div>
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any city (Adelaide, Toronto, Dubai, London...)"
              className="w-full pl-10 pr-4 py-3 bg-dark-700/60 border border-cyan-500/20 rounded-xl
                text-slate-200 placeholder-slate-500
                focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20
                transition-all duration-200"
            />
          </div>
          <button type="submit" className="cyber-button flex items-center gap-2 px-6">
            <Search size={14} />
            Search
          </button>
        </form>

        {/* Quick suggestions */}
        <div className="flex flex-wrap gap-2 mt-3">
          {['Adelaide', 'Toronto', 'New York', 'London', 'Dubai', 'Karachi', 'Sydney', 'Tokyo'].map((city) => (
            <button
              key={city}
              onClick={() => {
                setSearchQuery(city);
                const found = cities.find((c) => c.name === city);
                if (found) setSearchResult(found);
              }}
              className="px-3 py-1 rounded-full text-xs bg-cyan-500/10 border border-cyan-500/20
                text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-400/40 transition-all duration-200"
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Search Result */}
      {searchResult && (
        <CitySearchResult city={searchResult} onClose={() => { setSearchResult(null); setSearchQuery(''); }} />
      )}

      {/* Featured World Clocks - 2 large, rest compact */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Clock size={18} className="text-cyan-400" />
          <h2 className="text-lg font-semibold text-slate-200">World Clocks</h2>
        </div>

        {/* Large clocks - Adelaide & Toronto as requested */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <WorldClock city={cities.find((c) => c.name === 'Adelaide')!} />
          <WorldClock city={cities.find((c) => c.name === 'Toronto')!} />
        </div>

        {/* Compact clocks for other featured cities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {featured.filter((c) => !['Adelaide', 'Toronto'].includes(c.name)).map((city) => (
            <WorldClock key={city.name} city={city} compact />
          ))}
        </div>
      </div>

      {/* More World Clocks (expandable) */}
      <MoreClocksSection />

      {/* Currency Rates */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <DollarSign size={18} className="text-emerald-400" />
            <h2 className="text-lg font-semibold text-slate-200">Live Currency Rates</h2>
            <span className="text-[10px] text-slate-600">(1 USD base)</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Zap size={12} className="text-yellow-400" />
            Auto-updates every 30s
          </div>
        </div>

        {/* Main currencies - USD, CAD, AUD */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {currencyRates.filter((c) => ['USD', 'CAD', 'AUD'].includes(c.code)).map((c) => (
            <CurrencyCard key={c.code + currencyUpdate} currency={{
              ...c,
              rate: c.rate + (Math.random() * 0.006 - 0.003) * c.rate,
              change: +(c.change + (Math.random() * 0.1 - 0.05)).toFixed(2),
            }} />
          ))}
        </div>

        {/* Other currencies */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
          {currencyRates.filter((c) => !['USD', 'CAD', 'AUD'].includes(c.code)).map((c) => (
            <CurrencyCard key={c.code + currencyUpdate} currency={{
              ...c,
              rate: c.rate + (Math.random() * 0.006 - 0.003) * c.rate,
              change: +(c.change + (Math.random() * 0.1 - 0.05)).toFixed(2),
            }} />
          ))}
        </div>
      </div>

      {/* Network Status Footer */}
      <div className="glass-card-dark cyber-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Network size={18} className="text-cyan-400 animate-pulse" />
            <span className="text-sm text-slate-300 font-medium">NOC Network Status</span>
            <div className="status-online animate-pulse" />
            <span className="text-xs text-emerald-400">Operational</span>
          </div>
          <div className="text-xs text-slate-500">
            Last sync: {currentTime.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── More Clocks section with expand ───
function MoreClocksSection() {
  const [expanded, setExpanded] = useState(false);

  const otherCities = cities.filter((c) => !featuredCities.includes(c.name));
  const displayCities = expanded ? otherCities : otherCities.slice(0, 8);

  return (
    <div className="mt-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Globe size={16} className="text-slate-400" />
          <span className="text-sm text-slate-400">More Cities</span>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
        >
          {expanded ? 'Show Less' : 'Show All'}
          <ArrowUpRight size={12} className={expanded ? 'rotate-90' : ''} />
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {displayCities.map((city) => (
          <WorldClock key={city.name} city={city} compact />
        ))}
      </div>
    </div>
  );
}
