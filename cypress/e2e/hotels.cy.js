describe('Cypress', () => {
    beforeEach(() => {
        cy.intercept('GET', 'PacktPublishing/React-Projects-Second-Edition/hotels',)
        cy.intercept('GET', 'PacktPublishing/React-Projects-Second-Edition/hotels/*', { fixture: 'hotel.json' })
        cy.intercept('GET', 'PacktPublishing/React-Projects-Second-Edition/hotels/*/reviews', [])
    })

    it('opens the app and clicks on a hotel', () => {
        cy.visit('http://localhost:3000')

        cy.get('a').first().click()
        cy.location('pathname').should('include', 'hotel')
   
        

        cy.get('[data-cy=addReview]').click();
        cy.location('pathname').should('include', 'new')
   
        

        cy.get('form').within(() => {
            cy.get('input[name=title').type('Test review')
            cy.get('input[name=description').type('Is a test review by Cypress')
            cy.get('input[name=rating').type(4)
            cy.get('button').click()
        });
    
        
        
        cy.wait(600); 

        cy.get('h3').contains('Test review');
        cy.get('div').contains('Is a test review by Cypress')
    })

})  