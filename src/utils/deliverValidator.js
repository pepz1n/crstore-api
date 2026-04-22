import jwt from "jsonwebtoken";

export default async (req, res, next) =>{
  try {
    const authorization = req.headers.authorization
    const token = authorization.split(' ')[1] || null

    // SECURITY: Replaced jwt.decode with jwt.verify to ensure cryptographic signature validation
    const decodedToken = jwt.verify(token, process.env.TOKEN_KEY);

    if(decodedToken.role != "admin" && decodedToken.role != "deliver"){
      return res.status(200).send({
        type: 'warning',
        message: 'Você não tem permissão para acessar essa página!'
      })
    }
    
    next()
  } catch (error) {
    // SECURITY: Stop leaking detailed error messages to the client response
    return res.status(200).send({
      type: 'error',
      message: 'Ops! ocorreu um erro',
      data: 'Erro de autenticação'
    })
  }
}