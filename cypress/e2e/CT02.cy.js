describe('CT02 - Selecionar Loja e Data válida da reserva com a opção de devolver o veículo em uma loja diferente', () => {
  it('passes', () => {
    cy.visit('https://www.unidas.com.br/')
    cy.get('[data-qa="input-local-out"]').click().type('Fortaleza')
    cy.get('.store-main').first().click()

    cy.get('#switch').click({force : true})

    cy.get('.mat-calendar-body-active').first().click({ force: true })
    cy.get('[data-qa="time-list"]:not(.disabled)').first().click({ force: true })

    cy.get('body').click(0, 0)

    cy.get('.cdk-overlay-backdrop').should('not.exist')

    cy.get('#anotherStore').click().type('São Paulo')
    cy.get('.store-main').first().click()

    cy.get('.mat-calendar-body-cell:not(.mat-calendar-body-disabled)').first().click({ force: true })
    cy.get('[data-qa="continue"]').click({ force: true })
  })
})