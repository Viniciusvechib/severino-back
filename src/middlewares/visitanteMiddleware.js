function validarDados(req, res, next){
    const { cpf, nome, tipo, usuario_id } = req.body;
    if(!nome){
        return res.json({
            type: "warning",
            description: "Campo nome ausente"
        })
    }
    if(!tipo){
        return res.json({
            type: "warning",
            description: "Campo tipo ausente"
        })
    }
    if(!usuario_id){
        return res.json({
            type: "warning",
            description: "Campo usuario_id ausente"
        })
    }

    req.body = {
        cpf,
        tipo,
        nome,
        usuario_id: Number(usuario_id)
    }

    next();
}

module.exports = {
    validarDados
}