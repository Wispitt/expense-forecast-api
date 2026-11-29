"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const category_controller_1 = require("../controller/category.controller");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const categoryRoutes = async (fastify) => {
    fastify.addHook('preHandler', auth_middlewares_1.authMiddleware);
    fastify.get("/", category_controller_1.getCategories);
};
exports.default = categoryRoutes;
