const sensores = require("./sensores");
const analisarSensores = require("./monitor");
const buscarDadosNoBanco = require("./banco");

// Sistema rodando em paralelo (Event Loop)
setInterval(() => {
  console.log("[SISTEMA]: Recebendo dados dos sensores...");
}, 300);

async function iniciarMonitoramento() {
  try {
    analisarSensores(sensores, async (resultado) => {
      const { sensoresComErro, mediaTemperatura } = resultado;

      console.log(`\nSensores com erro: ${sensoresComErro.length}`);
      console.log(`Média de temperatura: ${mediaTemperatura.toFixed(2)}°C`);

      const respostaBanco = await buscarDadosNoBanco();
      console.log(`Banco: ${respostaBanco}`);
    });
  } catch (erro) {
    console.error("Erro crítico no sistema:", erro);
  }
}

iniciarMonitoramento();
