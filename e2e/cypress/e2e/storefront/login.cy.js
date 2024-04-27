describe('Login Test', () => {
  it('passes', () => {
    cy.visit('https://www.lidcore.com/');
    cy.contains('Sign in').click();
  })
})