let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

const getAllUsers = () => {
  return users;
};

const getUserById = (id) => {
  return users.find((u) => u.id === id);
};

const createUser = (name) => {
  const newUser = { id: Date.now(), name };
  users.push(newUser);
  return newUser;
};

const updateUser = (id, name) => {
  const user = getUserById(id);
  if (user) {
    user.name = name;
    return user;
  }
  return null;
};

const deleteUser = (id) => {
  const idx = users.findIndex((u) => u.id === id);
  if (idx !== -1) {
    const deleted = users.splice(idx, 1)[0];
    return deleted;
  }
  return null;
};

export default {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};