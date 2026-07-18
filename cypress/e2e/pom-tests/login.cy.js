import LoginPage from "../../pages/LoginPage";

describe("Login - POM", () => {
  const loginPage = new LoginPage();

  beforeEach(() => {
    loginPage.visit();
  });

  it("should login successfully", () => {
    cy.fixture("testData").then((data) => {
      loginPage.clickLoginLink();

      loginPage.enterEmail(data.email);

      loginPage.enterPassword(data.password);

      loginPage.clickLoginButton();

      cy.url().should("include", "/notes");

      cy.contains("My Notes").should("be.visible");
    });
  });
});
