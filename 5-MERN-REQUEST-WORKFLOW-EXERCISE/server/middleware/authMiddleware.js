const jwt = require('jsonwebtoken');
const User = require('../model/userSchema');
exports.protect = async (req,res,next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({success:false,message:'Not authorized, please login'});
    let decoded; try { decoded = jwt.verify(token, process.env.JWT_SECRET); } catch(e) { return res.status(401).json({success:false,message:e.name==='TokenExpiredError'?'Token expired, please login again':'Invalid token'}); }
    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.status(401).json({success:false,message:'User no longer exists'});
    req.user=user; next();
  } catch(e) { next(e); }
};
exports.allow = (...roles) => (req,res,next) => roles.includes(req.user.role) ? next() : res.status(403).json({success:false,message:`Access denied: ${roles[0]} role required`});
