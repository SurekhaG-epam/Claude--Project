#!/usr/bin/env node
'use strict';

// Blocks entry into an SDLC phase unless every earlier phase has a recorded
// human sign-off, and Gate 3 (STLC approval) is recorded before testing.
// Usage: node hooks/before-transition.js <analysis|planning|design|development|testing|review|deployment>

const { PHASES, readJson, isHumanApproval } = require('./governance-lib');

function fail(message) {
  console.error(`before-transition: ${message}`);
  process.exit(1);
}

const target = process.argv[2];
if (!PHASES.includes(target)) {
  fail(`usage: node hooks/before-transition.js <${PHASES.join('|')}>`);
}

const { phases = {} } = readJson('docs/phase-signoffs.json');
const earlier = PHASES.slice(0, PHASES.indexOf(target));
const missing = earlier.filter(phase => !isHumanApproval(phases[phase]));
if (missing.length > 0) {
  fail(`cannot enter "${target}": no valid human sign-off for ${missing.join(', ')} in docs/phase-signoffs.json`);
}

if (target === 'testing' && !isHumanApproval(readJson('docs/stlc-approval.json'))) {
  fail('cannot enter "testing": Gate 3 STLC approval is not recorded in docs/stlc-approval.json');
}

console.log(`before-transition: "${target}" allowed; all earlier phases have human sign-off.`);
