@CP-3 @dashboard
Feature: Prudent Plus Health Insurance Portal - dashboard validation
  As an authorized Prudent Plus member
  I want to review my policies, family cover, sums insured and premium
  So that I can verify my coverage without changing any account data

  # Source: requirements.md (FR-1..FR-3, US-1..US-3) and prudent-dashboard.feature.

  Background:
    Given the browser has an authorized, pre-authenticated session
    And the session is configured outside the source repository

  # ===========================================================================
  # 2. ACTIVE POLICIES BREAKDOWN  (FR-1, US-1 / US1-AC1..AC5)
  # ===========================================================================

  @active-policies @read-only @smoke @CP-3
  Scenario: Active policies summary shows the count of five
    When the member opens the Prudent Plus dashboard
    Then the "Active Policies" summary is visible
    And the active policies count is 5

  @active-policies @read-only @CP-3
  Scenario: Active policies dialog shows all three groups and five coverages
    Given the member has opened the Prudent Plus dashboard
    When the member clicks the active policies summary
    Then the "Your Policies" dialog is visible
    And the breakdown contains the "Group Mediclaim Policy" group with:
      | coverage                        |
      | Group Mediclaim Policy          |
      | EPAM sponsored Critical Illness |
      | EPAM Sponsored FSG Cover        |
    And the breakdown contains the "Group Term Life" group with:
      | coverage                            |
      | EPAM sponsored Group Term Insurance |
    And the breakdown contains the "Group Accidental Policy" group with:
      | coverage                               |
      | EPAM sponsored Group Personal Accident |

  @active-policies @read-only @CP-3
  Scenario: The count of five is the number of coverages, not the number of groups
    Given the member has opened the "Your Policies" dialog
    Then the dialog lists exactly 3 policy groups
    And the dialog lists exactly 5 coverages across those groups
    And the active policies count equals the number of listed coverages

  @active-policies @read-only @CP-3
  Scenario: Each coverage appears under the correct group only
    Given the member has opened the "Your Policies" dialog
    Then "EPAM sponsored Critical Illness" appears only under "Group Mediclaim Policy"
    And "EPAM Sponsored FSG Cover" appears only under "Group Mediclaim Policy"
    And "EPAM sponsored Group Term Insurance" appears only under "Group Term Life"
    And "EPAM sponsored Group Personal Accident" appears only under "Group Accidental Policy"

  @active-policies @read-only @negative @CP-3
  Scenario Outline: A missing or wrong policy element fails the check visibly
    Given the member has opened the "Your Policies" dialog
    Then the check fails, not skips, when "<element>" is <problem>

    Examples:
      | element                                | problem                 |
      | Active Policies summary                | missing                 |
      | active policies count                  | not equal to 5          |
      | "Your Policies" dialog                 | unavailable after click |
      | Group Term Life group                  | missing                 |
      | Group Accidental Policy group          | missing                 |
      | EPAM sponsored Group Personal Accident | missing                 |

  @active-policies @read-only @security @CP-3
  Scenario: Opening the policies dialog does not change data or navigate away
    Given the member has opened the Prudent Plus dashboard
    When the member clicks the active policies summary
    Then no write request is sent to the server
    And the page stays on the approved dashboard route
    And no link inside the dialog is followed

  @active-policies @read-only @accessibility @CP-3
  Scenario: Policies dialog is exposed to assistive technology
    Given the member has opened the "Your Policies" dialog
    Then the dialog has the accessible role "dialog"
    And the dialog has the accessible name "Your Policies"
    And the dialog can be closed with the Escape key

  # ===========================================================================
  # 3. FAMILY COVERED  (FR-2, US-2 / US2-AC1..AC3)
  # ===========================================================================

  @family-covered @read-only @smoke @CP-3
  Scenario: Family covered summary shows self plus one member
    When the member opens the Prudent Plus dashboard
    Then the "Family Covered" summary is visible
    And the family covered summary is "Self + 1 Member(s)"

  @family-covered @read-only @CP-3
  Scenario: Family dialog shows both covered people
    Given the member has opened the Prudent Plus dashboard
    When the member clicks the family covered summary
    Then a read-only family coverage dialog is visible
    And the family coverage dialog shows "Ganamanthi Surekha"
    And the family coverage dialog shows "Baby of G. Surekha"

  @family-covered @read-only @CP-3
  Scenario: Self coverage lists all five coverages
    Given the member has opened the family coverage dialog
    Then the self coverage includes "Group Mediclaim Policy"
    And the self coverage includes "EPAM sponsored Group Personal Accident"
    And the self coverage includes "EPAM sponsored Group Term Insurance"
    And the self coverage includes "EPAM sponsored Critical Illness"
    And the self coverage includes "EPAM Sponsored FSG Cover"

  @family-covered @read-only @CP-3
  Scenario: Member count matches the people listed
    Given the member has opened the family coverage dialog
    Then the dialog lists exactly 2 covered people
    And the summary "Self + 1 Member(s)" matches the number of listed people

  @family-covered @read-only @negative @CP-3
  Scenario Outline: A missing family element fails the check visibly
    Given the member has opened the family coverage dialog
    Then the check fails, not skips, when "<element>" is missing

    Examples:
      | element                                |
      | Ganamanthi Surekha                     |
      | Baby of G. Surekha                     |
      | Group Mediclaim Policy                 |
      | EPAM sponsored Group Personal Accident |
      | EPAM sponsored Group Term Insurance    |
      | EPAM sponsored Critical Illness        |
      | EPAM Sponsored FSG Cover               |

  @family-covered @read-only @security @CP-3
  Scenario: Family dialog is read-only
    Given the member has opened the family coverage dialog
    Then no control to add, remove or edit a family member is activated
    And no write request is sent to the server
    And no household detail beyond the expected labels is asserted or logged

  # ===========================================================================
  # 4. SUM INSURED & BENEFITS VALIDATION  (FR-3, US-3 / US3-AC1..AC4)
  # ===========================================================================

  @benefits @sum-insured @read-only @smoke @CP-3
  Scenario: Sum Insured tab shows the verified sums
    When the member opens "/dashboard/benefits/complete-enrolment"
    And the member selects "Sum Insured"
    Then "Group Mediclaim Policy" shows a sum insured of INR 15,00,000
    And "EPAM sponsored Critical Illness" shows a sum insured of INR 10,00,000

  @benefits @premium @read-only @smoke @CP-3
  Scenario: Premium tab shows total plan cost and company contribution
    Given the member has opened "/dashboard/benefits/complete-enrolment"
    When the member selects "Premium"
    Then the total plan cost is INR 58,000.00
    And the company contribution is INR 48,000.00

  @benefits @read-only @CP-3
  Scenario Outline: Amounts must match exactly, ignoring only currency prefix and spacing
    Given the member has opened "/dashboard/benefits/complete-enrolment"
    When the member selects "<section>"
    Then the displayed value for "<label>" has the numeric amount "<amount>"
    And the displayed value is not truncated, rounded or digit-extended

    Examples:
      | section     | label                           | amount    |
      | Sum Insured | Group Mediclaim Policy          | 15,00,000 |
      | Sum Insured | EPAM sponsored Critical Illness | 10,00,000 |
      | Premium     | Total Plan Cost                 | 58,000.00 |
      | Premium     | Company Contribution            | 48,000.00 |

  @benefits @read-only @CP-3
  Scenario: Each expected label and value appears exactly once in its section
    Given the member has opened "/dashboard/benefits/complete-enrolment"
    When the member selects "Sum Insured"
    Then "Group Mediclaim Policy" appears exactly once with exactly one value
    And "EPAM sponsored Critical Illness" appears exactly once with exactly one value
    When the member selects "Premium"
    Then "Total Plan Cost" appears exactly once with exactly one value
    And "Company Contribution" appears exactly once with exactly one value

  @benefits @read-only @CP-3
  Scenario: Switching between Sum Insured and Premium shows only the selected section
    Given the member has opened "/dashboard/benefits/complete-enrolment"
    When the member selects "Sum Insured"
    Then the sum insured values are visible
    And the premium values are not visible
    When the member selects "Premium"
    Then the premium values are visible
    And the sum insured values are not visible

  @benefits @read-only @CP-3
  Scenario: Displayed values are checked as shown, not recalculated
    Given the member has opened "/dashboard/benefits/complete-enrolment"
    When the member selects "Premium"
    Then the total plan cost is compared with the approved baseline only
    And no total, balance or unprovided benefit is calculated or asserted

  @benefits @read-only @negative @CP-3
  Scenario Outline: Wrong, missing, duplicate or redirected content fails visibly
    When the member opens "/dashboard/benefits/complete-enrolment"
    Then the check fails, not skips, when <problem>

    Examples:
      | problem                                              |
      | the page redirects away from the approved route      |
      | authentication fails or the session is unavailable   |
      | an expected label is missing                         |
      | an expected label appears more than once             |
      | a value differs from the approved baseline           |
      | a value is rounded or has extra digits               |

  @benefits @read-only @security @CP-3
  Scenario: Benefits page is not modified or submitted during validation
    Given the member has opened "/dashboard/benefits/complete-enrolment"
    Then no enrolment or payment form is submitted
    And no write request is sent to the server
    And no financial or member data is written to public logs or reports

  # ===========================================================================
  # Cross-cutting (applies to all dashboard scenarios)
  # ===========================================================================

  @cross-cutting @read-only @security @CP-3
  Scenario: Navigation is restricted to the approved allowlist
    When any dashboard scenario runs
    Then browser navigation stays on the approved Prudent Plus dashboard and benefits paths
    And an unexpected origin or redirect is reported as a failure, not followed
