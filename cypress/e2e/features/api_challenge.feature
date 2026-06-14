# language: pt

Funcionalidade: API Trello - Consulta de Actions
  Como consumidor da API do Trello
  Quero consultar uma action específica
  Para validar o status e os dados retornados

  @api
  Cenário: GET na API do Trello e validar status e campo list.name
    Dado que eu envie uma requisição GET para a API do Trello
    Então o status code da resposta deve ser válido
    E eu devo exibir e validar o conteúdo do campo "name" da estrutura "list"