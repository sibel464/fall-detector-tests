import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

let response;

Given("the backend API is running", () => {
  cy.log("Backend aktif, 3000 portunda çalışıyor");
});

When("I send a GET request to the comments endpoint", () => {
  cy.request({
    method: "GET",
    url: "http://localhost:3000/comments", // API adresin burası
    failOnStatusCode: false, // hata olsa bile test çökmeyecek
  }).then((res) => {
    cy.log("Response:", JSON.stringify(res.body));
    response = res;
  });
});

Then("I should receive a 200 OK JSON response", () => {
  expect(response.status).to.eq(200);
  expect(response.headers["content-type"]).to.include("application/json");
  cy.log("Response başarılı:", JSON.stringify(response.body));
});
