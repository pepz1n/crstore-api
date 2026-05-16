import jwt from "jsonwebtoken";

export default async (req, res, next) =>{
  try {
    const authorization = req.headers.authorization
    const token = authorization.split(' ')[1] || null

    let decodedToken;
    try {
      // 🛡️ Sentinel: Security fix - Use jwt.verify to validate token signature, not just decode
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      return res.status(200).send({
        type: 'error',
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
    // 🛡️ Sentinel: Do not leak error.message to the client
    return res.status(200).send({
      type: 'error',
      message: 'Ops! ocorreu um erro'
    })
  }
}