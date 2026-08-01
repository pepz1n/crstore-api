import jwt from "jsonwebtoken";

export default async (req, res, next) =>{
  try {
    const authorization = req.headers.authorization
    const token = authorization.split(' ')[1] || null
    let decodedToken;
    try {
      // 🛡️ Sentinel: Use jwt.verify instead of jwt.decode to securely validate the cryptographic signature.
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      return res.status(200).send({
        type: 'error',
        message: 'Ops! ocorreu um erro',
        data: 'Invalid token'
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
    // 🛡️ Sentinel: Fail securely and do not leak specific error details
    return res.status(200).send({
      type: 'error',
      message: 'Ops! ocorreu um erro',
      data: 'An error occurred'
    })
  }
}