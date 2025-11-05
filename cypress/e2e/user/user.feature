Feature: User API test
  Scenario: Successful GET request to /users endpoint
    Given the backend API is running
    When I send a GET request to the users endpoint
    Then I should receive a 200 OK JSON response
