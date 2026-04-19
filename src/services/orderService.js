const { Order, User } = require("../../models");

const createOrder = async (orderData) => {
  const user = await User.findByPk(orderData.userId);

  if (!user) {
    const error = new Error("User not found. Cannot create order.");
    error.status = 404;
    throw error;
  }

  return await Order.create(orderData);
};

const getAllOrders = async () => {
  return await Order.findAll({
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "email"],
      },
    ],
    order: [["id", "ASC"]],
  });
};

const getOrderById = async (id) => {
  return await Order.findByPk(id, {
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "email"],
      },
    ],
  });
};

const updateOrder = async (id, orderData) => {
  const order = await Order.findByPk(id);

  if (!order) {
    const error = new Error("Order not found");
    error.status = 404;
    throw error;
  }

  if (orderData.userId !== undefined) {
    const user = await User.findByPk(orderData.userId);

    if (!user) {
      const error = new Error("User not found. Cannot update order.");
      error.status = 404;
      throw error;
    }
  }

  await order.update(orderData);
  return order;
};

const deleteOrder = async (id) => {
  const order = await Order.findByPk(id);

  if (!order) {
    const error = new Error("Order not found");
    error.status = 404;
    throw error;
  }

  await order.destroy();
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};