import LoginPage from "../../pages/LoginPage";
import NotesPage from "../../pages/NotesPage";

describe("Add Note - POM", () => {
  const loginPage = new LoginPage();
  const notesPage = new NotesPage();

  beforeEach(() => {
    cy.fixture("testData").as("data");

    cy.visit("https://practice.expandtesting.com/notes/app/login");

    cy.get("@data").then((data) => {
      loginPage.enterEmail(data.email);

      loginPage.enterPassword(data.password);

      loginPage.clickLoginButton();

      cy.contains("button", "Add Note").should("be.visible");
    });
  });

  it("should add a new note", () => {
    cy.get("@data").then((data) => {
      const uniqueTitle = `Automation Note ${Date.now()}`;

      notesPage.clickAddNoteButton();

      notesPage.selectCategory(data.category);

      notesPage.enterTitle(uniqueTitle);

      notesPage.enterDescription(data.noteDescription);

      notesPage.clickCreateButton();

      cy.get("#title").should("not.exist");

      cy.contains(uniqueTitle).should("be.visible");

      cy.contains(data.noteDescription).should("be.visible");
    });
  });
});
