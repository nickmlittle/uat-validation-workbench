// Independent synthetic snapshots. Each reconciliation key has at most one source row per side.
const RiskData = (() => {
  const dates = ['12 Mar', '13 Mar', '16 Mar', '17 Mar', '18 Mar', '18 Mar'];
  const runs = dates.map((date, i) => ({
    id: 'RUN-' + (241 + i),
    date,
    time: ['07:30', '07:34', '07:28', '07:32', '07:31', '10:42'][i],
    rev: i === 5 ? 2 : 1,
    note: [
      'Opening baseline',
      'Counterparty enrichment',
      'Margin feed update',
      'Daily validation',
      'Pre-fix baseline',
      'CDX direction patch',
    ][i],
  }));
  const portfolios = [
    'Global Credit',
    'Multi-Asset Income',
    'Absolute Return',
    'Core Fixed Income',
    'Global Opportunities',
    'Strategic Bond',
    'Diversified Growth',
    'Total Return',
    'European Credit',
    'Global Macro',
    'Income Opportunities',
    'Balanced Allocation',
  ];
  const products = [
    { code: 'CDX', name: 'Credit index swap', size: 92, group: 'Credit', step: 'Index exposure' },
    { code: 'IRS', name: 'Interest rate swap', size: 224, group: 'Rates', step: 'Rate sensitivity' },
    { code: 'FXF', name: 'FX forward', size: 120, group: 'FX hedging', step: 'Share class hedge' },
    { code: 'FUT', name: 'Bond future', size: 216, group: 'Rates', step: 'Delta equivalent' },
    { code: 'OPT', name: 'Equity option', size: 180, group: 'Equity', step: 'Delta equivalent' },
    { code: 'CSA', name: 'Collateral agreement', size: 312, group: 'Counterparty', step: 'Net exposure' },
  ];
  function snapshot(t) {
    const rows = [];
    for (const p of products) {
      for (let i = 0; i < p.size; i++) {
        if (
          (p.code === 'FUT' && i >= 208 && t >= 4) ||
          (p.code === 'CSA' && i >= 292 + t * 4) ||
          (p.code === 'FXF' && i % 12 === 11 && t < 3)
        )
          continue;
        const pi = i % 12,
          engine = p.code === 'CSA' ? 'CES' : 'DES',
          key = p.code + '-' + String(1001 + i);
        const v = Math.min(t, 4),
          sign = i % 5 === 1 ? -1 : 1;
        const base =
          sign * (Math.round((95000 + ((i * 7937 + p.size * 191) % 320000)) * (1 + 0.004 * v) * 100) / 100);
        const small = ((i % 7) - 3) * 3,
          cp = 'CPTY-' + (300 + (i % 31));
        const s = {
          exposure: base,
          reference: base,
          direction: sign === 1 ? 'Receive' : 'Pay',
          factor: 1,
          counterparty: engine === 'CES' ? cp : null,
        };
        let l = { ...s },
          a = { ...s, exposure: Math.round((base + small) * 100) / 100 };
        if (p.code === 'CDX' && t < 5 && (i + t) % 9 !== 0) {
          a.exposure = -base;
          a.direction = sign === 1 ? 'Pay' : 'Receive';
        }
        if (p.code === 'CDX' && t === 5 && i < 3) a.exposure = base + 1350;
        if (p.code === 'IRS' && i < (t < 3 ? 0 : t === 5 ? 24 : 8)) {
          a.factor = 1.1;
          a.exposure = Math.round(base * 1.1 * 100) / 100;
        }
        if (
          p.code === 'FXF' &&
          (pi === 2 || (pi === 4 && [1, 3, 5].includes(t)) || (pi === 8 && [0, 2, 4].includes(t)))
        )
          a = null;
        if (p.code === 'OPT' && i < 4) l = null;
        if (p.code === 'FUT' && i >= 200 && i < 208 && t < 4) a.exposure = base + 2400;
        if (engine === 'CES' && i < [76, 65, 56, 48, 42, 27][t]) a.counterparty = null;
        if (engine === 'CES' && i === 101) {
          l.exposure = 0;
          a.exposure = 0;
          l.reference = 0;
          a.reference = 0;
        }
        rows.push({
          key,
          i,
          engine,
          product: p.code,
          instrument: p.name,
          portfolio: portfolios[pi],
          group: p.group,
          step: p.step,
          l,
          a,
        });
      }
    }
    return rows;
  }
  return { runs, portfolios, products, snapshots: runs.map((_, i) => snapshot(i)) };
})();
