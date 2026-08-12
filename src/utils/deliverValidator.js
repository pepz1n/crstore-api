import jwt from "jsonwebtoken";

export default async (req, res, next) =>{
  try {
    const authorization = req.headers.authorization
    const token = authorization.split(' ')[1] || null
    let decodedToken;

    try {
      // 🛡️ Sentinel: Verify JWT signature to prevent token forgery
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (e) {
      return res.status(200).send({
        type: 'error',
        message: 'Você não tem permissão para acessar essa página!'
      });
    }

    if(decodedToken.role != "admin" && decodedToken.role != "deliver"){
      return res.status(200).send({
        type: 'warning',
        message: 'Você não tem permissão para acessar essa página!'
      })
    }
    
    next()
  } catch (error) {
    // 🛡️ Sentinel: Fail securely without leaking error details
    return res.status(200).send({
      type: 'error',
      message: 'Ops! ocorreu um erro'
    })
  }
}