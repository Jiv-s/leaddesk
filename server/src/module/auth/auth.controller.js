import jwt from 'jsonwebtoken';
import Admin from './admin.model.js';
import { badRequestResponse, unauthorizedResponse, serverErrorResponse } from '../../common/apiErrors.js';
import { successResponse } from '../../common/apiResponces.js';
import config from '../../common/config.js';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return badRequestResponse(res, 'Email and password are required');
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return unauthorizedResponse(res, 'Invalid credentials');
    }

    const passwordMatches = await admin.comparePassword(password);
    if (!passwordMatches) {
      return unauthorizedResponse(res, 'Invalid credentials');
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      config.jwtSecret,
      { expiresIn: '1d' }
    );

    return successResponse(res, { token }, 'Login successful');
  } catch (error) {
    return serverErrorResponse(res, 'Server error during authentication');
  }
};
