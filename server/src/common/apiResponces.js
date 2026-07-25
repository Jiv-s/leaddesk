export const successResponse = (res, data, message = 'Success', status = 200) => {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
};

export const createdResponse = (res, data, message = 'Created') => {
  return successResponse(res, data, message, 201);
};

export const listResponse = (res, data, count, message = 'Success') => {
  return res.status(200).json({
    success: true,
    message,
    count,
    data,
  });
};
