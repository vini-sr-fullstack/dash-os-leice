'use client';
import { useI18n } from '@/lib/i18n';
import {
  Wallet,
  TrendingUp,
  RefreshCcw,
  Coins,
  CreditCard,
  PiggyBank,
  CircleDollarSign,
} from 'lucide-react';

const stats = [
  { key: 'cards.realized', value: '3,03 Bi', icon: Wallet, color: 'text-emerald-600' },
  { key: 'cards.initial', value: '2,35 Bi', icon: TrendingUp, color: 'text-blue-500' },
  { key: 'cards.updated', value: '2,60 Bi', icon: RefreshCcw, color: 'text-teal-500' },
];

const stats2 = [
  { key: 'cards.committed', value: '2,69 Bi', icon: Coins, color: 'text-yellow-400' },
  { key: 'cards.paid', value: '2,17 Bi', icon: CreditCard, color: 'text-purple-400' },
  { key: 'cards.balance', value: 'R$ 1,14 Bi', icon: PiggyBank, color: 'text-pink-400' },
  { key: 'cards.fixed', value: '2,35 Bi', icon: CircleDollarSign, color: 'text-cyan-400' },
];

export default function Stats() {
  const { t } = useI18n();

  return (
    <section id="dashboard" className="mx-auto max-w-7xl px-4 space-y-6">
      {/* Linha 1 */}
      <div className="bg-emerald-600 text-white rounded-2xl p-4 sm:p-3 shadow-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-4 bg-white/10 rounded-xl p-3 sm:p-4 hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <div
                  className={`flex items-center justify-center w-14 h-14 rounded-xl bg-white/30 ${s.color}`}
                >
                  <Icon size={30} strokeWidth={2.2} />
                </div>
                <div>
                  <div className="text-sm font-medium opacity-90">{t(s.key)}</div>
                  <div className="text-2xl font-semibold">{s.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Linha 2 */}
      <div className="bg-cyan-900 text-white rounded-2xl p-4 sm:p- shadow-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats2.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-4 bg-white/10 rounded-xl p-3 sm:p-4 hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <div
                  className={`flex items-center justify-center w-14 h-14 rounded-xl bg-white/30 ${s.color}`}
                >
                  <Icon size={30} strokeWidth={2.2} />
                </div>
                <div>
                  <div className="text-sm font-medium opacity-90">{t(s.key)}</div>
                  <div className="text-2xl font-semibold">{s.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
