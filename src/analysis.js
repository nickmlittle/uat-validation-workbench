const Analysis = (() => {
  const { snapshots } = RiskData;
  const tolerance = 1000;
  const matched = (r) => !!r.l && !!r.a;
  const delta = (r) => (r.a?.exposure ?? 0) - (r.l?.exposure ?? 0);
  const magnitude = (r) => Math.abs(delta(r));
  const sign = (r) => matched(r) && r.l.exposure * r.a.exposure < 0;
  const missing = (r) => r.engine === 'CES' && !!r.a && !r.a.counterparty;
  const scale = (r) =>
    matched(r) && r.l.exposure !== 0 && Math.abs(r.a.exposure / r.l.exposure - 1.1) < 0.00001;
  const broken = (r) => !matched(r) || magnitude(r) > tolerance || missing(r);
  const rules = {
    scale: {
      title: 'Swap exposure scaling',
      engine: 'DES',
      type: 'scaling',
      description: 'Matched exposures cluster at 1.10× legacy.',
      test: scale,
    },
    fx: {
      title: 'Hedge portfolio continuity',
      engine: 'DES',
      type: 'population',
      description: 'Expected FX hedge positions are missing from Aladdin.',
      test: (r) => r.product === 'FXF' && !r.a,
    },
    cpty: {
      title: 'Missing counterparty identifiers',
      engine: 'CES',
      type: 'coverage',
      description: 'Eligible agreements have no Aladdin counterparty ID.',
      test: missing,
    },
    sign: {
      title: 'CDX direction inversion',
      engine: 'DES',
      type: 'direction',
      description: 'Matched credit index swaps carry opposite exposure signs.',
      test: (r) => r.product === 'CDX' && sign(r),
    },
    residual: {
      title: 'Residual CDX differences',
      engine: 'DES',
      type: 'residual',
      description: 'Same-direction swaps exceed the exposure tolerance.',
      test: (r) => r.product === 'CDX' && matched(r) && !sign(r) && magnitude(r) > tolerance,
    },
    only: {
      title: 'Unpaired equity options',
      engine: 'DES',
      type: 'population',
      description: 'Aladdin positions have no corresponding legacy record.',
      test: (r) => !r.l,
    },
    futures: {
      title: 'Futures exposure differences',
      engine: 'DES',
      type: 'residual',
      description: 'Matched bond futures exceed the exposure tolerance.',
      test: (r) => r.product === 'FUT' && matched(r) && magnitude(r) > tolerance,
    },
  };
  const sum = (rows, fn) => rows.reduce((s, r) => s + fn(r), 0);
  const scope = (t, e) => snapshots[t].filter((r) => e === 'All' || r.engine === e);
  function changes(rows, before) {
    const bm = new Map(before.map((r) => [r.key, r])),
      cm = new Map(rows.map((r) => [r.key, r]));
    const sets = {
      new: [],
      resolved: [],
      persistent: [],
      improved: [],
      worsened: [],
      added: [],
      departed: [],
      missing: [],
      returned: [],
    };
    for (const r of rows) {
      const b = bm.get(r.key);
      if (!b) sets.added.push(r);
      if (broken(r)) {
        if (!b || !broken(b)) sets.new.push(r);
        else {
          sets.persistent.push(r);
          if (matched(b) && matched(r) && Math.abs(magnitude(r) - magnitude(b)) > tolerance)
            sets[magnitude(r) < magnitude(b) ? 'improved' : 'worsened'].push(r);
        }
      } else if (b && broken(b)) sets.resolved.push(r);
      if (b?.a && !r.a) sets.missing.push(r);
      if (b && !b.a && r.a) sets.returned.push(r);
    }
    sets.departed = before.filter((r) => !cm.has(r.key));
    return sets;
  }
  const matches = (r, f = {}) =>
    (!f.engine || f.engine === 'All' || r.engine === f.engine) &&
    (!f.rule || rules[f.rule].test(r)) &&
    (!f.keys || f.keys.includes(r.key)) &&
    ['product', 'portfolio', 'group', 'step', 'key'].every((k) => !f[k] || r[k] === f[k]) &&
    (!f.status ||
      {
        Break: broken,
        Aligned: (x) => !broken(x),
        Matched: matched,
        'Legacy only': (x) => !x.a,
        'Aladdin only': (x) => !x.l,
        'Missing ID': missing,
      }[f.status](r)) &&
    (!f.search ||
      [r.key, r.portfolio, r.instrument, r.group, r.step, r.engine]
        .join(' ')
        .toLowerCase()
        .includes(f.search.toLowerCase()));
  function filtered(t, f, base) {
    let rows = snapshots[t];
    if (f.change) rows = changes(rows, snapshots[base])[f.change];
    return rows.filter((r) => matches(r, f));
  }
  const rate = (rows) => (rows.length ? 100 * (1 - rows.filter(broken).length / rows.length) : null);
  return {
    tolerance,
    matched,
    delta,
    magnitude,
    sign,
    missing,
    scale,
    broken,
    rules,
    sum,
    scope,
    changes,
    matches,
    filtered,
    rate,
  };
})();
