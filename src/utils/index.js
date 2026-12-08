function validarData(data) {
    if (typeof data !== "string" || !/^\d{2}\/\d{2}\/\d{4}$/.test(data)) {
        return false;
    }

    const [dia, mes, ano] = data.split("/").map(Number);
    const anoBissexto = ano % 4 === 0 && (ano % 100 !== 0 || ano % 400 === 0);
    const diasPorMes = [31, anoBissexto ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    return mes >= 1 && mes <= 12 && dia >= 1 && dia <= diasPorMes[mes - 1];
}

function dataAnteriorAoDiaAtual(data) {
    const [dia, mes, ano] = data.split("/").map(Number);
    const hoje = new Date();
    const dataReserva = ano * 10000 + mes * 100 + dia;
    const dataHoje = hoje.getFullYear() * 10000 + (hoje.getMonth() + 1) * 100 + hoje.getDate();

    return dataReserva < dataHoje;
}

module.exports = {
    validarData,
    dataAnteriorAoDiaAtual
}