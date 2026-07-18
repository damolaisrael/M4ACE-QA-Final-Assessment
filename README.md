# M4ACE QA Final Assessment

## Cypress Web Automation Testing

This project is my submission for the M4ACE Mentorship Program – QA Final Assessment. It demonstrates end-to-end web automation testing using Cypress and JavaScript on the Expand Testing – Notes Application.

The project implements two required user flows using both:

- Plain Cypress Test Structure
- Page Object Model (POM)

---

## Application Under Test

Expand Testing – Notes Application

https://practice.expandtesting.com/notes/app/

---

## Automated User Flows

The following user flows were automated:

- Login
- Add Note

Each flow has been implemented twice:

- Plain Cypress Tests
- Page Object Model (POM)

---

## Technologies Used

- Cypress 15.18.1
- JavaScript
- Node.js
- Page Object Model (POM)

---

## Getting Started

## Prerequisites

Before running this project, ensure the following are installed:

- Node.js (Version 18 or later recommended)
- npm (Installed automatically with Node.js)

Verify your installation:

```bash
node -v
npm -v
```

---

## Installation

1. Download and extract the project folder (if provided as a ZIP) or
2. Open Visual Studio Code (or your preferred IDE) on your computer system.
3. Open a terminal on your vscode.
4. Clone the project from GitHub
```bash
git clone https://github.com/damolaisrael/M4ACE-QA-Final-Assessment.git
```
5. Navigate to the directory:

```bash
cd M4ACE-QA-Final-Assessment
```
6. Install all required dependencies:

```bash
npm install
```

---

## Running the Tests

## Open Cypress Test Runner (Interactive Mode)

```bash
npm run cy:open
```

Select:

- E2E Testing
- Preferred browser
- Test file to execute

---

## Run All Tests (Headless Mode)

```bash
npm run cy:run
```

---

## Run Only Plain Cypress Tests

```bash
npm run plain
```

---

## Run Only POM Tests

```bash
npm run pom
```

---

## Project Features

## Login Automation

- Opens the application
- Logs in with valid credentials
- Verifies successful authentication
- Confirms navigation to the Notes Dashboard

### Add Note Automation

- Authenticated user creates a new note
- Selects a note category
- Enters a unique note title
- Adds a note description
- Saves the note
- Verifies the newly created note is displayed successfully

---

## Test Data

Test data is located in:

`cypress/fixtures/testData.json`

The fixture contains:

- Email
- Password
- Note Description
- Category

A unique note title is generated dynamically during execution to ensure the tests remain repeatable and avoid duplicate records.

## Package Scripts

| Command           | Description                                      |
| ----------------- | ------------------------------------------------ |
| `npm run cy:open` | Opens the Cypress Test Runner                    |
| `npm run cy:run`  | Runs all Cypress tests in headless mode          |
| `npm run plain`   | Runs only the Plain Cypress test suite           |
| `npm run pom`     | Runs only the Page Object Model (POM) test suite |

## Author

Adedamola Adedipe

M4ACE Mentorship Program – QA Final Assessment
