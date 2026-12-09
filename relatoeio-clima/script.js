function calcularMedia() {
    const temperaturas = [28, 31, 25, 33, 30, 27, 10, 15];
    let mediadaSemana = calcularMedia(temperaturas);
    let quantidadedeDias = contardiasAcimade(temperaturas, limite);
    let maior = maiorTemperatura(temperaturas);

    alert(
        `Relatorio da semana
        Média da semana: ${mediadaSemana.toFixed(0)}
        Quantidade de dias acima de 30°C: ${quantidadedeDias}
        Maior temperatura: ${maior}`);
    }