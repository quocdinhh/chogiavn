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
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const CATEGORIES = ['Tất cả', 'Lúa gạo', 'Cà phê', 'Cao su', 'Hồ tiêu', 'Điều', 'Thủy sản'];

function ChangeCell({ dir, percent }: { dir: string; percent: number }) {
  const Icon = dir === 'up' ? TrendingUp : dir === 'down' ? TrendingDown : Minus;
  const variant = dir === 'up' ? 'success' : dir === 'down' ? 'destructive' : 'secondary';
  return (
    <Badge variant={variant} className="gap-1 text-xs">
      <Icon size={11} />
      {formatPercent(percent)}
    </Badge>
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
        <div className="p-2.5 rounded-xl bg-(--price-up)/10">
          <Wheat size={22} className="text-price-up" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">
            {t('market.agriPrices')}
          </h1>
          <p className="text-xs text-muted-foreground">
            Giá nông sản thu mua — Cập nhật 08:00 12/03/2026
          </p>
        </div>
      </motion.div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat}
            size="sm"
            variant={activeCategory === cat ? 'default' : 'outline'}
            onClick={() => setActiveCategory(cat)}
            className="rounded-full text-xs h-7 px-3"
          >
            {cat}
          </Button>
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
        <motion.div layout className="xl:col-span-2">
          <Card className="overflow-hidden">
            <CardHeader className="px-5 py-4">
              <CardTitle className="text-sm">Bảng giá chi tiết</CardTitle>
            </CardHeader>
            <Separator />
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
                      <p className="font-medium text-sm text-foreground">{agri.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {agri.category} · {agri.region}
                      </p>
                    </td>
                    <td className="text-right">
                      <p className="font-bold tabular-nums text-sm text-foreground">
                        {formatNumber(agri.price)}
                      </p>
                      <p className="text-xs text-muted-foreground">{agri.unit}</p>
                    </td>
                    <td className="text-right">
                      <ChangeCell dir={agri.change.direction} percent={agri.change.percent} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </motion.div>

        {/* Chart */}
        <motion.div layout className="xl:col-span-3">
          <Card className="p-5 h-full">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-semibold text-foreground">{selected.name}</h2>
                <p className="text-xs mt-0.5 text-muted-foreground">
                  {selected.region} · {selected.category}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold tabular-nums text-foreground">
                  {formatNumber(selected.price)}
                </p>
                <p className="text-xs text-muted-foreground">{selected.unit}</p>
              </div>
            </div>
            <p className="text-xs font-medium mb-2 text-muted-foreground">
              {t('market.priceHistory')}
            </p>
            <LineChart
              data={selected.history}
              title={selected.name}
              color="#10B981"
              unit={selected.unit.split('/')[1] || selected.unit}
              height={260}
            />
            <p className="text-xs mt-2 text-center text-muted-foreground">
              Click vào nông sản để xem biểu đồ
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
