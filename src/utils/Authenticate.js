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
    // Sentinel: Fix authentication bypass by verifying the token signature
    const decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    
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
    if (error.name === 'TokenExpiredError') {
      return res.status(200).send({
        type: 'error',
        message: 'Sua sessão expirou! Faça login novamente'
      });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(200).send({
        type: 'error',
        message: 'Você não tem permissão para acessar esse recurso!'
      });
    }
    return res.status(200).send({
      type: 'error',
      message: 'Ocorreu um problema!'
    })
  }
};