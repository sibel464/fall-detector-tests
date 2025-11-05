const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");


let response;

Given("the backend API is running", () => {
  cy.log("Backend 3000 portunda aktif ve çalışıyor.");
});

When("I send a GET request to the teams endpoint", () => {
  cy.request({
    method: "GET",
    url: "http://localhost:3000/teams",
    failOnStatusCode: false,
  }).then((res) => {
    response = res;
    cy.log("Response:", JSON.stringify(res.body));
  });
});

Then("I should receive a 200 OK JSON response", () => {
  expect(response.status).to.eq(200);
  expect(response.headers["content-type"]).to.include("application/json");
  cy.log("Response başarıyla doğrulandı:", JSON.stringify(response.body));
});
