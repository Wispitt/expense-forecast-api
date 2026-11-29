"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTransactionSchema = exports.getTransactionHistoricalSchema = exports.getTransactionSummarySchema = exports.getTransactionSchema = exports.createTransactionSchema = void 0;
const mongodb_1 = require("mongodb");
const zod_1 = require("zod");
const enums_1 = require("../../generated/prisma/enums");
const isValidObjecy = (id) => mongodb_1.ObjectId.isValid(id);
exports.createTransactionSchema = zod_1.z.object({
    description: zod_1.z.string().min(1, "Description is mandatory"),
    amount: zod_1.z.number().positive("The value must be positive"),
    date: zod_1.z.coerce.date({
        message: "Date ivalid",
    }),
    categoryId: zod_1.z.string().refine(isValidObjecy, {
        message: "Category ivalid",
    }),
    type: zod_1.z.enum([enums_1.TransactionType.expense, enums_1.TransactionType.income], {
        message: "Type ivalid",
    }),
});
exports.getTransactionSchema = zod_1.z.object({
    month: zod_1.z.string().optional(),
    year: zod_1.z.string().optional(),
    type: zod_1.z
        .enum([enums_1.TransactionType.expense, enums_1.TransactionType.income], {
        message: "Type ivalid",
    })
        .optional(),
    categoryId: zod_1.z
        .string()
        .refine(isValidObjecy, {
        message: "Category ivalid",
    })
        .optional(),
});
exports.getTransactionSummarySchema = zod_1.z.object({
    month: zod_1.z.string({ message: "The month is mandatory" }),
    year: zod_1.z.string({ message: "The year is mandatory" }),
});
exports.getTransactionHistoricalSchema = zod_1.z.object({
    month: zod_1.z.coerce.number().min(1).max(12),
    year: zod_1.z.coerce.number().min(2000).max(2100),
    months: zod_1.z.coerce.number().min(1).max(12).optional(),
});
exports.deleteTransactionSchema = zod_1.z.object({
    id: zod_1.z.string().refine(isValidObjecy, {
        message: "Id invalid",
    }),
});
