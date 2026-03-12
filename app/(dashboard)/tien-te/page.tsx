'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { currencyMockData } from '../../services/currency.mock';
import { CurrencyRate } from '../../types/market';
import { formatNumber, formatPercent } from '../../lib/utils';
import { LineChart } from '../../components/charts/LineChart';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

function ChangeCell({ dir, percent }: { dir: string; percent: number }) {
  const Icon = dir === 'up' ? TrendingUp : dir === 'down' ? TrendingDown : Minus;
  const variant = dir === 'up' ? 'success' : dir === 'down' ? 'destructive' : 'secondary';
  return (
    <Badge variant={variant} className="gap-1 font-semibold text-xs">
      <Icon size={11} />
      {formatPercent(percent)}
    </Badge>
  );
}

export default function CurrencyPage() {
  const { t } = useTranslation('common');
  const [selected, setSelected] = useState<CurrencyRate>(currencyMockData[0]);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="p-2.5 rounded-xl bg-primary/10">
          <DollarSign size={22} className="text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">
            {t('market.currencyRates')}
          </h1>
          <p className="text-xs text-muted-foreground">
            Tỷ giá ngoại tệ VCB — Cập nhật lúc 09:00 12/03/2026
          </p>
        </div>
      </motion.div>

      {/* Table + Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Table */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="xl:col-span-3"
        >
          <Card className="overflow-hidden">
            <CardHeader className="px-5 py-4">
              <CardTitle className="text-sm">Bảng tỷ giá (VND)</CardTitle>
            </CardHeader>
            <Separator />
            <table className="market-table">
              <thead>
                <tr>
                  <th>Đồng tiền</th>
                  <th className="text-right">Mua vào</th>
                  <th className="text-right">Chuyển khoản</th>
                  <th className="text-right">Bán ra</th>
                  <th className="text-right">Thay đổi</th>
                </tr>
              </thead>
              <tbody>
                {currencyMockData.map((cur) => {
                  const isSelected = selected.id === cur.id;
                  return (
                    <tr
                      key={cur.id}
                      onClick={() => setSelected(cur)}
                      className="cursor-pointer"
                      style={{ backgroundColor: isSelected ? 'var(--muted)' : undefined }}
                    >
                      <td>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{cur.flag}</span>
                          <div>
                            <p className="font-semibold text-sm text-foreground">{cur.code}</p>
                            <p className="text-xs text-muted-foreground">{cur.nameVi}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-right tabular-nums text-sm text-foreground">
                        {formatNumber(cur.buy)}
                      </td>
                      <td className="text-right tabular-nums text-sm font-semibold text-foreground">
                        {formatNumber(cur.transfer)}
                      </td>
                      <td className="text-right tabular-nums text-sm text-foreground">
                        {formatNumber(cur.sell)}
                      </td>
                      <td className="text-right">
                        <ChangeCell dir={cur.change.direction} percent={cur.change.percent} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <Separator />
            <p className="px-5 py-3 text-xs text-muted-foreground">
              {t('market.disclaimer')} · Nguồn: Vietcombank
            </p>
          </Card>
        </motion.div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="xl:col-span-2"
        >
          <Card className="p-5 h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selected.flag}</span>
                <div>
                  <p className="font-semibold text-foreground">{selected.code} / VND</p>
                  <p className="text-xs text-muted-foreground">{selected.nameVi}</p>
                </div>
              </div>
              <ChangeCell dir={selected.change.direction} percent={selected.change.percent} />
            </div>

            {/* Buy/Sell/Transfer cards */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { label: 'Mua vào', value: selected.buy },
                { label: 'T.Khoản', value: selected.transfer },
                { label: 'Bán ra', value: selected.sell },
              ].map((item) => (
                <div key={item.label} className="rounded-lg p-2 text-center bg-muted">
                  <p className="text-xs mb-0.5 text-muted-foreground">{item.label}</p>
                  <p className="font-bold text-sm tabular-nums text-foreground">
                    {formatNumber(item.value)}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs font-medium mb-2 text-muted-foreground">
              {t('market.priceHistory')}
            </p>
            <LineChart
              data={selected.history}
              title={`${selected.code}/VND`}
              color="#0A2647"
              unit="đ"
              height={200}
            />
            <p className="text-xs mt-2 text-center text-muted-foreground">
              Click vào từng tiền tệ để xem biểu đồ
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
