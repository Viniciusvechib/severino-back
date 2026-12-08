const { PRISMA } = require("../services");

async function buscar(req, res) {
    try {
        const linhas = await PRISMA.condominios.findMany();
        res.json(linhas);
    } catch (error) {
        res.json({
            tipo: "error",
            mensagem: error.message
        })
    }
}

async function criar(req, res) {
    try {
        const registro = await PRISMA.condominios.create({
            data: req.body
        });

        if(registro){
            res.json({
                tipo: "success",
                mensagem: "Registro criado com sucesso"
            })
        }
        res.json({
            tipo: "warning",
            mensagem: "Falha ao criar registro"
        })
    } catch (error) {
        res.json({
            tipo: "error",
            mensagem: error.message
        })
    }
}

async function editar(req, res) {
    try {
        const linha = await PRISMA.condominios.update({
            data: req.body,
            where: {
                id: Number(req.params.id)
            }
        })

        if (linha) {
            res.json({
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
        const linha = await PRISMA.condominios.delete({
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