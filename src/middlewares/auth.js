const cookiesService = require("../utils/cookiesService");
const jwtService = require("../utils/jwtService");

const auth = (req, res, next) => {
  try {
    const token = cookiesService.getData(req, "accessToken");
    
    if (!token) 
      return res.status(401).json({message: "Not Authoraized please login again"});
    
    const decoded = jwtService.verify(token);

    req._user = { ...decoded };

    next();
  } 
  catch (error) {
    return res.status(401).json({
      message: "Not Authoraized please login again auth.js error",
      error: error.message,
    });
    
  }
};

module.exports = auth;
