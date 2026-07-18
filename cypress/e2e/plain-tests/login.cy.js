describe("Login - Plain Cypress", () => {
  beforeEach(() => {
    cy.visit("https://practice.expandtesting.com/notes/app/");
  });

  it("should login successfully", () => {
    cy.fixture("testData").then((data) => {
      cy.contains("Login").click();

      cy.get("#email").should("be.visible").type(data.email);

      cy.get("#password").type(data.password);

      cy.contains("button", "Login").click();

      cy.url().should("include", "/notes");

      cy.contains("My Notes").should("be.visible");
    });
  });
});
