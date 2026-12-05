import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = ['../data/runs.js', '../src/analysis.js']
  .map((path) => readFileSync(new URL(path, import.meta.url), 'utf8'))
  .join('\n');
const { A, data } = vm.runInNewContext(source + '\n;({ A: Analysis, data: RiskData })');
const { snapshots } = data;

test('full outer population and discrepancy attribution reconcile for every run', () => {
  for (const rows of snapshots) {
    const matched = rows.filter(A.matched);
    const legacyOnly = rows.filter((r) => !r.a);
    const aladdinOnly = rows.filter((r) => !r.l);
    assert.equal(new Set(rows.map((r) => r.key)).size, rows.length);
    assert.equal(matched.length + legacyOnly.length + aladdinOnly.length, rows.length);
    const partitioned = [matched, legacyOnly, aladdinOnly].reduce(
      (sum, part) => sum + A.sum(part, A.delta),
      0,
    );
    assert.ok(Math.abs(partitioned - A.sum(rows, A.delta)) < 0.01);
    assert.ok(legacyOnly.every(A.broken) && aladdinOnly.every(A.broken));
  }
});

test('departed breaking keys never enter the newly aligned population', () => {
  const before = [{ key: 'departed', l: { exposure: 1900 }, a: null }];
  const changes = A.changes([], before);
  assert.equal(changes.departed.length, 1);
  assert.equal(changes.resolved.length, 0);
  for (const now of snapshots) {
    for (const prev of snapshots) {
      const c = A.changes(now, prev);
      assert.equal(c.new.length + c.persistent.length, now.filter(A.broken).length);
      assert.equal(
        c.persistent.length + c.resolved.length + c.departed.filter(A.broken).length,
        prev.filter(A.broken).length,
      );
    }
  }
});

test('fix evidence retains the entire original matched population and isolates residual breaks', () => {
  const pre = snapshots[4].filter(A.rules.sign.test),
    post = snapshots[5];
  assert.equal(pre.length, 82);
  assert.ok(pre.every((old) => post.some((r) => r.key === old.key && A.matched(r))));
  assert.equal(post.filter(A.rules.sign.test).length, 0);
  assert.equal(post.filter(A.rules.residual.test).length, 3);
});

test('increased CES eligibility and repaired identifiers are measured independently', () => {
  const prior = A.scope(4, 'CES'),
    current = A.scope(5, 'CES');
  const oldMissing = new Set(prior.filter(A.missing).map((r) => r.key));
  assert.equal(current.length - prior.length, 4);
  assert.equal(current.filter((r) => oldMissing.has(r.key) && !A.missing(r)).length, 15);
  assert.equal(current.filter(A.missing).length, 27);
});

test('flat FX missing counts can conceal membership churn', () => {
  const prev = snapshots[4].filter((r) => r.product === 'FXF');
  const now = snapshots[5].filter((r) => r.product === 'FXF');
  assert.equal(prev.filter((r) => !r.a).length, now.filter((r) => !r.a).length);
  const c = A.changes(now, prev);
  assert.equal(c.missing.length, 10);
  assert.equal(c.returned.length, 10);
});

test('matched zero exposure remains distinct from an absent source', () => {
  const row = snapshots[5].find((r) => r.key === 'CSA-1102');
  assert.ok(A.matched(row));
  assert.equal(A.delta(row), 0);
  assert.equal(A.broken(row), false);
  assert.equal(A.rate([]), null);
});
