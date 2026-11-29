"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTransaction = void 0;
const prisma_1 = __importDefault(require("../../config/prisma"));
const deleteTransaction = async (request, reply) => {
    const userId = request.userId;
    const { id } = request.params;
    if (!userId) {
        return reply.status(401).send({ error: "Error authorizing the user" });
    }
    try {
        const transaction = await prisma_1.default.transaction.findFirst({
            where: {
                id,
                userId,
            },
        });
        if (!transaction) {
            reply.status(400).send({ error: "Invalid transaction ID" });
            return;
        }
        await prisma_1.default.transaction.delete({ where: { id } });
        reply.status(200).send({ message: "Transaction successfully deleted" });
    }
    catch {
        request.log.error({ message: "Error deleting the transaction" });
        reply.status(500).send({ error: "Internal server error, transaction deletion failed" });
    }
};
exports.deleteTransaction = deleteTransaction;
