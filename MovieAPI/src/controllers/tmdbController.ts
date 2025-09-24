import { buscarFilmes, buscarSeriesTV, buscarDetalhesFilme } from "../services/tmdbService";
import { exibirFilmes, exibirSeries, exibirDetalhesFilme } from "../views/consoleView";

export async function procurarFilmes(termo: string) {
  const resposta = await buscarFilmes(termo);
  exibirFilmes(resposta.results);
}

export async function procurarSeries(termo: string) {
  const resposta = await buscarSeriesTV(termo);
  exibirSeries(resposta.results);
}

export async function mostrarDetalhesFilme(id: number) {
  const filme = await buscarDetalhesFilme(id);
  exibirDetalhesFilme(filme);
}
