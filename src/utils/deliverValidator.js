import jwt from "jsonwebtoken";

export default async (req, res, next) =>{
  try {
    const authorization = req.headers.authorization
    const token = authorization.split(' ')[1] || null
    // Security Fix: Use jwt.verify instead of jwt.decode to validate signature
    let decodedToken;
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (e) {
      return res.status(200).send({
        type: 'warning',
        message: 'Você não tem permissão para acessar essa página!'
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