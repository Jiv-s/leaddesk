import jwt from 'jsonwebtoken';
import config from '../common/config.js';
import { unauthorizedResponse, serverErrorResponse } from '../common/apiErrors.js';

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return unauthorizedResponse(res, 'Authorization token is required');
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    return next();
  } catch (error) {
    return unauthorizedResponse(res, 'Invalid or expired token');
  }
};
