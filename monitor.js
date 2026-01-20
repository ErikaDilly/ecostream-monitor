function analisarSensores(sensores, callback) {
  // filter
  const sensoresComErro = sensores.filter(s => s.status === "ERRO");

  // map
  const nomesAreas = sensores.map(s => s.area);

  // reduce
  const mediaTemperatura = sensores.reduce(
    (total, s) => total + s.temperatura,
    0
  ) / sensores.length;

  const resultado = {
    sensoresComErro,
    nomesAreas,
    mediaTemperatura
  };

  callback(resultado);
}

module.exports = analisarSensores;
