"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransaction = void 0;
const dayjs_1 = __importDefault(require("dayjs"));
const utc_1 = __importDefault(require("dayjs/plugin/utc"));
const prisma_1 = __importDefault(require("../../config/prisma"));
dayjs_1.default.extend(utc_1.default);
const getTransaction = async (request, reply) => {
    const userId = request.userId;
    if (!userId) {
        return reply.status(401).send({ error: "Error authorizing the user" });
    }
    const { month, categoryId, type, year } = request.query;
    const filters = { userId };
    if (month && year) {
        const startDate = dayjs_1.default.utc(`${year}-${month}-01`).startOf("month").toDate();
        const endDate = dayjs_1.default.utc(startDate).endOf("month").toDate();
        filters.date = { gte: startDate, lte: endDate };
    }
    if (type) {
        filters.type = type;
    }
    if (categoryId) {
        filters.categoryId = categoryId;
    }
    try {
        const transaction = await prisma_1.default.transaction.findMany({
            where: filters,
            orderBy: { date: "desc" },
            include: {
                category: {
                    select: {
                        color: true,
                        name: true,
                        type: true,
                    },
                },
            },
        });
        reply.send(transaction);
    }
    catch {
        request.log.error("Error collecting transactions");
        reply.status(500).send({ error: "Error to of server" });
    }
};
exports.getTransaction = getTransaction;
