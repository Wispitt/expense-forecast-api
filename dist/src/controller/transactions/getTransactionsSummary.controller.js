"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransactionsSummary = void 0;
const dayjs_1 = __importDefault(require("dayjs"));
const utc_1 = __importDefault(require("dayjs/plugin/utc"));
const enums_1 = require("../../../generated/prisma/enums");
const prisma_1 = __importDefault(require("../../config/prisma"));
dayjs_1.default.extend(utc_1.default);
const getTransactionsSummary = async (request, reply) => {
    const userId = request.userId;
    if (!userId) {
        return reply.status(401).send({ error: "Error authorizing the user" });
    }
    const { month, year } = request.query;
    if (!month || !year) {
        return reply.status(400).send({ error: "Month and Year is mandatory" });
    }
    const startDate = dayjs_1.default.utc(`${year}-${month}-01`).startOf("month").toDate();
    const endDate = dayjs_1.default.utc(startDate).endOf("month").toDate();
    try {
        const transactions = await prisma_1.default.transaction.findMany({
            where: {
                userId,
                date: {
                    gte: startDate,
                    lte: endDate,
                },
            },
            include: {
                category: true,
            },
        });
        let totalExpenses = 0;
        let totalIncomes = 0;
        const groupedExpenses = new Map();
        for (const transaction of transactions) {
            if (transaction.type === enums_1.TransactionType.expense) {
                totalExpenses += transaction.amount;
                const existing = groupedExpenses.get(transaction.categoryId) ?? {
                    categoryId: transaction.categoryId,
                    categoryName: transaction.category.name,
                    categoryColor: transaction.category.color,
                    amount: 0,
                    porcentage: 0,
                };
                existing.amount += transaction.amount;
                groupedExpenses.set(transaction.categoryId, existing);
            }
            else {
                totalIncomes += transaction.amount;
            }
        }
        const summary = {
            totalExpenses,
            totalIncomes,
            balance: Number((totalIncomes - totalExpenses).toFixed(2)),
            expensesByCategory: Array.from(groupedExpenses.values())
                .map((entry) => ({
                ...entry,
                porcentage: Number.parseFloat(((entry.amount / totalExpenses) * 100).toFixed(2)),
            }))
                .sort((a, b) => b.amount - a.amount),
        };
        reply.send(summary);
    }
    catch {
        request.log.error("Error collecting transactions");
        reply.status(500).send({ error: "Error to of server" });
    }
};
exports.getTransactionsSummary = getTransactionsSummary;
