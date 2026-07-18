class NotesPage {
  clickAddNoteButton() {
    cy.contains("button", "Add Note").click();
  }

  selectCategory(category) {
    cy.get("#category").select(category);
  }

  enterTitle(title) {
    cy.get("#title").type(title);
  }

  enterDescription(description) {
    cy.get("#description").type(description);
  }

  clickCreateButton() {
    cy.contains("button", "Create").click();
  }
}

export default NotesPage;
