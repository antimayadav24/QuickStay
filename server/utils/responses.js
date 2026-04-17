export const successResponse = (res, data = {}, message = "OK", statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    ...data,
  });
};

export const errorResponse = (res, message = "Something went wrong", statusCode = 500, data = {}) => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...data,
  });
};

