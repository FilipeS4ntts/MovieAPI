import fetch from "node-fetch";
import { RespostaBuscaFilmes, RespostaBuscaSeriesTV } from "../models/Respostas";
import { Filme } from "../models/Filme";

const API_KEY = "cf689186fdc414806196175541f0b578"; 
const BASE_URL = "https://api.themoviedb.org/3";

export async function buscarFilmes(query: string): Promise<RespostaBuscaFilmes> {
  try {
    const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}`;
    const resposta = await fetch(url);
    if (!resposta.ok) throw new Error("Erro ao buscar filmes");
    return (await resposta.json()) as RespostaBuscaFilmes;
  } catch (error) {
    throw new Error("Não foi possível buscar os filmes.");
  }
}

export async function buscarSeriesTV(query: string): Promise<RespostaBuscaSeriesTV> {
  try {
    const url = `${BASE_URL}/search/tv?api_key=${API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}`;
    const resposta = await fetch(url);
    if (!resposta.ok) throw new Error("Erro ao buscar séries");
    return (await resposta.json()) as RespostaBuscaSeriesTV;
  } catch (error) {
    throw new Error("Não foi possível buscar as séries.");
  }
}

export async function buscarDetalhesFilme(id: number): Promise<Filme> {
  try {
    const url = `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=pt-BR`;
    const resposta = await fetch(url);
    if (!resposta.ok) throw new Error("Erro ao buscar detalhes do filme");
    return (await resposta.json()) as Filme;
  } catch (error) {
    throw new Error("Não foi possível buscar os detalhes do filme.");
  }
}
