import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/web.fixture';
import { createValidMovieData } from '../data/factories/movies.factory';

const { Given, When, Then } = createBdd(test);

When('o usuário acessa a página de filmes', async ({ moviesPage }) => {
  await moviesPage.acessarPaginaFilmes();
});

Then('o usuário deve visualizar a listagem de filmes cadastrados', async ({ moviesPage }) => {
  await moviesPage.validarPrimeiroFilmeVisivel();
});

When('clica no botão "Novo filme"', async ({ moviesPage }) => {
  await moviesPage.clicarVerFilme();
});

When('informa os dados válidos do filme', async ({ moviesPage, contextoFilmes }) => {
  const filme = createValidMovieData();

  contextoFilmes.filme = filme;

  await moviesPage.preencherDadosDoFilme(filme);
});

When('confirma o cadastro do filme', async ({ moviesPage }) => {
  await moviesPage.salvarFilme();
});

Then('o usuário deve visualizar o novo filme na listagem', async ({ moviesPage, contextoFilmes }) => {
  const filme = contextoFilmes.filme;

  if (!filme) {
    throw new Error('Os dados do filme não foram preparados.');
  }

  await moviesPage.validarFilmeCadastrado(filme.title);
});

Given('o filme {string} está cadastrado no catálogo', async ({ moviesPage }, titulo: string) => {
  await moviesPage.validarTituloFilme(titulo);
});

When('clica em "Editar" no filme {string}', async ({ moviesPage }, titulo: string) => {
  await moviesPage.clicarEditarFilme(titulo);
});

When('altera o título para {string}', async ({ moviesPage }, titulo: string) => {
  await moviesPage.editarTitulo(titulo);
});

When('clica no botão "Salvar filme"', async ({ moviesPage }) => {
  await moviesPage.salvarFilme();
});

When('recarrega a página de filmes', async ({ moviesPage }) => {
  await moviesPage.recarregarCatalogo();
});

Then('deve visualizar o filme com o título exato {string}', async ({ moviesPage }, titulo: string) => {
  await moviesPage.validarTituloFilme(titulo);
});

Given('um filme foi cadastrado para exclusão', async ({ moviesPage, contextoFilmes }) => {
  const filme = createValidMovieData();
  contextoFilmes.filme = filme;
  await moviesPage.clicarVerFilme();
  await moviesPage.preencherDadosDoFilme(filme);
  await moviesPage.salvarFilme();
  await moviesPage.validarTituloFilme(filme.title);
});

When('o usuário solicita a exclusão desse filme', async ({ moviesPage, contextoFilmes }) => {
  if (!contextoFilmes.filme) throw new Error('Filme para exclusão não preparado.');
  await moviesPage.clicarExcluir(contextoFilmes.filme.title);
});

When('confirma a exclusão', async ({ moviesPage }) => {
  await moviesPage.confirmarExclusao();
});

Then('o filme excluído não deve aparecer na listagem', async ({ moviesPage, contextoFilmes }) => {
  if (!contextoFilmes.filme) throw new Error('Filme para exclusão não preparado.');
  await moviesPage.validarFilmeExcluido(contextoFilmes.filme.title);
});

When('clica no botão "+ Novo filme"', async ({ moviesPage }) => {
  await moviesPage.adicionarNovoFilme();
});

When('informa os dados válidos do filme cadastrado', async ({ moviesPage, contextoFilmes }) => {
  const filme = createValidMovieData();

  contextoFilmes.filme = filme;

  await moviesPage.informaDados(filme);
});

Then('deve visualizar {string} no campo "Título"', async ({ moviesPage }, mensagem: string) => {
  await moviesPage.validarErroTitulo(mensagem);
});

When('o usuário busca pelo título {string}', async ({ moviesPage }, titulo: string) => {
  await moviesPage.buscarFilme(titulo);
});

Then('deve visualizar somente o filme {string} na listagem', async ({ moviesPage }, titulo: string) => {
  await moviesPage.validarCadastroFilmeBusca(titulo);
});

When('o usuário filtra os filmes pelo gênero {string}', async ({ moviesPage }, genero: string) => {
  await moviesPage.filtrarFilmesPorGenero(genero);
});

Then('deve visualizar apenas filmes do gênero {string} na listagem', async ({ moviesPage }, genero: string) => {
  await moviesPage.validarFilmesPorGenero(genero);
});
