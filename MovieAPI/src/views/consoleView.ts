import { Filme } from "../models/Filme";
import { Serie } from "../models/Serie";

export function exibirFilmes(filmes: Filme[]): void {
  filmes
    .filter(f => f.vote_average >= 7.5) 
    .forEach(filme => {
      console.log(`🎬 ${filme.title} (${filme.release_date}) - Nota: ${filme.vote_average}`);
    });
}

export function exibirSeries(series: Serie[]): void {
  series.forEach(serie => {
    console.log(`📺 ${serie.name} (${serie.first_air_date}) - Nota: ${serie.vote_average}`);
  });
}

export function exibirDetalhesFilme(filme: Filme): void {
  console.log("\n===== Detalhes do Filme =====");
  console.log(`🎬 ${filme.title}`);
  console.log(`📅 Lançamento: ${filme.release_date}`);
  console.log(`⭐ Nota: ${filme.vote_average}`);
  console.log(`📝 Sinopse: ${filme.overview}`);
}
