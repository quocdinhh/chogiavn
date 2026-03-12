'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { TrendingUp, Flame, DollarSign, Wheat, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { PriceCard } from '../components/market/PriceCard';
import { fuelMockData } from '../services/fuel.mock';
import { currencyMockData } from '../services/currency.mock';
import { agriMockData } from '../services/agri.mock';
import { formatNumber } from '../lib/utils';

function SectionCard({
  title,
  icon,
  href,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      <div
        className="flex items-center justify-between px-5 py-4 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-2">
          <span style={{ color: 'var(--accent-gold)' }}>{icon}</span>
          <h2 className="font-semibold text-sm" style={{ color: 'var(--foreground)' }}>
            {title}
          </h2>
        </div>
        <Link
          href={href}
          className="flex items-center gap-1 text-xs font-medium transition-colors"
          style={{ color: 'var(--muted-foreground)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--primary)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted-foreground)')}
        >
          Xem tất cả <ArrowRight size={12} />
        </Link>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export default function HomePage() {
  const { t } = useTranslation('common');

  const stats = [
    {
      label: 'Xăng RON 95',
      value: `${formatNumber(fuelMockData[0].price)} đ/lít`,
      change: fuelMockData[0].change,
      icon: '⛽',
    },
    {
      label: 'USD/VND',
      value: `${formatNumber(currencyMockData[0].sell)} đ`,
      change: currencyMockData[0].change,
      icon: '💵',
    },
    {
      label: 'Cà phê Robusta',
      value: `${formatNumber(agriMockData[2].price)} đ/kg`,
      change: agriMockData[2].change,
      icon: '☕',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl overflow-hidden relative p-6 md:p-8"
        style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, #164880 100%)',
        }}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={20} className="text-white opacity-80" />
            <span className="text-white text-sm opacity-80 font-medium">
              {t('home.marketOverview')}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            {t('home.welcome')}
          </h1>
          <p className="text-white opacity-70 text-sm max-w-lg">
            {t('home.subtitle')}
          </p>

          {/* Quick stats */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-lg p-3"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{s.icon}</span>
                  <span className="text-white text-xs opacity-70">{s.label}</span>
                </div>
                <p className="text-white font-bold text-sm">{s.value}</p>
                <p
                  className="text-xs mt-0.5 font-medium"
                  style={{
                    color:
                      s.change.direction === 'up'
                        ? '#6EE7B7'
                        : s.change.direction === 'down'
                        ? '#FCA5A5'
                        : 'rgba(255,255,255,0.5)',
                  }}
                >
                  {s.change.direction === 'up' ? '▲' : s.change.direction === 'down' ? '▼' : '—'}{' '}
                  {Math.abs(s.change.percent).toFixed(2)}%
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative circles */}
        <div
          className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
          style={{ background: 'var(--accent-gold)', transform: 'translate(30%, -30%)' }}
        />
        <div
          className="absolute bottom-0 right-16 w-40 h-40 rounded-full opacity-5"
          style={{ background: 'white', transform: 'translateY(40%)' }}
        />
      </motion.div>

      {/* Fuel Preview */}
      <SectionCard title={t('market.fuelPrices')} icon={<Flame size={18} />} href="/nhien-lieu">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
          {fuelMockData.map((fuel, i) => (
            <PriceCard
              key={fuel.id}
              title={fuel.name}
              price={fuel.price}
              unit="đ/lít"
              change={fuel.change}
              index={i}
            />
          ))}
        </div>
      </SectionCard>

      {/* Currency Preview */}
      <SectionCard title={t('market.currencyRates')} icon={<DollarSign size={18} />} href="/tien-te">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {currencyMockData.slice(0, 4).map((cur, i) => (
            <PriceCard
              key={cur.id}
              title={`${cur.flag} ${cur.code}`}
              subtitle={cur.nameVi}
              price={cur.sell}
              unit="đ"
              change={cur.change}
              index={i}
            />
          ))}
        </div>
      </SectionCard>

      {/* Agri Preview */}
      <SectionCard title={t('market.agriPrices')} icon={<Wheat size={18} />} href="/nong-san">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {agriMockData.slice(0, 4).map((agri, i) => (
            <PriceCard
              key={agri.id}
              title={agri.name}
              subtitle={agri.region}
              price={agri.price}
              unit={agri.unit}
              change={agri.change}
              index={i}
            />
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
