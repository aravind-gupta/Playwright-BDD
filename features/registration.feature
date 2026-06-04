Feature: User Registration on Demo Web Shop

  Scenario: Successful new user registration
    Given User navigates to the registration page
    When User fills the registration form with valid details
    And User submits the registration form
    Then User should see the registration success message "Your registration completed"