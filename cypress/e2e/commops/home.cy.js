describe("Dashboard Commops Page", () => {
    beforeEach(() => {
        cy.login();
    });

    it("Berhasil load halaman Projects", () => {
        cy.visit("/sales-comops/visual-dashboard");
        cy.contains("Dashboard").should("be.visible");
        cy.contains(".page-header > .tab", "Projects")
            .should("be.visible")
            .click();
    });

    it("Berhasil load halaman Schedule", () => {
        cy.visit("/sales-comops/visual-dashboard");
        cy.contains("Dashboard").should("be.visible");
        cy.contains(".page-header > .tab", "Calendar")
            .should("be.visible")
            .click();
        cy.contains("Today Urgent Headline").should("be.visible");
    });

    it("Berhasil load halaman Prospect Monitoring", () => {
        cy.visit("/sales-comops/visual-dashboard");
        cy.contains("Dashboard").should("be.visible");
        cy.contains(".page-header > .tab > :nth-child(3)", "Prospect")
            .should("be.visible")
            .click();
        cy.contains("End Year Prognosa").should("be.visible");
    });
});
