const { PRISMA } = require("../services");

async function buscar(req, res) {
    try {
        const condominio_id = req.query.condominio_id;
        if (condominio_id) {
            const linhas = await PRISMA.avisos.findMany({
                where: {
                    condominio_id: Number(condominio_id)
                },
                orderBy: {
                    id: "asc"
                },
                include: {
                    condominio: true
                }
            })
            res.json(linhas);
        } else {
            const linhas = await PRISMA.avisos.findMany({
                orderBy: {
                    id: "asc"
                },
                include: {
                    condominio: true
                }
            })
            res.json(linhas);
        }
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
            dados.anexo = req.file.filename;
        }

        const linha = await PRISMA.avisos.create({
            data: dados
        })

        if (linha) {
            res.json({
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
            dados.anexo = req.file.filename;
        }

        const linha = await PRISMA.avisos.update({
            data: dados,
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
        const linha = await PRISMA.avisos.delete({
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