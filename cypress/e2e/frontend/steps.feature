
        # E na tela inicial localizo o produto “Men Tshirt”
        # E clico em View Product
        # E capturo o Nome do produto
        # E capturo o Valor exibido
        # Quando adiciono o produto ao carrinho
        # Então valido a mensagem de sucesso
        # E acesso o carrinho
        # E valido o Nome do produto
        # E valido o Valor do produto (consistência com a tela anterior)


README - Pedir para o GPT criar pra mim a documentação do meu arquivo READM.md no formato MarkDown.
Vou passar no meu prompt os detalhes do meu projeto.
copiar e colar dentro readme

Gerar documentação do meu arquivo README.md no formato MarkDown. 
Vou passar no meu prompt os detalhes do meu projeto.
A Funcionalidade criada foi Fluxo site automation exercice, Cenario: Automação Web (UI) Fluxo a ser automatizado.
Acessar o site
Navegar até o menu Signup Login
Preencho os campos do formulário de cadastro do usuário




No cabeçalho clicar em Products
Em Men clicar em Men Tshirt
Em Men Tshirt clico em View Product




        HIERARQUIA PARA MEU ENTENDIMENTO:
                O teste começa no arquivo .feature
                O arquivo step definition alimenta a minha feature (onde fica os meus steps)
                O arquivo page é a última camada da minha estrutura de automação é quem alimenta a minha step definition
                Criar um novo método dentro da classe
                Dentro da class 
                Mapear os campos de Input
                Criar os elementos



//6. No cabeçalho
And('E no cabeçalho clico em Products', () => {
    loginPage.acessarproducts()
})

//7. Em Men clicar em Men Tshirt 
And('em Men clico em "Men Tshirt"'() => {
    loginPage.acessarmen()
})

// //8. Em Men clicar em View Product
// And('em Men Tshirt clico em "View Product" '() => {
//     loginPage.acessartshirtshirt()
})