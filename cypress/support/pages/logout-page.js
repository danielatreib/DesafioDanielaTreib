class logoutPage {
    sairlogout(){ 

        cy.get('ul.nav.navbar-nav').contains('a','Logout')
            .click()
    }
}
export default new logoutPage()