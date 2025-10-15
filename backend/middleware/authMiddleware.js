import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const isAdmin=(req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
    } else {
    res.status(403).json({ message: 'Access denied. Admins only.' });
    }   
}
export const isManager=(req, res, next) => {
    if (req.user && (req.user.role === 'manager' || req.user.role === 'admin')) {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Managers only.' });
    }
}
export const isEmployee=(req, res, next) => {
    if (req.user && (req.user.role === 'employee' || req.user.role === 'manager' || req.user.role === 'admin')) {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Employees only.' });
    }
}
export const isCustomer=(req, res, next) => {
    if (req.user && req.user.role === 'customer') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Customers only.' });
    }
}
export const checkToken=(req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) { //token === undefined
        return res.status(401).json({ message: 'No token provided.' });
    }

    if(token.split(' ')[0] !== 'Bearer'){
        return res.status(401).json({ message: 'Invalid token format.' });
    }
    const actualToken = token.split(' ')[1];
    const payload = verifyToken(actualToken);
    if (!payload) { // payload === null
        return res.status(401).json({ message: 'Invalid token.' });
    }

    next();

    // Verify the token (implementation depends on your authentication method)
    // jwt.verify(actualToken, process.env.JWT_SECRET, (err, decoded) => {
    //     if (err) {
    //         return res.status(401).json({ message: 'Invalid token.' });
    //     }
    //     req.user = decoded;
    //     next();
    // });
}

export const verifyToken = (token) => {
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        return decoded;
    } catch (error) {
        return null;
    }
}   

export const tokenGenerate = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
}

export const decodeToken = (token) => {
    return jwt.decode(token);
}