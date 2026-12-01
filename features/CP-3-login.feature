@CP-3 @login
Feature: Prudent Plus Health Insurance Portal - login
  As a Prudent Plus member
  I want to sign in and out securely
  So that only I can see my policy, family and benefit information

  # Login is NOT specified in CP-3 (requirements.md treats sign-in as out of scope).
  # Scenarios tagged @assumption are derived from standard portal behaviour and must be
  # confirmed against the Jira ticket. Credentials come from the test environment only;
  # never store them in this repository.


  @login @smoke @requires-approval @assumption
  Scenario: Authorized member signs in and lands on the dashboard
    Given the member is on the Prudent Plus login page
    When the member signs in with the credentials supplied by the test environment
    Then the member is redirected to "https://www.prudentplus.in/dashboard/"
    And the "Active Policies" summary is visible
    And the "Family Covered" summary is visible
    And the "I'm here to" heading is visible

  @login @negative @requires-approval @assumption
  Scenario Outline: Sign-in is rejected for invalid credentials
    Given the member is on the Prudent Plus login page
    When the member submits the username "<username>" and the password "<password>"
    Then an error message is displayed
    And the member remains on the login page
    And no dashboard content is visible
    And the error message does not reveal whether the username exists

    Examples:
      | case                      | username              | password           |
      | wrong password            | <valid-test-user>     | not-the-password   |
      | unknown user              | unknown.user@test.invalid | not-the-password |
      | empty password            | <valid-test-user>     |                    |
      | empty username            |                       | not-the-password   |
      | both fields empty         |                       |                    |

  @login @negative @assumption
  Scenario: Unauthenticated access to the dashboard is blocked
    Given the browser has no authenticated session
    When the member navigates directly to "https://www.prudentplus.in/dashboard/"
    Then the member is redirected to the login page
    And no policy, family or benefit data is visible

  @login @negative @assumption
  Scenario: Unauthenticated access to the benefits summary is blocked
    Given the browser has no authenticated session
    When the member navigates directly to "/dashboard/benefits/complete-enrolment"
    Then the member is redirected to the login page
    And no sum insured or premium values are visible

  @login @security @requires-approval @assumption
  Scenario: Password field masks the entered value
    Given the member is on the Prudent Plus login page
    When the member types into the password field
    Then the typed characters are masked

  @login @security @requires-approval @assumption
  Scenario: Member signs out and the session is ended
    Given the member is signed in and on the dashboard
    When the member signs out
    Then the member is returned to the login page
    When the member navigates back to the dashboard
    Then the member is redirected to the login page

  @login @read-only @CP-3
  Scenario: A pre-authenticated session reaches the dashboard without a login step
    Given the browser has an authorized, pre-authenticated session
    And the session is configured outside the source repository
    When the member opens the Prudent Plus dashboard
    Then the dashboard URL is on the approved Prudent Plus origin
    And the member is not redirected to the login page
