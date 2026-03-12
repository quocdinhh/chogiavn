// ============================================================
// Market Data Types
// ============================================================

export type PriceChangeDirection = 'up' | 'down' | 'neutral';

export interface PriceChange {
  value: number;
  percent: number;
  direction: PriceChangeDirection;
}

// Fuel Prices
export interface FuelPrice {
  id: string;
  name: string;
  nameEn: string;
  unit: string;
  price: number;
  change: PriceChange;
  updatedAt: string;
  history: ChartDataPoint[];
}

// Currency Rates
export interface CurrencyRate {
  id: string;
  code: string;       // USD, EUR, JPY...
  name: string;       // US Dollar
  nameVi: string;     // Đô la Mỹ
  flag: string;       // emoji flag
  buy: number;        // giá mua
  sell: number;       // giá bán
  transfer: number;   // chuyển khoản
  change: PriceChange;
  updatedAt: string;
  history: ChartDataPoint[];
}

// Agricultural Prices
export interface AgriPrice {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  unit: string;
  price: number;
  change: PriceChange;
  region: string;
  updatedAt: string;
  history: ChartDataPoint[];
}

export interface ChartDataPoint {
  date: string;
  value: number;
}

export interface MarketSummary {
  totalFuels: number;
  totalCurrencies: number;
  totalAgri: number;
  lastUpdated: string;
}
