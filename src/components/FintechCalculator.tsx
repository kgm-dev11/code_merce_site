import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, AlertCircle } from 'lucide-react';

export const FintechCalculator: React.FC = () => {
  const [principalStr, setPrincipalStr] = useState('10000');
  const [rateStr, setRateStr] = useState('12');
  const [yearsStr, setYearsStr] = useState('5');

  const principal = Number(principalStr);
  const rate = Number(rateStr);
  const years = Number(yearsStr);

  const validationError = useMemo(() => {
    if (principalStr.trim() === '' || Number.isNaN(principal) || principal <= 0) {
      return 'Enter a valid initial principal greater than ₹0.';
    }
    if (principal > 100000000) {
      return 'Principal must be ₹10,00,00,000 or less.';
    }
    if (rateStr.trim() === '' || Number.isNaN(rate) || rate < 0 || rate > 100) {
      return 'Annual interest rate must be between 0% and 100%.';
    }
    if (yearsStr.trim() === '' || Number.isNaN(years) || years < 1 || years > 50) {
      return 'Duration must be between 1 and 50 years.';
    }
    return null;
  }, [principalStr, rateStr, yearsStr, principal, rate, years]);

  const { totalValue, interestEarned, series } = useMemo(() => {
    if (validationError) {
      return { totalValue: 0, interestEarned: 0, series: [] as { year: number; value: number }[] };
    }

    const finalAmount = principal * Math.pow(1 + rate / 100, years);
    const earned = Math.max(0, finalAmount - principal);
    const points: { year: number; value: number }[] = [];

    const stepCount = Math.min(Math.round(years), 20);
    for (let i = 1; i <= stepCount; i++) {
      const t = (i / stepCount) * years;
      points.push({
        year: Number(t.toFixed(1)),
        value: principal * Math.pow(1 + rate / 100, t),
      });
    }

    return {
      totalValue: finalAmount,
      interestEarned: earned,
      series: points,
    };
  }, [principal, rate, years, validationError]);

  const formatINR = (val: number) =>
    `₹${val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: 0.05 }}
      className="cm-card flex h-full flex-col justify-between p-6 sm:p-7"
    >
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-[#079B70]">
                <Calculator className="h-4 w-4" />
              </span>
              <h3 className="font-display text-xl font-extrabold text-[#111C43]">
                FinTech Calculator
              </h3>
            </div>
            <p className="mt-1.5 text-xs text-[#687386]">
              Compound Interest &amp; Investment Growth ·{' '}
              <span className="font-mono font-semibold text-[#079B70]">A = P(1 + r/100)^t</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="calc-principal"
              className="block font-mono text-[11px] font-semibold text-[#687386]"
            >
              Initial Principal (₹)
            </label>
            <input
              id="calc-principal"
              type="number"
              min={1}
              step={500}
              value={principalStr}
              onChange={(e) => setPrincipalStr(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F5F7FC] px-3 py-2 font-mono text-sm font-semibold text-[#111C43] focus:border-[#079B70] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="calc-rate"
              className="block font-mono text-[11px] font-semibold text-[#687386]"
            >
              Annual Rate (%)
            </label>
            <input
              id="calc-rate"
              type="number"
              min={0}
              max={100}
              step={0.5}
              value={rateStr}
              onChange={(e) => setRateStr(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F5F7FC] px-3 py-2 font-mono text-sm font-semibold text-[#111C43] focus:border-[#079B70] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="calc-years"
              className="block font-mono text-[11px] font-semibold text-[#687386]"
            >
              Duration (Years)
            </label>
            <input
              id="calc-years"
              type="number"
              min={1}
              max={50}
              step={1}
              value={yearsStr}
              onChange={(e) => setYearsStr(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F5F7FC] px-3 py-2 font-mono text-sm font-semibold text-[#111C43] focus:border-[#079B70] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {validationError ? (
          <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-[#B45309]">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{validationError}</span>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#687386]">
                  Initial Investment
                </div>
                <div className="mt-1 truncate font-mono text-sm font-bold text-[#111C43]">
                  {formatINR(principal)}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#047857]">
                  Interest Earned
                </div>
                <div className="mt-1 truncate font-mono text-sm font-bold text-[#079B70]">
                  {formatINR(interestEarned)}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#047857]">
                  <span>Total Value</span>
                  <TrendingUp className="h-3.5 w-3.5" />
                </div>
                <div className="mt-1 truncate font-mono text-sm font-extrabold text-[#111C43]">
                  {formatINR(totalValue)}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F5F7FC] p-3.5">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#687386]">
                <span>Compounded Growth Trajectory</span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-xs bg-[#CBD5E1]" />
                    Principal
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-xs bg-[#079B70]" />
                    Growth
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 360 88"
                className="h-22 w-full"
                role="img"
                aria-label="Compound interest growth visualization"
              >
                <line x1="0" y1="76" x2="360" y2="76" stroke="#E2E8F0" strokeWidth="1" />
                {series.map((pt, i) => {
                  const maxVal = Math.max(totalValue, 1);
                  const chartH = 64;
                  const gap = 4;
                  const barW = Math.max(6, (360 - gap * (series.length + 1)) / series.length);
                  const x = gap + i * (barW + gap);
                  const totalH = (pt.value / maxVal) * chartH;
                  const prinH = (principal / maxVal) * chartH;
                  const gainH = Math.max(0, totalH - prinH);

                  return (
                    <g key={pt.year}>
                      <rect
                        x={x}
                        y={76 - prinH}
                        width={barW}
                        height={prinH}
                        rx="2"
                        fill="#CBD5E1"
                      />
                      <rect
                        x={x}
                        y={76 - prinH - gainH}
                        width={barW}
                        height={gainH}
                        rx="2"
                        fill="#079B70"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};
