Feature: Project API test
  Scenario: Successful GET request to /projects endpoint
    Given the backend API is running
    When I send a GET request to the projects endpoint
    Then I should receive a 200 OK JSON response
