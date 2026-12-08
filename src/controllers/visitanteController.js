const { PRISMA } = require("../services");

async function buscar(req, res) {
    try {
        const linhas = await PRISMA.visitantes.findMany({
            orderBy: {
                id: "asc"
            },
            include:{
                usuario: true
            }
        })
        res.json(linhas);

    } catch (error) {
        res.json({
            type: "error",
            description: error.message
        })
    }
}

async function criar(req, res) {
    try {
        const dados = req.body;
        if (req.file) {
            dados.foto = req.file.filename;
        }

        const linha = await PRISMA.visitantes.create({
            data: dados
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
        const dados = req.body;
        if (req.file) {
            dados.foto = req.file.filename;
        }

        const linha = await PRISMA.visitantes.update({
            data: dados,
            where: {
                id: Number(req.params.id)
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
        const linha = await PRISMA.visitantes.delete({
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