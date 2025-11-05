const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

let response;

Given("the backend API is running", () => {
  cy.request({
    method: "GET",
    url: "http://localhost:3000/health",
    failOnStatusCode: false
  }).then((res) => {
    expect(res.status).to.be.oneOf([200, 404]);
  });
});

When("I send a GET request to the users endpoint", () => {
  cy.request({
    method: "GET",
    url: "http://localhost:3000/users",
    failOnStatusCode: false
  }).then((res) => {
    response = res;
  });
});

Then("I should receive a 200 OK JSON response", () => {
  expect(response.status).to.eq(200);
  expect(response.headers["content-type"]).to.include("application/json");
  cy.log("User endpoint doğrulandı:", JSON.stringify(response.body));
});
