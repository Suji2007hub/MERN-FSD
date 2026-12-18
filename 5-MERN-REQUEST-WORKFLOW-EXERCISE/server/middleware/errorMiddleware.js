module.exports = (err, req, res, next) => {
  if (err.name === 'ValidationError') return res.status(400).json({success:false,message:'Validation failed',errors:Object.values(err.errors).map(e=>e.message)});
  if (err.code === 11000) return res.status(409).json({success:false,message:'Email already exists'});
  console.error(err);
  res.status(500).json({success:false,message:'Internal server error'});
};
