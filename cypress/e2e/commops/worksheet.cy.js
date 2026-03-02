describe("Worksheet Commops Page", () => {
    beforeEach(() => {
        cy.login();
    });

    it("Berhasil load halaman utama Worksheet", () => {
        cy.visit("/sales-comops/worksheet");
        cy.contains("Worksheet").should("be.visible");
    });

    //  it("Berhasil load halaman Worksheet check pagination", () => {
    //     cy.visit("/sales-comops/worksheet");
    //     cy.contains("Worksheet").should("be.visible");
    //     cy.get("")

    // });

    it("Berhasil load halaman utama add tender Worksheet", () => {
        cy.visit("/sales-comops/worksheet");
        cy.contains("Worksheet").should("be.visible");
    });
});
