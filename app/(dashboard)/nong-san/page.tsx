'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Wheat, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { agriMockData } from '../../services/agri.mock';
import { AgriPrice } from '../../types/market';
import { formatNumber, formatPercent } from '../../lib/utils';
import { LineChart } from '../../components/charts/LineChart';
import { PriceCard } from '../../components/market/PriceCard';

const CATEGORIES = ['Tất cả', 'Lúa gạo', 'Cà phê', 'Cao su', 'Hồ tiêu', 'Điều', 'Thủy sản'];

function ChangeCell({ dir, percent }: { dir: string; percent: number }) {
  const color = dir === 'up' ? 'var(--price-up)' : dir === 'down' ? 'var(--price-down)' : 'var(--price-neutral)';
  const Icon = dir === 'up' ? TrendingUp : dir === 'down' ? TrendingDown : Minus;
  return (
    <div className="flex items-center gap-1" style={{ color }}>
      <Icon size={12} />
      <span className="font-semibold text-xs">{formatPercent(percent)}</span>
    </div>
  );
}

export default function AgriPage() {
  const { t } = useTranslation('common');
  const [selected, setSelected] = useState<AgriPrice>(agriMockData[0]);
  const [activeCategory, setActiveCategory] = useState('Tất cả');

  const filtered =
    activeCategory === 'Tất cả'
      ? agriMockData
      : agriMockData.filter((a) => a.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="p-2.5 rounded-xl" style={{ backgroundColor: 'rgba(16,185,129,0.1)' }}>
          <Wheat size={22} style={{ color: 'var(--price-up)' }} />
        </div>
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--foreground)' }}>
            {t('market.agriPrices')}
          </h1>
          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            Giá nông sản thu mua — Cập nhật 08:00 12/03/2026
          </p>
        </div>
      </motion.div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
            style={{
              backgroundColor: activeCategory === cat ? 'var(--primary)' : 'var(--muted)',
              color: activeCategory === cat ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
              borderColor: activeCategory === cat ? 'var(--primary)' : 'var(--border)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards overview (filtered) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((agri, i) => (
          <div
            key={agri.id}
            onClick={() => setSelected(agri)}
            className="cursor-pointer"
          >
            <PriceCard
              title={agri.name}
              subtitle={agri.region}
              price={agri.price}
              unit={agri.unit}
              change={agri.change}
              index={i}
            />
          </div>
        ))}
      </div>

      {/* Detail Table + Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Table */}
        <motion.div
          layout
          className="xl:col-span-2 rounded-xl border overflow-hidden"
          style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
        >
          <div className="px-5 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
            <h2 className="font-semibold text-sm" style={{ color: 'var(--foreground)' }}>
              Bảng giá chi tiết
            </h2>
          </div>
          <table className="market-table">
            <thead>
              <tr>
                <th>Nông sản</th>
                <th className="text-right">Giá</th>
                <th className="text-right">+/-</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((agri) => (
                <tr
                  key={agri.id}
                  onClick={() => setSelected(agri)}
                  className="cursor-pointer"
                  style={{
                    backgroundColor: selected.id === agri.id ? 'var(--muted)' : undefined,
                  }}
                >
                  <td>
                    <p className="font-medium text-sm" style={{ color: 'var(--foreground)' }}>
                      {agri.name}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                      {agri.category} · {agri.region}
                    </p>
                  </td>
                  <td className="text-right">
                    <p className="font-bold tabular-nums text-sm" style={{ color: 'var(--foreground)' }}>
                      {formatNumber(agri.price)}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                      {agri.unit}
                    </p>
                  </td>
                  <td>
                    <ChangeCell dir={agri.change.direction} percent={agri.change.percent} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Chart */}
        <motion.div
          layout
          className="xl:col-span-3 rounded-xl border p-5"
          style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold" style={{ color: 'var(--foreground)' }}>
                {selected.name}
              </h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                {selected.region} · {selected.category}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold tabular-nums" style={{ color: 'var(--foreground)' }}>
                {formatNumber(selected.price)}
              </p>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                {selected.unit}
              </p>
            </div>
          </div>
          <p className="text-xs font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>
            {t('market.priceHistory')}
          </p>
          <LineChart
            data={selected.history}
            title={selected.name}
            color="#10B981"
            unit={selected.unit.split('/')[1] || selected.unit}
            height={260}
          />
          <p className="text-xs mt-2 text-center" style={{ color: 'var(--muted-foreground)' }}>
            Click vào nông sản để xem biểu đồ
          </p>
        </motion.div>
      </div>
    </div>
  );
}
