function buscarDadosNoBanco() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const sucesso = true;

      if (sucesso) {
        resolve("Dados salvos com sucesso");
      } else {
        reject("Falha ao acessar o banco");
      }
    }, 2000);
  });
}

module.exports = buscarDadosNoBanco;
