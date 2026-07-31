// models/userModel.js
// Data-access layer for users.json

const { readJSON, writeJSON } = require('./fileHelper');

const FILE_NAME = 'users.json';

async function getAllUsers() {   // get user
  return readJSON(FILE_NAME);
}

async function getUserById(id) {    //search user by ID
  const users = await getAllUsers();
  return users.find((u) => u.id === Number(id));
}

async function getUserByUsername(username) {  //search user by username
  const users = await getAllUsers();
  return users.find((u) => u.username === username);
}

async function createUser(user) {        //create user
  const users = await getAllUsers();

  const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;

  const newUser = {      //save user
    id: newId,
    username: user.username,
    password: user.password,
    role: user.role || 'customer'
  };

  users.push(newUser);
  await writeJSON(FILE_NAME, users);
  return newUser;
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByUsername,
  createUser
};
