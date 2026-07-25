export const errorResponse = (res, message = 'Something went wrong', status = 500) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

export const badRequestResponse = (res, message = 'Bad request') => {
  return errorResponse(res, message, 400);
};

export const notFoundResponse = (res, message = 'Resource not found') => {
  return errorResponse(res, message, 404);
};

export const unauthorizedResponse = (res, message = 'Unauthorized') => {
  return errorResponse(res, message, 401);
};

export const serverErrorResponse = (res, message = 'Server error') => {
  return errorResponse(res, message, 500);
};
