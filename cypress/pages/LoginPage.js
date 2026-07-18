class LoginPage {
  visit() {
    cy.visit("https://practice.expandtesting.com/notes/app/");
  }

  clickLoginLink() {
    cy.contains("Login").click();
  }

  enterEmail(email) {
    cy.get("#email").type(email);
  }

  enterPassword(password) {
    cy.get("#password").type(password);
  }

  clickLoginButton() {
    cy.contains("button", "Login").click();
  }
}

export default LoginPage;
