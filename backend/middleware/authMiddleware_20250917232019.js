const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"]; // format: "Bearer token"
  if (!authHeader) return res.status(401).json({ msg: "No token provided" });

  const token = authHeader.split(" ")[1]; // get only the token
  if (!token) return res.status(401).json({ msg: "Invalid token format" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach user info (id) to request
    next();
  } catch (err) {
    return res.status(403).json({ msg: "Token invalid or expired" });
  }
}

module.exports = authMiddleware;
