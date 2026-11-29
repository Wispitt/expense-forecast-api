"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCategories = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const getCategories = async (request, reply) => {
    try {
        const category = await prisma_1.default.category.findMany({
            orderBy: { name: "asc" },
        });
        reply.send(category);
    }
    catch (err) {
        request.log.error(`Error locating the category: ${err}`);
        reply.status(500).send({ error: "Error locating the category" });
    }
};
exports.getCategories = getCategories;
