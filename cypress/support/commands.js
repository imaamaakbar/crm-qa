// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add("login", () => {
    cy.session(
        "login-session",
        () => {
            cy.visit("/login");

            // Tunggu sampai login manual selesai
            cy.window()
                .its("__STORE__.state.user.user", { timeout: 120000 })
                .should("not.equal", "");

            // Setelah login sukses → set flag
            cy.window().then((win) => {
                win.localStorage.setItem("islogin", "true");
            });
        },
        {
            cacheAcrossSpecs: true,
            validate() {
                cy.window().then((win) => {
                    expect(win.localStorage.getItem("islogin")).to.equal(
                        "true",
                    );
                });
            },
        },
    );
});
