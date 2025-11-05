Feature: Team API test
  Scenario: Successful GET request to /teams endpoint
    Given the backend API is running
    When I send a GET request to the teams endpoint
    Then I should receive a 200 OK JSON response
