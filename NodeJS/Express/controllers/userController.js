import userService from "../services/userService.js";

export const getAllUsers = (req, res) => {
  const users = userService.getAllUsers();
  res.json(users);
};

export const getUserById = (req, res) => {
  const id = Number(req.params.id);
  const user = userService.getUserById(id);
  user ? res.json(user) : res.status(404).json({ error: "User not found" });
};

export const createUser = (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Missing name" });

  const newUser = userService.createUser(name);
  res.status(201).json(newUser);
};

export const updateUser = (req, res) => {
  const id = Number(req.params.id);
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Missing name" });

  const updatedUser = userService.updateUser(id, name);
  updatedUser
    ? res.json(updatedUser)
    : res.status(404).json({ error: "User not found" });
};

export const deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const deletedUser = userService.deleteUser(id);
  deletedUser
    ? res.json(deletedUser)
    : res.status(404).json({ error: "User not found" });
};
