import { useEffect, useMemo, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import api from '../api/axios';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { motion } from 'framer-motion';
import {
  BarChart2,
  TrendingUp,
  Wallet,
  ArrowUpRight,
} from 'lucide-react';

import { GlassCard, Spinner, StatCard } from '../components/ui';
import { fmt } from '../lib/format';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

const monthKey = (dateStr) => {
  const d = new Date(dateStr);

  if (Number.isNaN(d.getTime())) return null;

  return d.toLocaleString('en-US', {
    month: 'short',
    year: '2-digit',
  });
};

const buildProfitSeries = (transactions) => {
  const byMonth = {};

  transactions
    .filter(
      (t) =>
        t.transaction_type === 'profit' &&
        t.status === 'completed'
    )
    .forEach((t) => {
      const key = monthKey(t.created_at);

      if (!key) return;

      byMonth[key] =
        (byMonth[key] || 0) +
        parseFloat(t.amount || 0);
    });

  return Object.entries(byMonth)
    .map(([name, profit]) => ({
      name,
      profit: Math.round(profit * 100) / 100,
    }))
    .slice(-12);
};

const buildDistribution = (investments) => {
  const active = investments.filter(
    (i) => i.status === 'active'
  );

  if (!active.length) return [];

  const byPlan = {};

  active.forEach((inv) => {
    const label = inv.plan?.name || 'Investment';

    byPlan[label] =
      (byPlan[label] || 0) +
      parseFloat(inv.amount || 0);
  });

  return Object.entries(byPlan).map(
    ([name, value]) => ({
      name,
      value,
    })
  );
};

const EmptyChart = ({ message }) => (
  <GlassCard
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 220,
      gap: '0.75rem',
      textAlign: 'center',
    }}
  >
    <BarChart2
      size={36}
      style={{
        opacity: 0.35,
        color: 'var(--text-secondary)',
      }}
    />

    <p
      style={{
        fontSize: '0.9rem',
        maxWidth: 360,
        lineHeight: 1.55,
        color: 'var(--text-secondary)',
      }}
    >
      {message}
    </p>
  </GlassCard>
);

