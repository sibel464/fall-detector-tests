Feature: Task API test
  Scenario: Successful GET request to /tasks endpoint
    Given the backend API is running
    When I send a GET request to the tasks endpoint
    Then I should receive a 200 OK JSON response
