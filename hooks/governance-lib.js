'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PHASES = ['analysis', 'planning', 'design', 'development', 'testing', 'review', 'deployment'];
const AGENT_IDS = new Set([
  'analysis', 'planning', 'design', 'development', 'test',
  'documentation', 'code-review', 'deployment',
  // legacy ids from the earlier five-agent layout; still rejected as approvers
  'requirements', 'review', 'release',
]);
const ISO_DATETIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
const AGENT_LIKE = /\b(agent|claude|bot|assistant)\b/i;

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
}

// A sign-off counts only when a named human approved it with a timestamp and evidence.
// Agent identifiers and agent-like approver names never count.
function isHumanApproval(entry) {
  if (!entry || entry.status !== 'approved') return false;
  const approver = typeof entry.approver === 'string' ? entry.approver.trim() : '';
  if (!approver || AGENT_IDS.has(approver.toLowerCase()) || AGENT_LIKE.test(approver)) return false;
  if (typeof entry.approved_at !== 'string' || !ISO_DATETIME.test(entry.approved_at)) return false;
  if (Number.isNaN(Date.parse(entry.approved_at))) return false;
  return Array.isArray(entry.evidence) && entry.evidence.some(e => typeof e === 'string' && e.trim() !== '');
}

module.exports = { ROOT, PHASES, AGENT_IDS, readJson, isHumanApproval };
