#!/usr/bin/env node
'use strict';

// Pre-merge gate: every SDLC phase needs a valid human sign-off. When a PR body
// is supplied, it must be fully filled in and every checklist item ticked.
// Usage: node hooks/pre-merge-validation.js [--pr-body <file>]

const fs = require('node:fs');
const path = require('node:path');
const { PHASES, readJson, isHumanApproval } = require('./governance-lib');

const errors = [];

const { phases = {} } = readJson('docs/phase-signoffs.json');
for (const phase of PHASES) {
  if (!isHumanApproval(phases[phase])) {
    errors.push(`phase "${phase}" has no valid human sign-off in docs/phase-signoffs.json`);
  }
}

const bodyIndex = process.argv.indexOf('--pr-body');
if (bodyIndex !== -1) {
  const bodyArg = process.argv[bodyIndex + 1];
  if (!bodyArg) {
    errors.push('--pr-body requires a file path');
  } else {
    const bodyPath = path.resolve(bodyArg);
    if (!fs.existsSync(bodyPath)) {
      errors.push(`PR body file not found: ${bodyArg}`);
    } else {
      // Strip HTML comments before checking for unfilled template placeholders.
      const body = fs.readFileSync(bodyPath, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
      const placeholders = [...new Set(body.match(/<[^>\n]+>/g) || [])];
      if (placeholders.length > 0) {
        errors.push(`PR body has unfilled placeholders: ${placeholders.join(', ')}`);
      }
      if (/- \[ \]/.test(body)) {
        errors.push('PR body has unchecked checklist items');
      }
    }
  }
}

if (errors.length > 0) {
  console.error('pre-merge-validation: merge blocked');
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`pre-merge-validation: all ${PHASES.length} phases have human sign-off${bodyIndex !== -1 ? ' and the PR body is complete' : ''}.`);
