const { PRISMA } = require("../services");
const bcrypt = require('bcrypt');
const jsonwebtoken = require('jsonwebtoken');

async function buscar(req, res) {
    try {
        const linhas = await PRISMA.usuarios.findMany({
            orderBy: {
                id: "asc"
            },
            include: {
                nivel: true,
                condominio: true
            },
            omit:{
                senha: true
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
        dados.senha = await bcrypt.hash(dados.senha, 10);


        const linha = await PRISMA.usuarios.create({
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
        if (dados.senha) {
            dados.senha = await bcrypt.hash(dados.senha, 10);
        }
        const linha = await PRISMA.usuarios.update({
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
        const linha = await PRISMA.usuarios.delete({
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

async function login(req, res) {
    try {
        const usuario = await PRISMA.usuarios.findFirst({
            where: {
                email: req.body.email
            },
            include: {
                condominio: true,
                nivel: true
            }
        })
        if (!usuario) {
            res.json({
                type: "warning",
                description: ("Email ou senha incorretos")
            })
            return
        }

        const senhaCorreta = await bcrypt.compare(req.body.senha, usuario.senha)
        if (!senhaCorreta) {
            res.json({
                type: "warning",
                description: ("Email ou senha incorretos")
            })
            return
        }

        const token = await jsonwebtoken.sign({ id: usuario.id }, process.env.SEGREDO, { expiresIn: "1h" })
        delete usuario.senha;
        res.json({
            type: "success",
            description: "Login com sucesso",
            usuario,
            token
        })
    } catch (error) {
        res.json({
            type: "error",
            description: error.message
        })
    }
}

async function dashboard(req, res) {
    try {
        const usuarios = await PRISMA.usuarios.count()
        const condominios = await PRISMA.condominios.count()
        const condominiosComEspacos = await PRISMA.condominios.findMany({
            select: {
                id: true,
                nome: true,
                espacos: {
                    select: {
                        reservas: true
                    }
                },
                usuarios: {
                    select: {
                        _count: {
                            select: {
                                pertence: true
                            }
                        }
                    }
                }
            }
        })
        const reservasPorCondominio = condominiosComEspacos.map((condominio) => ({
            id: condominio.id,
            nome: condominio.nome,
            reservas: condominio.espacos.length
        }))
        const encomendasPorCondominios = condominiosComEspacos.map((condominio) => ({
            id: condominio.id,
            nome: condominio.nome,
            encomendas: condominio.usuarios.reduce((total, usuario) => total + usuario._count.pertence, 0)
        }))

        res.json({
            usuarios,
            condominios,
            reservasPorCondominio,
            encomendasPorCondominios
        });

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
    deletar,
    login,
    dashboard
}