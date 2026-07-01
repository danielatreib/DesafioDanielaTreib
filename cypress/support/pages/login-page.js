const faker = require('faker-br')
const inputname = '[data-qa="signup-name"]'
const inputemailadress = '[data-qa="signup-email"]'
const signupnew = '[data-qa="signup-button"]' 
const password = '[data-qa="password"]'
const dia = '[data-qa="days"]'
const mes = '[data-qa="months"]'
const ano = '[data-qa="years"]'
const newsletter = '[name="newsletter"]'
const firstname = '[data-qa="first_name"]'
const lastname = '[data-qa="last_name"]'
const company = '[data-qa="company"]'
const address = '[data-qa="address"]'
const address2= '[data-qa="address2"]'
const country ='[data-qa="country"]'
const state = '[data-qa="state"]'
const city = '[data-qa="city"]'
const zipcode = '[data-qa="zipcode"]'
const mobilenumber = '[data-qa="mobile_number"]'
const createaccount = '[data-qa="create-account"]' 
const products = ':nth-child(3) > .product-image-wrapper > .choose > .nav > li > a'
const men = ':nth-child(3) > .product-image-wrapper > .single-products > .productinfo > p'
const tshirt = ''
const prossiga = '[data-qa="continue-button"]'
class loginPage {
    acessarsignup(){ 
        cy.get('.shop-menu .nav a').contains('Signup')
            .click()
    }
    preenchercamposcadastrousuario(){
        const numerorandomico = Cypress._.random(0, 1e6)
        const primeironome = faker.name.firstName()
        const sobrenome = faker.name.lastName()
        cy.get(inputname).type(`${primeironome} ${sobrenome}`)
        cy.get(inputemailadress).type(`${numerorandomico}@yahoo.com.br`)
    }
    acessarsignupnew(){
        cy.get(signupnew).click()
    }
    preenchercamposformulariocadastro(){
        cy.get(password).type('123456')
        cy.get(dia).select('1')
        cy.get(mes).select('December')
        cy.get(ano).select('2000')
        cy.get(newsletter).check()
        cy.get(firstname).type('Teste')
        cy.get(lastname).type('Automacao Cypress')
        cy.get(company).type('Accenture')
        cy.get(address).type('Rua Teste')
        cy.get(address2).type('Rua Teste 2')
        cy.get(country).select('India')
        cy.get(state).type('Rio Grande do Sul')
        cy.get(city).type('Porto Alegre')
        cy.get(zipcode).type('91400-000')
        cy.get(mobilenumber).type('5199256-0000')
        cy.get(createaccount).click()
    }
    confirmocadastrocomsucesso(){
        cy.get(prossiga).click()
    }
    acessarproducts(){
        cy.get(products).click()
    }
    acessarmen(){
        cy.get(men).click()
    }    
    acessartshirt(){
        cy.get(tshirt).click()
    }
}
export default new loginPage()