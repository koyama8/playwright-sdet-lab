@web @movies
Feature: Filmes Web
    Como usuário autenticado no Playwright Lab
    Quero acessar os filmes cadastrados
    Para visualizar o catálogo disponível no sistema

    @CT_WEB_MOVIES_001 @smoke @positive
    Scenario: CT-WEB-MOVIES-001 - Visualizar filmes cadastrados
        Given que o usuário está autenticado no sistema
        When o usuário acessa a página de filmes
        Then o usuário deve visualizar a listagem de filmes cadastrados

    @CT_WEB_MOVIES_002 @positive
    Scenario: CT-WEB-MOVIES-002 - Cadastrar um novo filme
        Given que o usuário está autenticado no sistema
        When o usuário acessa a página de filmes
        And clica no botão "Novo filme"
        And informa os dados válidos do filme
        And confirma o cadastro do filme
        Then o usuário deve visualizar o novo filme na listagem

    @CT_WEB_MOVIES_003 @positive
    Scenario: CT-WEB-MOVIES-003 - Editar o título de Interestelar e verificar a persistência
        Given que o usuário está autenticado no sistema
        And o usuário acessa a página de filmes
        And o filme "Interestelar" está cadastrado no catálogo
        When clica em "Editar" no filme "Interestelar"
        And altera o título para "Interestelar - Edição Especial"
        And clica no botão "Salvar filme"
        And recarrega a página de filmes
        Then deve visualizar o filme com o título exato "Interestelar - Edição Especial"

    @CT_WEB_MOVIES_004 @positive
    Scenario: CT-WEB-MOVIES-004 - Excluir um filme cadastrado
        Given que o usuário está autenticado no sistema
        And o usuário acessa a página de filmes
        And um filme foi cadastrado para exclusão
        When o usuário solicita a exclusão desse filme
        And confirma a exclusão
        Then o filme excluído não deve aparecer na listagem


    @CT_WEB_MOVIES_005 @negative
    Scenario: CT-WEB-MOVIES-005 - Impedir o cadastro de filme com título de um caractere
        Given que o usuário está autenticado no sistema
        And o usuário acessa a página de filmes
        When clica no botão "+ Novo filme"
        And informa os dados válidos do filme cadastrado
        And altera o título para "I"
        And clica no botão "Salvar filme"
        Then deve visualizar "Informe pelo menos 2 caracteres." no campo "Título"


    @CT_WEB_MOVIES_006 @positive
    Scenario: CT-WEB-MOVIES-006 - Buscar filme pelo título
        Given que o usuário está autenticado no sistema
        And o usuário acessa a página de filmes
        And o filme "Forrest Gump" está cadastrado no catálogo
        When o usuário busca pelo título "Forrest Gump"
        Then deve visualizar somente o filme "Forrest Gump" na listagem

    @CT_WEB_MOVIES_007 @positive
    Scenario: CT-WEB-MOVIES-007 - Filtrar filmes por gênero
        Given que o usuário está autenticado no sistema
        And o usuário acessa a página de filmes
        When o usuário filtra os filmes pelo gênero "Drama"
        Then deve visualizar apenas filmes do gênero "Drama" na listagem
