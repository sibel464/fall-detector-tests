const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

let response;

Given("the backend API is running", () => {
  cy.request({
    method: "GET",
    url: "/health",
    failOnStatusCode: false
  }).then((res) => {
    expect(res.status).to.be.oneOf([200, 404]);
  });
});

// Users
When("I send a GET request to the users endpoint", () => {
  cy.request({
    method: "GET",
    url: "/users",
    failOnStatusCode: false
  }).then((res) => {
    response = res;
  });
});

// Teams
When("I send a GET request to the teams endpoint", () => {
  cy.request({
    method: "GET",
    url: "/teams",
    failOnStatusCode: false
  }).then((res) => {
    response = res;
  });
});

// Tasks
When("I send a GET request to the tasks endpoint", () => {
  cy.request({
    method: "GET",
    url: "/tasks",
    failOnStatusCode: false
  }).then((res) => {
    response = res;
  });
});

// Projects
When("I send a GET request to the projects endpoint", () => {
  cy.request({
    method: "GET",
    url: "/projects",
    failOnStatusCode: false
  }).then((res) => {
    response = res;
  });
});

// Comments
When("I send a GET request to the comments endpoint", () => {
  cy.request({
    method: "GET",
    url: "/comments",
    failOnStatusCode: false
  }).then((res) => {
    response = res;
  });
});

// Common response check
Then("I should receive a 200 OK JSON response", () => {
  expect(response.status).to.eq(200);
  expect(response.headers['content-type']).to.include('application/json');
});