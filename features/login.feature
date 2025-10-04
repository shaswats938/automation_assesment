Feature: User registration and login

  Scenario: Register a new user and login
    Given I am on the registration page
    When I enter registration details
    And I submit the registration
    Then I verify user is created successfully
    Given I logout and navigate to login page to login with registered user
    When I enter the registered username and password
    And I click the login button
    Then I should see the dashboard page and grab all the amounts post login page
