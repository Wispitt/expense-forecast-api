"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransactionsHistorical = void 0;
const dayjs_1 = __importDefault(require("dayjs"));
const prisma_1 = __importDefault(require("../../config/prisma"));
require("dayjs/locale/pt-br");
const utc_1 = __importDefault(require("dayjs/plugin/utc"));
dayjs_1.default.extend(utc_1.default);
dayjs_1.default.locale('pt-br');
const getTransactionsHistorical = async (request, reply) => {
    const userId = request.userId;
    if (!userId) {
        return reply.status(401).send({ error: "Error authorizing the user" });
    }
    ;
    const { month, year, months = 6 } = request.query;
    const baseDate = new Date(year, month - 1, 1);
    const startDate = dayjs_1.default.utc(baseDate).subtract(months - 1, 'month').startOf('month').toDate();
    const endSate = dayjs_1.default.utc(baseDate).endOf('month').toDate();
    try {
        const transactions = await prisma_1.default.transaction.findMany({
            where: {
                userId,
                date: {
                    gte: startDate,
                    lte: endSate,
                },
            }, select: {
                amount: true,
                type: true,
                date: true,
            },
        });
        const monthlyData = Array.from({ length: months }, (_, i) => {
            const date = dayjs_1.default.utc(baseDate).subtract(months - 1 - i, 'month');
            return {
                name: date.format('MMM/YYYY'),
                income: 0,
                expenses: 0,
            };
        });
        transactions.forEach(transaction => {
            const monthKey = dayjs_1.default.utc(transaction.date).format('MMM/YYYY');
            const monthData = monthlyData.find(m => m.name === monthKey);
            if (monthData) {
                if (transaction.type === 'income') {
                    monthData.income += transaction.amount;
                }
                else {
                    monthData.expenses += transaction.amount;
                }
                ;
            }
            ;
        });
        reply.send({ history: monthlyData });
    }
    catch (err) {
        reply.status(500).send(`Internal server error, ${err}`);
    }
    ;
};
exports.getTransactionsHistorical = getTransactionsHistorical;
