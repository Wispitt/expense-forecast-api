"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prismaConnect = void 0;
const client_1 = require("../../generated/prisma/client");
const prisma = new client_1.PrismaClient();
const prismaConnect = async () => {
    try {
        await prisma.$connect();
        console.log("The db is connected");
    }
    catch (err) {
        console.error(`Failed to connect to the database: ${err}`);
        process.exit(1);
    }
};
exports.prismaConnect = prismaConnect;
exports.default = prisma;
