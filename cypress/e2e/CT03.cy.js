describe('CT03 - Informar um cupom inválido ', () => {
  it('passes', () => {
    cy.visit('https://www.unidas.com.br/')

    cy.get('[data-qa="input-local-out"]').click().type('Fortaleza')
    cy.get('.store-main').first().click()

    cy.get('.mat-calendar-body-active').first().click({ force: true })
    cy.get('[data-qa="time-list"]:not(.disabled)').first().click({ force: true })

    cy.get('.mat-calendar-body-cell:not(.mat-calendar-body-disabled)').first().click({ force: true })
    cy.get('[formcontrolname="hourDev"]').click({ force: true })
    cy.get('[data-qa="time-list"]:not(.disabled)').first().scrollIntoView().click({ force: true })

    cy.get('body').click(0, 0)
    cy.get('.cdk-overlay-backdrop').should('not.exist')

    cy.get('[formcontrolname="coupon"]').type('CUPOMINVALIDO')
    cy.get('.button-cp').click()

    cy.get('.default-modal__content.error p', { timeout: 10000 }).should('be.visible')
  })
})