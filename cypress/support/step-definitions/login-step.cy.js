// //Dentro da cypress/support/step-definitions iremos guardar os arquivos com a referência de cada um dos steps citados nas Features 
// //e seus respectivos comandos.

/// <reference types="cypress" />
import { Given, When, And } from 'cypress-cucumber-preprocessor/steps'
import loginPage from '../pages/login-page'

//1. Acessar o site 
Given('que acesso o site', () => {
    cy.visit('https://www.automationexercise.com')
    //cy.visit('/')
    //vai buscar o site que está no arquivo cypress.config.js baseUrl: "https://www.automationexercise.com/"
})
//2.Navegar até Signup / Login 
And('navego ate o menu Signup Login', () => {
    loginPage.acessarsignup()
})

// 3. Realizar um novo cadastro de usuário 
And('preencho os campos de cadastro de usuário', () => {
    loginPage.preenchercamposcadastrousuario()
})
    
// 4. Navegar até Signup novo usuário
And('clico no botão Signup', () => {
    loginPage.acessarsignupnew()
})

//5. Preencha os campos do Formulário de cadastro do usuário
And('preencho os campos do formulário de cadastro do usuário', () => {
    loginPage.preenchercamposformulariocadastro()
})

