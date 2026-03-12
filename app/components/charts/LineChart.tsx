'use client';

import dynamic from 'next/dynamic';
import { ChartDataPoint } from '../../types/market';
import { useRef } from 'react';
import type { RefObject } from 'react';
import type { HighchartsReactRefObject } from 'highcharts-react-official';

const HighchartsReact = dynamic(() => import('highcharts-react-official'), {
  ssr: false,
});

interface LineChartProps {
  data: ChartDataPoint[];
  title?: string;
  color?: string;
  unit?: string;
  height?: number;
}

export function LineChart({
  data,
  title = 'Lịch sử giá',
  color = '#0A2647',
  unit = 'đ',
  height = 260,
}: LineChartProps) {
  const chartRef: RefObject<HighchartsReactRefObject | null> = useRef(null);

  const seriesData = data.map((d) => [new Date(d.date).getTime(), d.value] as [number, number]);

  const options = {
    chart: {
      type: 'area',
      height,
      backgroundColor: 'transparent',
      margin: [10, 10, 40, 60],
      style: { fontFamily: 'Lexend, sans-serif' },
    },
    title: { text: undefined },
    credits: { enabled: false },
    legend: { enabled: false },
    xAxis: {
      type: 'datetime',
      labels: {
        format: '{value:%d/%m}',
        style: { fontSize: '11px', color: 'var(--muted-foreground)' },
      },
      lineColor: 'var(--border)',
      tickColor: 'var(--border)',
    },
    yAxis: {
      title: { text: undefined },
      labels: {
        formatter(): string {
          const v = (this as unknown as { value: number }).value;
          if (v >= 1000) return `${(v / 1000).toFixed(0)}K`;
          return `${v}`;
        },
        style: { fontSize: '11px', color: 'var(--muted-foreground)' },
      },
      gridLineColor: 'var(--border)',
    },
    tooltip: {
      formatter(): string {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const ctx = this as unknown as { x: number; y: number };
        const date = new Date(ctx.x).toLocaleDateString('vi-VN');
        const val = new Intl.NumberFormat('vi-VN').format(ctx.y);
        return `<b>${date}</b><br/>${val} ${unit}`;
      },
      backgroundColor: 'var(--card)',
      borderColor: 'var(--border)',
      style: { color: 'var(--foreground)', fontSize: '12px' },
    },
    series: [
      {
        type: 'area',
        name: title,
        data: seriesData,
        color,
        fillColor: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, `${color}40`],
            [1, `${color}00`],
          ],
        },
        lineWidth: 2,
        marker: {
          enabled: false,
          states: { hover: { enabled: true, radius: 4 } },
        },
        states: { hover: { lineWidth: 2 } },
      },
    ],
    plotOptions: {
      area: { animation: { duration: 600 } },
    },
  };

  if (typeof window === 'undefined') {
    return (
      <div style={{ height }} className="flex items-center justify-center">
        <span className="text-muted-foreground text-[13px]">Đang tải biểu đồ...</span>
      </div>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const HC = require('highcharts');

  return <HighchartsReact ref={chartRef} highcharts={HC} options={options} />;
}
