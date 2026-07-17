import os
import re

files_to_update = {
    "src/utils/Authenticate.js": {
        "search": """    const token = authorization.split(' ')[1] || null;
    const decodedToken = jwt.decode(token);

    if (!decodedToken) {
      return res.status(200).send({
        type: 'error',
        message: 'Você não tem permissão para acessar esse recurso!'
      })
    }

    if (decodedToken.exp < (Date.now() / 1000)) {
      return res.status(200).send({
        type: 'error',
        message: 'Sua sessão expirou! Faça login novamente'
      })
    }""",
        "replace": """    const token = authorization.split(' ')[1] || null;

    let decodedToken;
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(200).send({
          type: 'error',
          message: 'Sua sessão expirou! Faça login novamente'
        });
      }
      return res.status(200).send({
        type: 'error',
        message: 'Você não tem permissão para acessar esse recurso!'
      });
    }"""
    },
    "src/utils/adminValidator.js": {
        "search": """    const token = authorization.split(' ')[1] || null
    const decodedToken = jwt.decode(token);

    if(decodedToken.role != "admin"){
      return res.status(200).send({
        type: 'warning',
        message: 'Você não tem permissão para acessar essa página!'
      })
    }

    next()
  } catch (error) {
    return res.status(200).send({
      type: 'error',
      message: 'Ops! ocorreu um erro',
      data: error.message
    })
  }""",
        "replace": """    const token = authorization.split(' ')[1] || null;
    let decodedToken;
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      return res.status(200).send({
        type: 'error',
        message: 'Você não tem permissão para acessar esse recurso!'
      });
    }

    if(decodedToken.role != "admin"){
      return res.status(200).send({
        type: 'warning',
        message: 'Você não tem permissão para acessar essa página!'
      })
    }

    next()
  } catch (error) {
    return res.status(200).send({
      type: 'error',
      message: 'Ops! ocorreu um erro'
    })
  }"""
    },
    "src/utils/deliverValidator.js": {
        "search": """    const token = authorization.split(' ')[1] || null
    const decodedToken = jwt.decode(token);

    if(decodedToken.role != "admin" && decodedToken.role != "deliver"){
      return res.status(200).send({
        type: 'warning',
        message: 'Você não tem permissão para acessar essa página!'
      })
    }

    next()
  } catch (error) {
    return res.status(200).send({
      type: 'error',
      message: 'Ops! ocorreu um erro',
      data: error.message
    })
  }""",
        "replace": """    const token = authorization.split(' ')[1] || null;
    let decodedToken;
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      return res.status(200).send({
        type: 'error',
        message: 'Você não tem permissão para acessar esse recurso!'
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
    return res.status(200).send({
      type: 'error',
      message: 'Ops! ocorreu um erro'
    })
  }"""
    },
    "src/utils/getUserByToken.js": {
        "search": """    const token = authorization.split(' ')[1] || null;
    const decodedToken = jwt.decode(token);

    if (!decodedToken) {
      return null;
    }""",
        "replace": """    const token = authorization.split(' ')[1] || null;
    let decodedToken;
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      return null;
    }

    if (!decodedToken) {
      return null;
    }"""
    },
    "src/utils/verifytoken.js": {
        "search": """    const token = authorization.split(' ')[1] || null;
    const decodedToken = jwt.decode(token);

    if (!decodedToken) {
      return res.status(200).send({
        type: 'unauthorized',
        message: 'Você não tem permissão para acessar esse recurso!'
      })
    }

    if (decodedToken.exp < (Date.now() / 1000)) {
      return res.status(200).send({
        type: 'expired',
        message: 'Sua sessão expirou! Faça login novamente'
      })
    }""",
        "replace": """    const token = authorization.split(' ')[1] || null;
    let decodedToken;
    try {
      decodedToken = jwt.verify(token, process.env.TOKEN_KEY);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(200).send({
          type: 'expired',
          message: 'Sua sessão expirou! Faça login novamente'
        });
      }
      return res.status(200).send({
        type: 'unauthorized',
        message: 'Você não tem permissão para acessar esse recurso!'
      });
    }"""
    }
}

for filepath, changes in files_to_update.items():
    with open(filepath, 'r') as f:
        content = f.read()

    new_content = content.replace(changes["search"], changes["replace"])

    with open(filepath, 'w') as f:
        f.write(new_content)
    print(f"Updated {filepath}")
