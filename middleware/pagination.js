module.exports = function pagination(req, res, next) {
  // Defaults
  let page = Number.parseInt(req.query.page ?? '1', 10);
  let limit = Number.parseInt(req.query.limit ?? '10', 10);

  if (Number.isNaN(page) || page < 1) page = 1;
  if (Number.isNaN(limit) || limit < 1) limit = 10;
  if (limit > 50) limit = 50; // cap

  const offset = (page - 1) * limit;
  req.pagination = { page, limit, offset };
  next();
};

