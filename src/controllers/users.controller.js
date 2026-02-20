let users = []; // In-memory storage
let nextId = 1; // Simple ID generator

// GET /users
const getAllUsers = (req, res) => {
  res.json(users);
};

// GET /users/:id
const getUserById = (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
};

// POST /users
const createUser = (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ message: "Name required" });
  }
  const newUser = {
    id: nextId++,
    name: req.body.name,
    email: req.body.email || "", // Optional field
  };
  users.push(newUser);
  res.status(201).json(newUser);
};

// PUT /users/:id
const updateUser = (req, res) => {
  const userIndex = users.findIndex((u) => u.id === parseInt(req.params.id));
  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }
  if (!req.body.name) {
    return res.status(400).json({ message: "Name required" });
  }
  users[userIndex] = {
    ...users[userIndex],
    name: req.body.name,
    email: req.body.email || users[userIndex].email,
  };
  res.json(users[userIndex]);
};

// DELETE /users/:id
const deleteUser = (req, res) => {
  const userIndex = users.findIndex((u) => u.id === parseInt(req.params.id));
  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }
  users.splice(userIndex, 1);
  res.status(204).send(); // No content
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
