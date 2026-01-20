// Variável para armazenar o nome do herói
let nickname = "Jomkwan";

// Função que recebe vitórias e derrotas
function calcularRank(vitorias, derrotas) {

  // Operador para cálculo do saldo
  let saldoVitorias = vitorias - derrotas;

  let nivel = " ouro ";

  // Estrutura de decisão
  if (saldoVitorias < 10) {
    nivel = "Ferro";
  } else if (saldoVitorias <= 20) {
    nivel = "Bronze";
  } else if (saldoVitorias <= 50) {
    nivel = "Prata";
  } else if (saldoVitorias <= 80) {
    nivel = "Ouro";
  } else if (saldoVitorias <= 90) {
    nivel = "Diamante";
  } else if (saldoVitorias <= 100) {
    nivel = "Lendário";
  } else {
    nivel = "Imortal";
  }

  return `O herói ${nickname} tem de saldo ${saldoVitorias} está no nível de ${nivel}`;
}

// Laço de repetição 
for (let i = 1; i <= 1; i++) {
  let resultado = calcularRank(80, 15);
  console.log(resultado);
}
