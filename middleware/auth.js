// middleware/auth.js
//
// This is an educational, simplified authentication mechanism (no external
// session/JWT libraries are used, per the assignment's "no external libraries"
// constraint). The login endpoint returns the user's id and role; the client
// is expected to send that id back on subsequent requests via the
// "x-user-id" header so protected routes can identify who is calling them.

const userModel = require('../models/userModel');

/**
 * Attaches req.currentUser if a valid x-user-id header is provided.
 * Does NOT block the request if the header is missing (used for optional identification).
 */
async function identifyUser(req, res, next) {   //Authentification
  try {
    const userId = req.header('x-user-id');  // Get the user ID from the request header
    if (userId) {
      const user = await userModel.getUserById(userId);  // Get the user from the database using the provided ID
      if (user) { 
        req.currentUser = user;
      }
    }
    next();
  } catch (err) {
    next(err);
  }
}

/**
 * Blocks the request unless req.currentUser exists and has role === 'admin'.
 * Must be used after identifyUser.
 */
function requireAdmin(req, res, next) {    // Check if the current user is an admin 
  if (!req.currentUser) {
    return res.status(401).json({
      error: 'Unauthorized: missing or invalid x-user-id header'
    });
  }

  if (req.currentUser.role !== 'admin') {
    return res.status(403).json({
      error: 'Forbidden: admin role required'
    });
  }

  next();
}

module.exports = { identifyUser, requireAdmin };