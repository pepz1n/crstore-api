import User from "../models/UserModel";
import jwt  from "jsonwebtoken";


const getUserByToken = async (authorization) => {
  try {
    if (!authorization) {
      return null;
    }
  
    const token = authorization.split(' ')[1] || null;

    // Security: Replaced jwt.decode with jwt.verify to cryptographically validate token signature and prevent forged tokens
    let decodedToken;
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (error) {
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