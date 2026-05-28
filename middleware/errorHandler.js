module.exports = function errorHandler(err, req, res, next) {
  // eslint-disable-line no-unused-vars
  const status = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  // Log full error for server logs
  // eslint-disable-next-line no-console
  console.error(err);

  res.status(status).json({
    message,
    ...(process.env.NODE_ENV !== 'production' ? { error: err } : {}),
  });
};

