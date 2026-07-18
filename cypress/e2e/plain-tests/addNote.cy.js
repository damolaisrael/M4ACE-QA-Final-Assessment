describe("Add Note - Plain Cypress", () => {
  beforeEach(() => {
    cy.fixture("testData").as("data");

    cy.visit("https://practice.expandtesting.com/notes/app/login");

    cy.get("@data").then((data) => {
      cy.get("#email").type(data.email);
      cy.get("#password").type(data.password);

      cy.contains("button", "Login").click();

      cy.contains("button", "Add Note").should("be.visible");
    });
  });

  it("should add a new note", () => {
    cy.get("@data").then((data) => {
      const uniqueTitle = `Automation Note ${Date.now()}`;

      cy.contains("button", "Add Note").click();

      cy.get("#category").select(data.category);

      cy.get("#title").type(uniqueTitle);

      cy.get("#description").type(data.noteDescription);

      cy.contains("button", "Create").click();

      cy.get("#title").should("not.exist");

      cy.contains(uniqueTitle).should("be.visible");

      cy.contains(data.noteDescription).should("be.visible");
    });
  });
});
