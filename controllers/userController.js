// controllers/userController.js
//how to login and register 
const userModel = require('../models/userModel');

// POST /api/users/register
async function register(req, res, next) {  // Register a new user
  try {
    const { username, password, role } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'username and password are required' });
    }

    if (role && !['customer', 'admin'].includes(role)) {  // Validate role if provided
      return res.status(400).json({ error: 'role must be "customer" or "admin"' });
    }
 // Check if the username already exists
    const existingUser = await userModel.getUserByUsername(username);
    if (existingUser) {
      return res.status(409).json({ error: 'Username already exists' });
    }
// Create the new user
    const newUser = await userModel.createUser({ username, password, role });

    // Never return the password in the response.
    const { password: _pw, ...safeUser } = newUser;

    return res.status(201).json({ message: 'User registered successfully', user: safeUser });
  } catch (err) {
    next(err);
  }
}

// POST /api/users/login
async function login(req, res, next) { 
  try {   // Handle user login
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'username and password are required' });
    }

    const user = await userModel.getUserByUsername(username);

    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const { password: _pw, ...safeUser } = user;

    return res.status(200).json({
      message: 'Login successful',
      user: safeUser,
      note: 'Send this user id in the "x-user-id" header for subsequent authenticated requests.'
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
