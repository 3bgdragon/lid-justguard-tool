'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const recovery = require('../shared/updated-state');
const native = require('../shared/kernel/src/native-preconditions');
const profile = require('../shared/kernel/src/native-preconditions-27277371.json');
const root = process.env.LID_27277371_FIXTURE;
const read = () => fs.readFileSync(path.join(root, recovery.STOCK[0][0]));

test('27277371 keeps recovery and the previous build separate', () => {
  assert.equal(profile.stock.size, 44858368);
  assert.equal(profile.warp.size, 44862464);
  assert.equal(profile.expected.length, 8);
  assert.equal(profile.vending.bootstrap.dailyRva, profile.expected[2].rva);
  const current = recovery.PROFILES.find(p => p.build === 27277371);
  const previous = recovery.PROFILES.find(p => p.build === 27024553);
  assert.equal(current.stock.length, 6);
  assert.deepEqual(current.stock.map(([file]) => file), previous.stock.map(([file]) => file));
  current.stock.forEach(([, sha], i) => assert.notEqual(sha, previous.stock[i][1]));
});

test('27277371 accepts independent edits and rejects every altered native dependency', {skip: !root}, () => {
  const b = read();
  assert.equal(recovery.matchingProfile(root).build, 27277371);
  assert.equal(native.profileFor(b).profile.build, 27277371);
  b[0x100000] ^= 1;
  assert.equal(native.validate(b), 'stock');
  for (const site of profile.expected) {
    const section = profile.stock.layout.sections.find(s => site.rva >= s.rva && site.rva + site.size <= s.rva + s.rawSize);
    const offset = section.raw + site.rva - section.rva;
    b[offset] ^= 1;
    assert.throws(() => native.validate(b), /Conflicting native/);
    b[offset] ^= 1;
  }
  assert.throws(() => native.validate(Buffer.concat([b, Buffer.of(1)])), /Unsupported/);
});
