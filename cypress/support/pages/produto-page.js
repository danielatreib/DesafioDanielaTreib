/// <reference types="cypress" />
const continuacarrinho = '.modal-footer > .btn'
const acessarcarrinho = '.shop-menu > .nav > :nth-child(3) > a'

class produtoPage {
    selecionarproduto(){
        cy.contains('.product-image-wrapper', 'Men Tshirt')
            .within(() => {
                cy.contains('a', 'View Product').should('be.visible').click()
            })
    }

    clicarproduto(){
        // Altere o seletor abaixo para mapear o elemento real do nome do produto
        cy.get('.product-information h2').should('be.visible').click()
    }

    clicarvalor(){
        // Altere o seletor abaixo para mapear o elemento real do valor/preço
        cy.get('.product-information span span').should('be.visible').click()
    }   
    
    adicionarcarrinho(){
        // Altere o seletor abaixo para mapear o elemento real do botão de carrinho
        cy.get('button.cart').should('be.visible').click()
    }

    continuarcarrinho(){
        //  Altere o seletor abaixo para mapear o elemento real do botão de continuar no carrinho
        cy.get(continuacarrinho).should('be.visible').click()     
    }
    
    acessarcarrinho(){
        cy.get(acessarcarrinho).should('be.visible').click()
    }
}   export default new produtoPage()
