'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Flame, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { fuelMockData } from '../../services/fuel.mock';
import { FuelPrice } from '../../types/market';
import { formatNumber, formatPercent } from '../../lib/utils';
import { LineChart } from '../../components/charts/LineChart';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

function ChangeCell({ dir, value, percent }: { dir: string; value: number; percent: number }) {
  const Icon = dir === 'up' ? TrendingUp : dir === 'down' ? TrendingDown : Minus;
  const variant = dir === 'up' ? 'success' : dir === 'down' ? 'destructive' : 'secondary';
  return (
    <div className="flex items-center gap-1.5">
      <Badge variant={variant} className="gap-1 text-xs">
        <Icon size={11} />
        {formatPercent(percent)}
      </Badge>
      {value !== 0 && (
        <span className="text-xs text-muted-foreground">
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
        <div className="p-2.5 rounded-xl" style={{ backgroundColor: 'rgba(245,158,11,0.12)' }}>
          <Flame size={22} className="text-accent-gold" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">
            {t('market.fuelPrices')}
          </h1>
          <p className="text-xs text-muted-foreground">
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
          className="xl:col-span-2"
        >
          <Card className="overflow-hidden">
            <CardHeader className="px-5 py-4">
              <CardTitle className="text-sm">Bảng giá xăng dầu</CardTitle>
            </CardHeader>
            <Separator />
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
                      style={{ backgroundColor: isSelected ? 'var(--muted)' : undefined }}
                    >
                      <td>
                        <span className="font-medium text-sm text-foreground">{fuel.name}</span>
                      </td>
                      <td className="text-right font-bold tabular-nums text-foreground">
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
            <Separator />
            <p className="px-5 py-3 text-xs text-muted-foreground">
              {t('market.disclaimer')} · {t('market.source')}
            </p>
          </Card>
        </motion.div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="xl:col-span-3"
        >
          <Card className="p-5 h-full">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-semibold text-sm text-foreground">{selected.name}</h2>
                <p className="text-xs mt-0.5 text-muted-foreground">{t('market.priceHistory')}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold tabular-nums text-foreground">
                  {formatNumber(selected.price)}
                  <span className="text-xs font-normal ml-1 text-muted-foreground">đ/lít</span>
                </p>
                <div className="flex justify-end mt-1">
                  <ChangeCell
                    dir={selected.change.direction}
                    value={selected.change.value}
                    percent={selected.change.percent}
                  />
                </div>
              </div>
            </div>
            <LineChart
              data={selected.history}
              title={selected.name}
              color="#0A2647"
              unit="đ/lít"
              height={260}
            />
            <p className="text-xs mt-2 text-center text-muted-foreground">
              Click vào từng loại xăng để xem biểu đồ
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
