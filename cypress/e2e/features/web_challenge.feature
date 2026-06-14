# language: pt

Funcionalidade: Fluxo de compra na Automation Exercise
  Como um usuário do site
  Quero realizar login, buscar um produto e adicioná-lo ao carrinho
  Para que eu possa validar o item na tela de pagamento

  @web
  Cenário: Login com usuário válido
    Dado que eu acesse o site da Automation Exercise
    Quando eu realizar o login com usuário e senha válidos
    Então devo ser redirecionado para a página inicial autenticado

  @web
  Cenário: Buscar produto no site
    Dado que eu esteja logado no site
    Quando eu buscar pelo produto "Dress"
    Então devo visualizar os resultados da busca para "Dress"

  @web
  Cenário: Adicionar produto ao carrinho
    Dado que eu esteja logado no site
    E eu buscar pelo produto "Dress"
    Quando eu adicionar o primeiro produto da lista ao carrinho
    Então devo ver a confirmação de produto adicionado

  @web
  Cenário: Validar produto na tela de pagamento
    Dado que eu esteja logado no site
    E que eu tenha adicionado o produto "Dress" ao carrinho
    Quando eu acessar a página do carrinho
    Então devo visualizar o produto adicionado na lista de pagamento