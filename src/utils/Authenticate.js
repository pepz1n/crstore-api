import jwt from "jsonwebtoken";
import User from "../models/UserModel";

export default async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(200).send({
        type: 'error',
        message: 'Token não informado'
      })
    }

    const token = authorization.split(' ')[1] || null;
    
    let decodedToken;
    try {
      // 🛡️ Sentinel: Always use jwt.verify to validate token signature, not just decode.
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      // Handles both invalid signature and expired tokens
      return res.status(200).send({
        type: 'error',
        message: err.name === 'TokenExpiredError'
          ? 'Sua sessão expirou! Faça login novamente'
          : 'Você não tem permissão para acessar esse recurso!'
      });
    }

    

    const user = await User.findOne({
      where: {
        id: decodedToken.userId
      }
    })

    if (!user) {
      return res.status(200).send({
        type: 'error',
        message: 'Usuário não encontrado'
      })
    }


    return next();
  } catch (error) {
    return res.status(200).send({
      type: 'error',
      message: 'Ocorreu um problema!'
    })
  }
};