function calcularMedia() {
    const temperaturas = [28, 31, 25, 33, 30, 27, 36];
    let mediadaSemana = 0;
    let soma = 0;
    let quantidadedeDias = 0;
    let maiorTemperatura = 0;

    for (let i = 0; i < temperaturas.length; i++) {
        soma = soma + temperaturas[i];
        if (temperaturas[i] > 30) {
            quantidadedeDias = quantidadedeDias + 1;
            if (temperaturas[i] > maiorTemperatura) {
                maiorTemperatura = temperaturas[i];
            }
        }
    }

    mediadaSemana = soma / temperaturas.length;

alert(
    `Relatorio da semana

    Média da semana: ${mediadaSemana.toFixed(0)}
    Quantidade de dias acima de 30°C: ${quantidadedeDias}
    Maior temperatura: ${maiorTemperatura}`);
}
