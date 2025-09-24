import { Filme } from "./Filme";
import { Serie } from "./Serie";

export interface RespostaBuscaFilmes {
  results: Filme[];
}

export interface RespostaBuscaSeriesTV {
  results: Serie[];
}
