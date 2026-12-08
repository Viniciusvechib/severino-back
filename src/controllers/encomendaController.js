const { PRISMA } = require("../services");

async function buscar(req, res) {
    try {
        let usuario_id = req.query.id;
        
        let query = {
            orderBy: {
                id: "asc"
            },
            include: {
                pertence: true,
                recebidoPor: true
            }
        }
        if(usuario_id){
            query.where = {
                usuario_id: Number(usuario_id)
            }
        }

        const linhas = await PRISMA.encomendas.findMany(query);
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
        const linha = await PRISMA.encomendas.create({
            data: req.body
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
        const linha = await PRISMA.encomendas.update({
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
        const linha = await PRISMA.encomendas.delete({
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