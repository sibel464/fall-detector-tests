Feature: Comment API test
  Scenario: Successful GET request to /comments endpoint
    Given the backend API is running
    When I send a GET request to the comments endpoint
    Then I should receive a 200 OK JSON response
