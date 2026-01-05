'use client';

import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Card from '@/components/ui/Card';
import { useThemeMode } from '@/lib/theme';
import { useI18n } from '@/lib/i18n';
require('highcharts/modules/drilldown');

// 🍩 Dados do gráfico de pizza
const pieData = [
  { name: '2025', y: 22.35 },
  { name: '2024', y: 30.04 },
  { name: '2023', y: 19.61 },
  { name: '2022', y: 15.99 },
  { name: '2021', y: 12.01 },
];

// 📊 Dados do gráfico de barras (Receitas)
const barData = [
  { name: 'Transf. Correntes', y: 1450.78 },
  { name: 'Impostos e Taxas', y: 641.15 },
  { name: 'Transf. de Capital', y: 569.64 },
  { name: 'Receita Patrimonial', y: 199.55 },
  { name: 'Outras Correntes', y: 149.24 },
  { name: 'Contribuições', y: 114.81 },
  { name: 'Serviços', y: 110.35 },
];

export default function Charts() {
  const { theme } = useThemeMode();
  const { t } = useI18n();

  const dark = theme === 'dark';
  const chartBackground = '#ffffff00';
  const textColor = dark ? '#fff' : '#1E1E1E';
  const pieColors = ['#6C5CE7', '#00D1B2', '#66C2A5', '#C7E9C0', '#E6F2E3'];
  const barColors = [
    '#6C5CE7',
    '#00D1B2',
    '#66C2A5',
    '#C7E9C0',
    '#E6F2E3',
    '#B6E3E9',
    '#A5C8FF',
  ];

  // Série do gráfico de barras (Receitas)
  const barSeries = barData.map((item, index) => ({
    name: item.name,
    type: 'bar' as const,
    data: [item.y],
    color: barColors[index % barColors.length],
    borderRadius: 6,
    pointWidth: 50,
    grouping: false,
    pointPlacement: (index - barData.length / 2) * 0.12,
  }));

  // 📊 Opções do gráfico de barras (Receitas)
  const barOptions: Highcharts.Options = {
    chart: {
      type: 'bar',
      backgroundColor: chartBackground,
      height: barData.length * 95,
    },
    title: { text: t('section.revenues'), style: { color: textColor } },
    xAxis: {
      categories: [''],
      labels: { style: { color: textColor } },
    },
    yAxis: {
      title: { text: 'Valores', style: { color: textColor } },
      labels: { style: { color: textColor } },
      gridLineColor: dark ? '#333' : '#eee',
    },
    tooltip: {
      backgroundColor: dark ? '#1a1a1a' : '#fff',
      borderColor: dark ? '#333' : '#ccc',
      style: { color: textColor },
      valueDecimals: 2,
    },
    legend: {
      enabled: true,
      itemStyle: { color: textColor, fontWeight: 'bold', fontSize: '16px' },
      itemHoverStyle: { color: dark ? '#00D1B2' : '#6C5CE7' },
      align: 'center',
      verticalAlign: 'bottom',
      layout: 'horizontal',
      symbolRadius: 0,
      
    },
    plotOptions: {
      series: {
        dataLabels: {
          enabled: true,
          formatter: function () {
            const y = this.y;
            let formatted = '';

            if (typeof y !== 'number') {
              formatted = '';
            } else if (y >= 1000) {
              formatted = (y / 1000).toFixed(2) + ' BI';
            } else if (y >= 100) {
              formatted = (y / 100).toFixed(2) + ' MI';
            } else {
              formatted = y.toFixed(2) + ' MI';
            }

            return formatted;
          },
          align: 'right',
          style: {
            color: textColor,
            fontSize: '20px',
            fontWeight: '600',
            textOutline: 'none',
          },
        },
      },
    },
    series: barSeries,
    credits: { enabled: false },
  };

  // 🍩 Opções do gráfico de pizza
  const pieOptions: Highcharts.Options = {
    chart: { type: 'pie', backgroundColor: chartBackground },
    title: { text: t('section.performance'), style: { color: textColor } },
    tooltip: {
      pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
      backgroundColor: '#0000001f',
      borderColor: dark ? '#333' : '#ccc',
      style: { color: textColor },
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        showInLegend: true,
        dataLabels: {
          enabled: true,
          format: '<b>{point.name}</b>: {point.y:.2f}%',
          style: { color: textColor, textOutline: 'none', fontSize: '12px' },
        },
      },
    },
    legend: {
      enabled: true,
      itemStyle: { color: textColor, fontWeight: 'normal' },
      itemHoverStyle: { color: dark ? '#00D1B2' : '#6C5CE7' },
      align: 'center',
      verticalAlign: 'bottom',
      layout: 'horizontal',
      symbolRadius: 0,
    },
    colors: pieColors,
    series: [
      {
        type: 'pie',
        name: t('section.performance'),
        data: pieData,
        size: '80%',
      },
    ],
    credits: { enabled: false },
  };

  // 🏛️ Novo gráfico (Funções de Governo)
  const govOptions: Highcharts.Options = {
    chart: {
      type: 'column',
      backgroundColor: chartBackground,
      height: barData.length * 95,
    },
    title: { text: t('section.govFunctions'), style: { color: textColor } },
    xAxis: {
      type: 'category',
      labels: {
        style: { fontSize: '16px', fontWeight: '600', color: textColor },
      },
      lineWidth: 0,
      tickLength: 0,
    },
    yAxis: {
      title: { text: '' },
      gridLineColor: dark ? '#333' : '#e2e8f0',
      labels: { enabled: true },
    },
    legend: { enabled: false },
    tooltip: {
      pointFormat: '<b>{point.y:.2f} Bi</b>',
      backgroundColor: dark ? '#0f172a' : '#f9fafb',
      style: { color: textColor, },
    },
    plotOptions: {
      series: {
        borderWidth: 0,
        dataLabels: {
          enabled: true,
          inside: false,
          borderRadius: 3,
          
          backgroundColor: dark ? '#1e293b' : '#0f626c',
          style: {
            fontSize: '22px',
            fontWeight: 'bold',
            color: '#fff',
            textOutline: 'none',
          },
          formatter: function () {
            const y = this.y as number;
            if (y >= 1) return `${y.toFixed(2)} Bi`;
            return `${(y * 1000).toFixed(2)} Mi`;
          },
        },
      },
    },
    series: [
      {
        name: 'Funções de Governo',
        type: 'column',
        colorByPoint: true,
          borderRadius: 6,

        data: [
          { name: 'Saúde Pública', y: 12, drilldown: 'saude' },
          { name: 'Educação e Cultura', y: 9, drilldown: 'educacao' },
          { name: 'Infraestrutura e Transporte', y: 7, drilldown: 'infra' },
          { name: 'Segurança e Justiça', y: 5, drilldown: 'seguranca' },
          { name: 'Meio Ambiente e Energia', y: 4, drilldown: 'meioambiente' },
        ],
      },
    ],
    drilldown: {
      series: [
        {
          id: 'saude',
          type: 'column',
          data: [
            ['Hospitais', 4],
            ['Atenção Básica', 3],
            ['Vacinação', 2],
            ['Pesquisas Médicas', 3],
          ],
        },
        {
          id: 'educacao',
          type: 'column',
          data: [
            ['Ensino Fundamental', 3],
            ['Ensino Médio', 2],
            ['Universidades', 2],
            ['Cultura e Artes', 2],
          ],
        },
        {
          id: 'infra',
          type: 'column',
          data: [
            ['Rodovias', 2],
            ['Ferrovias', 1],
            ['Portos e Aeroportos', 2],
            ['Habitação', 2],
          ],
        },
        {
          id: 'seguranca',
          type: 'column',
          data: [
            ['Polícia Militar', 2],
            ['Polícia Civil', 1],
            ['Sistema Prisional', 1],
            ['Justiça e Tribunais', 1],
          ],
        },
        {
          id: 'meioambiente',
          type: 'column',
          data: [
            ['Energia Limpa', 2],
            ['Florestas e Conservação', 1],
            ['Reciclagem', 0.52325],
            ['Saneamento', 0.5],
          ],
        },
      ],
    },
    credits: { enabled: false },
  };

  // 🧱 Layout responsivo com os três gráficos
  return (
    <section className="mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
      {/* Receitas (barras) */}
      <Card className="lg:col-span-2">
        <HighchartsReact highcharts={Highcharts} options={barOptions} />
      </Card>

      {/* Pizza */}
      <Card>
        <HighchartsReact highcharts={Highcharts} options={pieOptions} />
      </Card>

      {/* Funções de governo */}
      <Card className="lg:col-span-3">
        <HighchartsReact highcharts={Highcharts} options={govOptions}  />
      </Card>
    </section>
  );
}
