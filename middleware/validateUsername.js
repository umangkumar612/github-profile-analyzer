function isValidGitHubUsername(username) {
  // GitHub usernames: 1-39 chars, may contain hyphens, cannot start/end with hyphen
  // and only allow alphanumeric or single hyphen separated segments.
  return /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(username);
}

module.exports = function validateUsername(req, res, next) {
  const { username } = req.params;

  if (!username || typeof username !== 'string') {
    return res.status(400).json({ message: 'Username is required' });
  }

  if (!isValidGitHubUsername(username)) {
    return res.status(400).json({
      message: 'Invalid GitHub username format',
    });
  }

  req.username = username;
  return next();
};