const Analytics = ({ theme, toggleTheme }) => {
  const [stats, setStats] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, txRes, invRes] =
          await Promise.all([
            api.get('/dashboard/stats/'),
            api.get('/transactions/'),
            api.get('/investments/'),
          ]);

        setStats(statsRes.data);

        const tx = Array.isArray(txRes.data)
          ? txRes.data
          : txRes.data?.results || [];

        const inv = Array.isArray(invRes.data)
          ? invRes.data
          : invRes.data?.results || [];

        setTransactions(tx);
        setInvestments(inv);
      } catch {
        setStats(null);
        setTransactions([]);
        setInvestments([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const profitSeries = useMemo(
    () => buildProfitSeries(transactions),
    [transactions]
  );

  const distribution = useMemo(
    () => buildDistribution(investments),
    [investments]
  );

  const summaryCards = stats
    ? [
        {
          label: 'Current balance',
          value: fmt(stats.balance),
          icon: <Wallet size={18} />,
          color: '#3b82f6',
        },
        {
          label: 'Total invested',
          value: fmt(stats.total_invested),
          icon: <TrendingUp size={18} />,
          color: '#8b5cf6',
        },
        {
          label: 'Total earned',
          value: fmt(stats.total_earned),
          icon: <TrendingUp size={18} />,
          color: '#10b981',
        },
        {
          label: 'Total withdrawn',
          value: fmt(stats.total_withdrawn),
          icon: <ArrowUpRight size={18} />,
          color: '#f59e0b',
        },
      ]
    : [];

  return (
    <DashboardLayout
      title="Analytics"
      theme={theme}
      toggleTheme={toggleTheme}
    >
      <div className="dash-page">
        <p
          style={{
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.55,
            maxWidth: 640,
          }}
        >
          Figures and charts below are calculated from your
          account activity only — no simulated performance
          data.
        </p>

        {loading ? (
          <Spinner fullPage />
        ) : !stats ? (
          <EmptyChart message="Could not load analytics. Please refresh the page." />
        ) : (
          <>
            <div className="dash-stats-grid">
              {summaryCards.map((card, i) => (
                <StatCard
                  key={card.label}
                  index={i}
                  title={card.label}
                  value={card.value}
                  icon={card.icon}
                  accentColor={card.color}
                />
              ))}
            </div>

            {profitSeries.length > 0 ? (
              <GlassCard>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      letterSpacing: '-0.02em',
                      marginBottom: '1.5rem',
                    }}
                  >
                    Profit credits over time
                  </h3>

                  <div
                    style={{
                      height: 320,
                      width: '100%',
                    }}
                  >
                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >
                      <AreaChart
                        data={profitSeries}
                        margin={{
                          top: 10,
                          right: 30,
                          left: 0,
                          bottom: 0,
                        }}
                      >
                        <defs>
                          <linearGradient
                            id="colorProfit"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#3b82f6"
                              stopOpacity={0.8}
                            />

                            <stop
                              offset="95%"
                              stopColor="#3b82f6"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>

                        <CartesianGrid
                          strokeDasharray="3 3"
                          strokeOpacity={0.1}
                          vertical={false}
                        />

                        <XAxis
                          dataKey="name"
                          stroke="var(--text-secondary)"
                        />

                        <YAxis
                          stroke="var(--text-secondary)"
                          tickFormatter={(v) => `$${v}`}
                        />

                        <Tooltip
                          formatter={(v) => [
                            fmt(v),
                            'Profit',
                          ]}
                          contentStyle={{
                            backgroundColor:
                              'rgba(15, 23, 42, 0.9)',
                            border: 'none',
                            borderRadius: '8px',
                            color: '#fff',
                          }}
                        />

                        <Area
                          type="monotone"
                          dataKey="profit"
                          stroke="#3b82f6"
                          fillOpacity={1}
                          fill="url(#colorProfit)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>
              </GlassCard>
            ) : (
              <EmptyChart message="No completed profit transactions yet. Your earnings chart will appear here once daily profits are credited." />
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: 'grid',
                gridTemplateColumns:
                  'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {distribution.length > 0 ? (
                <GlassCard>
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      letterSpacing: '-0.02em',
                      marginBottom: '1.5rem',
                    }}
                  >
                    Active investment allocation
                  </h3>

                  <div
                    style={{
                      height: 256,
                      width: '100%',
                    }}
                  >
                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >
                      <PieChart>
                        <Pie
                          data={distribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {distribution.map(
                            (entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={
                                  COLORS[
                                    index % COLORS.length
                                  ]
                                }
                              />
                            )
                          )}
                        </Pie>

                        <Tooltip
                          formatter={(v) => fmt(v)}
                          contentStyle={{
                            backgroundColor:
                              'rgba(15, 23, 42, 0.9)',
                            border: 'none',
                            borderRadius: '8px',
                            color: '#fff',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'center',
                      gap: '1rem',
                      marginTop: '1rem',
                    }}
                  >
                    {distribution.map(
                      (entry, index) => (
                        <div
                          key={entry.name}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                          }}
                        >
                          <div
                            style={{
                              width: 12,
                              height: 12,
                              borderRadius: '50%',
                              backgroundColor:
                                COLORS[
                                  index % COLORS.length
                                ],
                            }}
                          />

                          <span
                            style={{
                              fontSize: '0.85rem',
                              color:
                                'var(--text-secondary)',
                            }}
                          >
                            {entry.name}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </GlassCard>
              ) : (
                <EmptyChart message="No active investments to chart. Start an automated investment to see allocation by plan." />
              )}

              <GlassCard>
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: '1rem',
                    letterSpacing: '-0.02em',
                    marginBottom: '1.25rem',
                  }}
                >
                  Account activity
                </h3>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <li
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span
                      style={{
                        color: 'var(--text-secondary)',
                      }}
                    >
                      Active investments
                    </span>

                    <span style={{ fontWeight: 700 }}>
                      {stats.active_investments}
                    </span>
                  </li>

                  <li
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span
                      style={{
                        color: 'var(--text-secondary)',
                      }}
                    >
                      Pending deposits
                    </span>

                    <span style={{ fontWeight: 700 }}>
                      {stats.pending_deposits}
                    </span>
                  </li>

                  <li
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span
                      style={{
                        color: 'var(--text-secondary)',
                      }}
                    >
                      Pending withdrawals
                    </span>

                    <span style={{ fontWeight: 700 }}>
                      {stats.pending_withdrawals}
                    </span>
                  </li>

                  <li
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span
                      style={{
                        color: 'var(--text-secondary)',
                      }}
                    >
                      Total transactions
                    </span>

                    <span style={{ fontWeight: 700 }}>
                      {stats.total_transactions}
                    </span>
                  </li>
                </ul>
              </GlassCard>
            </motion.div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Analytics;