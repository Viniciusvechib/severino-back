const jsonwebtoken = require("jsonwebtoken");

function rotaProtegida(req,res,next){
    let auth = req.headers.authorization;
    if(auth){
        let token = auth.split(" ")[1];
        jsonwebtoken.verify(token, process.env.SEGREDO, (error) => {
            if(error){
                res.status(401).json({
                    type: "warning",
                    description: "Token inválido"        
                })
            }
            next();
        })
    }else{
        res.status(401).json({
            type: "warning",
            description: "Token é necessário"
        })
    }
}

function acessoAdmin(req, res, next) {
    let usuario_id = req.query.usuario_id;
    let nivel_id = req.query.nivel_id;
    if (usuario_id) {
        next()
    } else {
        if (nivel_id == 1) {
            next();
        } else {
            res.status(401).json({
                tipo: "warning",
                mensagem: "Não autorizado"
            })
        }
    }
}

module.exports = {
    acessoAdmin,
    rotaProtegida
}