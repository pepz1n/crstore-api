import User from "../models/UserModel";
import jwt  from "jsonwebtoken";


const getUserByToken = async (authorization) => {
  try {
    if (!authorization) {
      return null;
    }
  
    const token = authorization.split(' ')[1] || null;
    // Security Fix: Use jwt.verify to cryptographically validate the token instead of just decoding it.
    // This prevents forged tokens.
    let decodedToken;
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      return null;
    }
    
    if (!decodedToken) {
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