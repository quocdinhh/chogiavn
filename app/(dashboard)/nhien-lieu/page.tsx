'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Flame, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { fuelMockData } from '../../services/fuel.mock';
import { FuelPrice } from '../../types/market';
import { formatNumber, formatPercent } from '../../lib/utils';
import { LineChart } from '../../components/charts/LineChart';

function ChangeCell({ dir, value, percent }: { dir: string; value: number; percent: number }) {
  const color =
    dir === 'up' ? 'var(--price-up)' : dir === 'down' ? 'var(--price-down)' : 'var(--price-neutral)';
  const Icon = dir === 'up' ? TrendingUp : dir === 'down' ? TrendingDown : Minus;
  return (
    <div className="flex items-center gap-1" style={{ color }}>
      <Icon size={13} />
      <span className="font-semibold">{formatPercent(percent)}</span>
      {value !== 0 && (
        <span className="text-xs opacity-75">
          ({value > 0 ? '+' : ''}{formatNumber(Math.abs(value))})
        </span>
      )}
    </div>
  );
}

export default function FuelPage() {
  const { t } = useTranslation('common');
  const [selected, setSelected] = useState<FuelPrice>(fuelMockData[0]);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div
          className="p-2.5 rounded-xl"
          style={{ backgroundColor: 'rgba(245,158,11,0.12)' }}
        >
          <Flame size={22} style={{ color: 'var(--accent-gold)' }} />
        </div>
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--foreground)' }}>
            {t('market.fuelPrices')}
          </h1>
          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            Giá xăng dầu trong nước — Hiệu lực từ 10:00 12/03/2026
          </p>
        </div>
      </motion.div>

      {/* Table + Chart layout */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Price Table */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="xl:col-span-2 rounded-xl border overflow-hidden"
          style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
        >
          <div
            className="px-5 py-4 border-b"
            style={{ borderColor: 'var(--border)' }}
          >
            <h2 className="font-semibold text-sm" style={{ color: 'var(--foreground)' }}>
              Bảng giá xăng dầu
            </h2>
          </div>
          <table className="market-table">
            <thead>
              <tr>
                <th>Loại nhiên liệu</th>
                <th className="text-right">Giá (đ/lít)</th>
                <th className="text-right">Thay đổi</th>
              </tr>
            </thead>
            <tbody>
              {fuelMockData.map((fuel) => {
                const isSelected = selected.id === fuel.id;
                return (
                  <tr
                    key={fuel.id}
                    onClick={() => setSelected(fuel)}
                    className="cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? 'var(--muted)' : undefined,
                    }}
                  >
                    <td>
                      <span
                        className="font-medium text-sm"
                        style={{ color: 'var(--foreground)' }}
                      >
                        {fuel.name}
                      </span>
                    </td>
                    <td className="text-right font-bold tabular-nums" style={{ color: 'var(--foreground)' }}>
                      {formatNumber(fuel.price)}
                    </td>
                    <td className="text-right">
                      <ChangeCell
                        dir={fuel.change.direction}
                        value={fuel.change.value}
                        percent={fuel.change.percent}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="px-5 py-3 border-t text-xs" style={{ color: 'var(--muted-foreground)', borderColor: 'var(--border)' }}>
            {t('market.disclaimer')} · {t('market.source')}
          </div>
        </motion.div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="xl:col-span-3 rounded-xl border p-5"
          style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="font-semibold text-sm" style={{ color: 'var(--foreground)' }}>
                {selected.name}
              </h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                {t('market.priceHistory')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold tabular-nums" style={{ color: 'var(--foreground)' }}>
                {formatNumber(selected.price)}
                <span className="text-xs font-normal ml-1" style={{ color: 'var(--muted-foreground)' }}>
                  đ/lít
                </span>
              </p>
              <ChangeCell
                dir={selected.change.direction}
                value={selected.change.value}
                percent={selected.change.percent}
              />
            </div>
          </div>
          <LineChart
            data={selected.history}
            title={selected.name}
            color="#0A2647"
            unit="đ/lít"
            height={260}
          />
          <p className="text-xs mt-2 text-center" style={{ color: 'var(--muted-foreground)' }}>
            Click vào từng loại xăng để xem biểu đồ
          </p>
        </motion.div>
      </div>
    </div>
  );
}
