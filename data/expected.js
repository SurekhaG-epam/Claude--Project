// Verified CP-3 baseline (requirements.md FR-1, FR-2). Assert only these values.
module.exports = {
  activePolicyCount: '5',
  policyGroups: [
    {
      name: 'Group Mediclaim Policy',
      coverages: [
        'Group Mediclaim Policy',
        'EPAM sponsored Critical Illness',
        'EPAM Sponsored FSG Cover',
      ],
    },
    {
      name: 'Group Term Life',
      coverages: ['EPAM sponsored Group Term Insurance'],
    },
    {
      name: 'Group Accidental Policy',
      coverages: ['EPAM sponsored Group Personal Accident'],
    },
  ],
  familySummary: 'Self + 1 Member(s)',
  familyMembers: ['Ganamanthi Surekha', 'Baby of G. Surekha'],
  selfCoverage: [
    'Group Mediclaim Policy',
    'EPAM sponsored Group Personal Accident',
    'EPAM sponsored Group Term Insurance',
    'EPAM sponsored Critical Illness',
    'EPAM Sponsored FSG Cover',
  ],
};
