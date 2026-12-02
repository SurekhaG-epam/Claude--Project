'use strict';

const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const approvalPath = path.join(__dirname, '..', 'docs', 'stlc-approval.json');
const approvalRequired = /^(tests|features|pages|data)\//i;
const configFiles = new Set(['playwright.config.js', 'package.json', 'package-lock.json']);
const workflowFile = /^\.github\/workflows\//i;
const sensitivePath = /(^|\/)(\.env(?:\..*)?|playwright\/\.auth(?:\/|$)|test-results(?:\/|$)|playwright-report(?:\/|$)|blob-report(?:\/|$))/i;

function fail(message) {
  console.error(`STLC pre-commit: ${message}`);
  process.exit(1);
}

const diff = spawnSync('git', ['diff', '--cached', '--name-only'], {
  cwd: path.join(__dirname, '..'),
  encoding: 'utf8',
});

if (diff.error || diff.status !== 0) {
  fail(`could not inspect staged files${diff.error ? `: ${diff.error.message}` : ''}`);
}

const files = diff.stdout.split(/\r?\n/).filter(Boolean).map(file => file.replace(/\\/g, '/'));
if (files.length === 0) {
  console.log('STLC pre-commit: no staged files.');
  process.exit(0);
}

const sensitiveFiles = files.filter(file => sensitivePath.test(file));
if (sensitiveFiles.length > 0) {
  fail(`sensitive or generated files must not be committed: ${sensitiveFiles.join(', ')}`);
}

const testImpactingFiles = files.filter(
  file => approvalRequired.test(file) || configFiles.has(file) || workflowFile.test(file),
);
if (testImpactingFiles.length === 0) {
  console.log('STLC pre-commit: documentation-only change; approval check not required.');
  process.exit(0);
}

let approval;
try {
  approval = JSON.parse(fs.readFileSync(approvalPath, 'utf8'));
} catch (error) {
  fail(`cannot read ${path.relative(process.cwd(), approvalPath)}: ${error.message}`);
}

const approvedAtPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
const approvedAt = typeof approval.approved_at === 'string' &&
  approvedAtPattern.test(approval.approved_at) &&
  !Number.isNaN(Date.parse(approval.approved_at));
const hasEvidence = Array.isArray(approval.evidence) &&
  approval.evidence.some(item => typeof item === 'string' && item.trim() !== '');
if (
  approval.status !== 'approved' ||
  typeof approval.scope !== 'string' ||
  approval.scope.trim() === '' ||
  typeof approval.approver !== 'string' ||
  approval.approver.trim() === '' ||
  !approvedAt ||
  !hasEvidence
) {
  fail('test-impacting files require status=approved, scope, approver, ISO approved_at, and evidence in docs/stlc-approval.json');
}

console.log(`STLC pre-commit: approval recorded for ${testImpactingFiles.length} test-impacting file(s).`);
