import { Given, When, And } from 'cypress-cucumber-preprocessor/steps'
import loginPage from '../pages/login-page'
import produtoPage from '../pages/produto-page'
import logoutPage from '../pages/logout-page'

Given('que acesso o site', () => {
    cy.visit('/')
})

And('navego ate o menu Signup Login', () => {
    loginPage.acessarsignup()
})

And('preencho os campos de cadastro de usuário', () => {
    loginPage.preenchercamposcadastrousuario()
})
    
And('clico no botão Signup', () => {
    loginPage.acessarsignupnew()
})

And('preencho os campos do formulário de cadastro do usuário', () => {
    loginPage.preenchercamposformulariocadastro()
})
And('confirmo o cadastro realizado com sucesso', () => {
    loginPage.confirmocadastrocomsucesso()
})

And('acesso as informações do produto', () => {
    produtoPage.selecionarproduto()
})

And('clico no nome do produto',() => {
    produtoPage.clicarproduto()
})

And('clico no valor do produto',() => {
    produtoPage.clicarvalor()
})

And('adiciono ao carrinho',() => {
   produtoPage.adicionarcarrinho()
})

And('continuo no carrinho',() => {
    produtoPage.continuarcarrinho()
})

And('acessar carrinho de compras',() => {
    produtoPage.acessarcarrinho()
})

And('navego ate o menu Logout',() => {
    logoutPage.sairlogout()
})