import jwt from "jsonwebtoken";

export default async (req, res, next) =>{
  try {
    const authorization = req.headers.authorization
    const token = authorization.split(' ')[1] || null

    // Sentinel: Replaced jwt.decode with jwt.verify for cryptographic validation
    const decodedToken = jwt.verify(token, process.env.TOKEN_KEY);

    if(decodedToken.role != "admin" && decodedToken.role != "deliver"){
      return res.status(200).send({
        type: 'warning',
        message: 'Você não tem permissão para acessar essa página!'
      })
    }
    
    next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(200).send({
        type: 'expired',
        message: 'Sua sessão expirou! Faça login novamente'
      })
    }
    return res.status(200).send({
      type: 'error',
      message: 'Ops! ocorreu um erro'
      // Sentinel: Removed error.message to prevent leaking sensitive details
    })
  }
}