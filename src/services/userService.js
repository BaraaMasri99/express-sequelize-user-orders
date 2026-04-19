const { User, Order } = require("../../models");

const createUser = async (userData) => {
  return await User.create(userData);
};

const getAllUsers = async () => {
  return await User.findAll({
    order: [["id", "ASC"]],
  });
};

const getUserById = async (id) => {
  return await User.findByPk(id, {
    include: [
      {
        model: Order,
        as: "orders",
        attributes: ["id", "productName", "quantity", "price", "userId", "createdAt", "updatedAt"],
      },
    ],
  });
};

const updateUser = async (id, userData) => {
  const user = await User.findByPk(id);

  if (!user) {
    const error = new Error("User not found");
    error.status = 404;
    throw error;
  }

  await user.update(userData);
  return user;
};

const deleteUser = async (id) => {
  const user = await User.findByPk(id);

  if (!user) {
    const error = new Error("User not found");
    error.status = 404;
    throw error;
  }

  await user.destroy();
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};