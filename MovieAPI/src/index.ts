import readline from "readline";
import { procurarFilmes, procurarSeries, mostrarDetalhesFilme } from "./controllers/tmdbController";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Digite um termo de busca (filme ou série): ", async (termo) => {
  console.log("\n🔎 Buscando filmes...");
  await procurarFilmes(termo);

  console.log("\n🔎 Buscando séries...");
  await procurarSeries(termo);

  rl.question("\nDigite o ID de um filme para ver detalhes (ou Enter para sair): ", async (id) => {
    if (id) {
      await mostrarDetalhesFilme(Number(id));
    }
    rl.close();
  });
});
