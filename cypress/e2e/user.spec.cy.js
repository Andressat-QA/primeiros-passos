import userData from '../fixtures/userData.json'

describe('Orange HRM testes', () => {

  const selectorsList = {
    usernameField: '[name="username"]',
    passwordField: '[name="password"]',
    loginButton: "[type='submit']",
    dashboardGrid: ".orangehrm-dashboard-grid",
    sectionTitleTopBar: '.oxd-topbar-header-breadcrumb-module',
    wrongCredentialAlert: "[role='alert']",
    myInfoButton: "[href='/web/index.php/pim/viewMyDetails']",
    firstNameField: "[name='firstName']",
    lastNameField: "[name=lastName']",
    genericField: ".oxd-input--active",
    dateField: "[placeholder='yyyy-dd-mm']",
    saveButton: ".orangehrm-left-space"

  }

  it.only ('User Info Update - Success', () => {
    cy.visit('/auth/login')
    cy.get(selectorsList.usernameField).type(userData.userSuccess.username)
    cy.get(selectorsList.passwordField).type(userData.userSuccess.password)
    cy.get(selectorsList.loginButton).click ()
    cy.location("pathname").should("equal", "/web/index.php/dashboard/index")
    cy.get(selectorsList.dashboardGrid)
    cy.get(selectorsList.myInfoButton).click()
    cy.get(selectorsList.genericField).eq(4).clear().type('Teodoro')
    cy.get(selectorsList.genericField).eq(4).clear().type('jsdh')
    cy.get(selectorsList.genericField).eq(5).clear().type('2464556')
    cy.get(selectorsList.genericField).eq(6).clear().type('2026-12-16')
    cy.get(selectorsList.genericField).eq(9).clear().type('333')
    cy.get(selectorsList.saveButton).eq(0).click()
    cy.get(selectorsList.saveButton).eq(1).click()
    cy.get('body').should('contain', 'Successfuly Updated')
     

  })

    it ('fail login', () => {
    cy.visit('/auth/login')
    cy.get(selectorsList.usernameField).type('userData.userFail.username')
    cy.get(selectorsList.passwordField).type('userData.userFail.password')
    cy.get(selectorsList.loginButton).click ()
    cy.get(selectorsList.wrongCredentialAlert)
  })
})