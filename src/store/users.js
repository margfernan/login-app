const users = [];

function findByUsername(username) {
  return users.find(u => u.username === username);
}

function addUser(user) {
  users.push(user);
}

module.exports = { findByUsername, addUser };
