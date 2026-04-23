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
      // Security Fix: Use jwt.verify to cryptographically check token signature instead of insecure jwt.decode
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(200).send({
          type: 'error', // Reverted to the original format: Authenticate previously used 'error' for expiration
          message: 'Sua sessão expirou! Faça login novamente'
        });
      }
      return res.status(200).send({
        type: 'error',
        message: 'Você não tem permissão para acessar esse recurso!'
      });
    }

    if (!decodedToken) {
      return res.status(200).send({
        type: 'error',
        message: 'Você não tem permissão para acessar esse recurso!'
      })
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