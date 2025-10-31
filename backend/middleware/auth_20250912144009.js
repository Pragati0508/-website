// backend/middleware/auth.js
const jwt = require('jsonwebtoken');


module.exports = function (req, res, next) {
try {
const token = req.cookies?.token || (
req.headers.authorization && req.headers.authorization.startsWith('Bearer ')
? req.headers.authorization.split(' ')[1]
: null
);


if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });


const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = { id: decoded.id };
next();
} catch (err) {
console.error(err);
return res.status(401).json({ msg: 'Token is not valid' });
}
};