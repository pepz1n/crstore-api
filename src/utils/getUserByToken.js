import User from "../models/UserModel";
import jwt  from "jsonwebtoken";


const getUserByToken = async (authorization) => {
  try {
    if (!authorization) {
      return null;
    }
  
    const token = authorization.split(' ')[1] || null;
    let decodedToken;

    // Security Fix: Always use jwt.verify to validate the token signature instead of jwt.decode,
    // which allows bypass. We catch specific JWT errors to maintain the same user experience.
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      return null;
    }
  
    let user = await User.findOne({
      where: {
        id: decodedToken.userId
      }
    })
  
    if (!user) {
      return null;
    }
  
    return user;
  } catch (error) {
    return null
  }
}

export default {
  getUserByToken
}