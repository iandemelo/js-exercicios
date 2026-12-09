
    const temperaturas = [28, 31, 25, 33, 30, 27, 10, 15];

    let limite = 10;
    let media = calcularMedia(temperaturas);
    let quantidadedeDias = contardiasAcimade(temperaturas, limite);
    let maior = maiorTemperatura(temperaturas);

    alert(
        `Relatorio da semana
        Média da semana: ${media.toFixed(0)}
        Quantidade de dias acima de ${limite}°C: ${quantidadedeDias}
        Maior temperatura: ${maior}`
    );
