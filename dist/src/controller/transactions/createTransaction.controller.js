"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTransactions = void 0;
const prisma_1 = __importDefault(require("../../config/prisma"));
const transaction_schema_1 = require("../../schemas/transaction.schema");
const createTransactions = async (request, reply) => {
    const userId = request.userId;
    if (!userId) {
        return reply.status(401).send({ error: "Error authorizing the user" });
    }
    const result = transaction_schema_1.createTransactionSchema.safeParse(request.body);
    if (!result.success) {
        const messageError = result.error.message || "The validation is invalid";
        return reply.status(400).send({ error: messageError });
    }
    const transaction = result.data;
    try {
        const category = await prisma_1.default.category.findFirst({
            where: {
                id: transaction.categoryId,
                type: transaction.type,
            },
        });
        if (!category) {
            return reply.status(400).send({ error: "This category is invalid" });
        }
        const parseDate = new Date(transaction.date);
        const newTransaction = await prisma_1.default.transaction.create({
            data: {
                description: transaction.description,
                amount: transaction.amount,
                type: transaction.type,
                date: parseDate,
                userId,
                category: {
                    connect: {
                        id: category.id,
                    },
                },
            },
            include: {
                category: true,
            },
        });
        reply.status(201).send(newTransaction);
    }
    catch (err) {
        request.log.error(`Error creating the transaction: ${err}`);
        reply.status(500).send({ error: "Internal system error" });
    }
};
exports.createTransactions = createTransactions;
