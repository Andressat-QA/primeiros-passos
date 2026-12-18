import userData from '../fixtures/userData.json'
import LoginPage from '../pages/loginPage'
import DashboardPage from '../pages/dashboardPage'
import MenuPage from '../pages/menuPage'

const loginPage = new LoginPage()
const dashboardPage = new DashboardPage()
const menuPage = new MenuPage()


describe('Orange HRM testes', () => {

  const selectorsList = {
    
    firstNameField: "[name='firstName']",
    lastNameField: "[name=lastName']",
    genericField: ".oxd-input--active",
    dateField: "[placeholder='yyyy-dd-mm']",
    saveButton: ".orangehrm-left-space",
    dropdownButton: ".oxd-select-wrapper",
    optionField: ".oxd-select-option"

  }

  it.only ('User Info Update - Success', () => {
    loginPage.accessLoginPage()
    loginPage.loginWithUser(userData.userSuccess.username,userData.userSuccess.password)
    
    dashboardPage.checkDaschboardPage()

    menuPage.accessMyInfo()
    
   
   

    cy.get(selectorsList.genericField).eq(4).clear().type('Teodoro')
    cy.get(selectorsList.genericField).eq(4).clear().type('jsdh')
    cy.get(selectorsList.genericField).eq(5).clear().type('2464556')
    cy.get(selectorsList.genericField).eq(6).clear().type('2026-12-16')
    cy.get(selectorsList.genericField).eq(8).clear().type('333')
    cy.get(selectorsList.saveButton).eq(0).click()
    cy.get(selectorsList.saveButton).eq(1).click()
     cy.get('body').should('contain', 'Success')
    cy.get(selectorsList.dropdownButton).eq(0).click()
    .contains(selectorsList.optionField, 'Albanian').click()
    cy.get(selectorsList.dropdownButton).eq(1).click()
    .contains(selectorsList.optionField, 'Other').click()
    cy.get('body').should('contain', 'Success')
    
    

  })

    it ('fail login', () => {
    cy.visit('/auth/login')
    cy.get(selectorsList.usernameField).type('userData.userFail.username')
    cy.get(selectorsList.passwordField).type('userData.userFail.password')
    cy.get(selectorsList.loginButton).click ()
    cy.get(selectorsList.wrongCredentialAlert)
  })
})