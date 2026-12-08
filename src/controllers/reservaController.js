const { PRISMA } = require("../services");
const { validarData, dataAnteriorAoDiaAtual } = require("../utils");

function converterHorarioParaMinutos(horario) {
    if (typeof horario !== "string" || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(horario)) {
        return null;
    }

    const [horas, minutos] = horario.split(":").map(Number);
    return horas * 60 + minutos;
}

function normalizarDadosReserva(dados) {
    return {
        data: dados.data,
        horario_inicial: dados.horario_inicial,
        horario_final: dados.horario_final,
        espaco_id: Number(dados.espaco_id),
        usuario_id: Number(dados.usuario_id)
    };
}


async function buscar(req, res) {
    try {
        let usuario_id = req.query.id;
        let query = {
            orderBy: {
                id: "asc"
            },
            include: {
                espaco: {
                    include:{
                        condominio: true
                    }
                }
            }
        }

        if(usuario_id){
            query.where = {
                usuario_id: Number(usuario_id)
            }
        }
        const linhas = await PRISMA.reservas.findMany(query)
        res.json(linhas);

    } catch (error) {
        res.status(500).json({
            type: "error",
            description: error.message
        })
    }
}

async function criar(req, res) {
    try {

        if (!validarData(req.body.data)) {
            res.json({
                type: "warning",
                description: "Data inválida, formato correto DD/MM/AAAA"
            })
            return;
        }

        if (dataAnteriorAoDiaAtual(req.body.data)) {
            return res.json({
                type: "warning",
                description: "Não é permitido reservar em uma data anterior ao dia atual"
            })
        }

        const horarioInicial = converterHorarioParaMinutos(req.body.horario_inicial);
        const horarioFinal = converterHorarioParaMinutos(req.body.horario_final);

        if (horarioInicial === null || horarioFinal === null || horarioInicial >= horarioFinal) {
            return res.json({
                type: "warning",
                description: "Horário inválido"
            })
        }

        const reservasNoMesmoLocalEData = await PRISMA.reservas.findMany({
            where: {
                data: req.body.data,
                espaco_id: Number(req.body.espaco_id)
            },
            select: {
                horario_inicial: true,
                horario_final: true
            }
        })

        const existeConflito = reservasNoMesmoLocalEData.some((reserva) => {
            const reservaInicial = converterHorarioParaMinutos(reserva.horario_inicial);
            const reservaFinal = converterHorarioParaMinutos(reserva.horario_final);

            return reservaInicial !== null &&
                reservaFinal !== null &&
                horarioInicial < reservaFinal &&
                horarioFinal > reservaInicial;
        })

        if (existeConflito) {
            return res.json({
                type: "warning",
                description: "Já existe uma reserva para esse local nesse horário"
            })
        }

        const linha = await PRISMA.reservas.create({
            data: req.body
        })

        if (linha) {
            return res.json({
                type: "success",
                description: "Registro criado com sucesso"
            })
        }

        res.json({
            type: "warning",
            description: "Ocorreu um problema"
        })
    } catch (error) {
        res.json({
            type: "error",
            description: error.message
        })
    }
}

async function editar(req, res) {
    try {
        if (!validarData(req.body.data)) {
            return res.json({
                type: "warning",
                description: "Data inválida, formato correto DD/MM/AAAA"
            })
        }

        if (dataAnteriorAoDiaAtual(req.body.data)) {
            return res.json({
                type: "warning",
                description: "Não é permitido reservar em uma data anterior ao dia atual"
            })
        }

        const horarioInicial = converterHorarioParaMinutos(req.body.horario_inicial);
        const horarioFinal = converterHorarioParaMinutos(req.body.horario_final);

        if (horarioInicial === null || horarioFinal === null || horarioInicial >= horarioFinal) {
            return res.json({
                type: "warning",
                description: "Horário inválido"
            })
        }

        const reservaId = Number(req.params.id);
        const reservasNoMesmoLocalEData = await PRISMA.reservas.findMany({
            where: {
                data: req.body.data,
                espaco_id: Number(req.body.espaco_id),
                id: {
                    not: reservaId
                }
            },
            select: {
                horario_inicial: true,
                horario_final: true
            }
        })

        const existeConflito = reservasNoMesmoLocalEData.some((reserva) => {
            const reservaInicial = converterHorarioParaMinutos(reserva.horario_inicial);
            const reservaFinal = converterHorarioParaMinutos(reserva.horario_final);

            return reservaInicial !== null &&
                reservaFinal !== null &&
                horarioInicial < reservaFinal &&
                horarioFinal > reservaInicial;
        })

        if (existeConflito) {
            return res.json({
                type: "warning",
                description: "Já existe uma reserva para esse local nesse horário"
            })
        }

        const linha = await PRISMA.reservas.update({
            data: normalizarDadosReserva(req.body),
            where: {
                id: reservaId
            }
        })

        if (linha) {
            return res.json({
                type: "success",
                description: "Registro atualizado com sucesso"
            })
        }

        res.json({
            type: "warning",
            description: "Ocorreu um problema"
        })
    } catch (error) {
        res.json({
            type: "error",
            description: error.message
        })
    }
}

async function deletar(req, res) {
    try {
        const linha = await PRISMA.reservas.delete({
            where: {
                id: Number(req.params.id)
            }
        })
        res.json({
            type: "success",
            description: "Registro deletado com sucesso"
        })
    } catch (error) {
        res.json({
            type: "error",
            description: error.message
        })
    }
}

module.exports = {
    buscar,
    criar,
    editar,
    deletar
}