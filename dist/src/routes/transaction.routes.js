"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const zod_to_json_schema_1 = require("zod-to-json-schema");
const createTransaction_controller_1 = require("../controller/transactions/createTransaction.controller");
const deleteTransaction_controller_1 = require("../controller/transactions/deleteTransaction.controller");
const getTransaction_controller_1 = require("../controller/transactions/getTransaction.controller");
const getTransactionsSummary_controller_1 = require("../controller/transactions/getTransactionsSummary.controller");
const transaction_schema_1 = require("../schemas/transaction.schema");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const getHistoricalTransactions_controller_1 = require("../controller/transactions/getHistoricalTransactions.controller");
const transactionsRoutes = async (fastify) => {
    fastify.addHook('preHandler', auth_middlewares_1.authMiddleware);
    fastify.route({
        method: "POST",
        url: "/",
        schema: {
            body: (0, zod_to_json_schema_1.zodToJsonSchema)(transaction_schema_1.createTransactionSchema),
        },
        handler: createTransaction_controller_1.createTransactions,
    });
    fastify.route({
        method: "GET",
        url: "/",
        schema: {
            querystring: (0, zod_to_json_schema_1.zodToJsonSchema)(transaction_schema_1.getTransactionSchema),
        },
        handler: getTransaction_controller_1.getTransaction,
    });
    fastify.route({
        method: "GET",
        url: "/summary",
        schema: {
            querystring: (0, zod_to_json_schema_1.zodToJsonSchema)(transaction_schema_1.getTransactionSummarySchema),
        },
        handler: getTransactionsSummary_controller_1.getTransactionsSummary,
    });
    fastify.route({
        method: "GET",
        url: "/historical",
        schema: {
            querystring: (0, zod_to_json_schema_1.zodToJsonSchema)(transaction_schema_1.getTransactionHistoricalSchema),
        },
        handler: getHistoricalTransactions_controller_1.getTransactionsHistorical,
    });
    fastify.route({
        method: "DELETE",
        url: "/:id",
        schema: {
            params: (0, zod_to_json_schema_1.zodToJsonSchema)(transaction_schema_1.deleteTransactionSchema),
        },
        handler: deleteTransaction_controller_1.deleteTransaction,
    });
};
exports.default = transactionsRoutes;
