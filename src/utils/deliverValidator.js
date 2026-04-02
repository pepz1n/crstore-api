import jwt from "jsonwebtoken";

export default async (req, res, next) =>{
  try {
    const authorization = req.headers.authorization
    const token = authorization.split(' ')[1] || null

    let decodedToken;
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(200).send({
          type: 'warning',
          message: 'Sua sessão expirou! Faça login novamente'
        })
      }
      return res.status(200).send({
        type: 'error',
        message: 'Você não tem permissão para acessar esse recurso!'
      })
    }

    if(decodedToken.role != "admin" && decodedToken.role != "deliver"){
      return res.status(200).send({
        type: 'warning',
        message: 'Você não tem permissão para acessar essa página!'
      })
    }
    
    next()
  } catch (error) {
    return res.status(200).send({
      type: 'error',
      message: 'Ops! ocorreu um erro',
      data: error.message
    })
  }
}