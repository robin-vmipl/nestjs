const ApiResponse = require("../utils/ApiResponse");
const userService = require("../services/user.service");

const createUser = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const user = await userService.createUser(name, email);
    return ApiResponse.created(res, "User created successfully", user);
  } catch (err) {
    next(err);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    let { page, limit, search, sortBy, order } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;
    search = search || "";
    sortBy = sortBy || "id";
    order = order || "DESC";

    const result = await userService.getAllUsers(
      page,
      limit,
      search,
      sortBy,
      order,
    );

    const totalPages = Math.ceil(result.total / limit);

    return ApiResponse.success(res, "Users fetched successfully", {
      users: result.users,
      pagination: {
        totalRecords: result.total,
        totalPages,
        currentPage: page,
        limit,
      },
    });
  } catch (err) {
    next(err);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) {
      return ApiResponse.error(res, "User not found", 404);
    }
    return ApiResponse.success(res, "User retrieved successfully", user);
  } catch (err) {
    next(err);
  }
};

const updateUser = async (req, res, next) => {
  try {
    // console.log("HEADERS:", req.headers["content-type"]);
    // console.log("BODY:", req.body);

    const { name, email } = req.body;
    const id = req.params.id;

    const updated = await userService.updateUser(id, name, email);

    if (!updated) {
      return ApiResponse.error(res, "User not found", 404);
    }

    return ApiResponse.success(res, "User updated successfully", updated);
  } catch (err) {
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const deleted = await userService.deleteUser(req.params.id);

    if (!deleted) {
      return ApiResponse.error(res, "User not found", 404);
    }

    return ApiResponse.success(res, "User deleted successfully");
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
