"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_js_1 = __importDefault(require("./app.js"));
const env_js_1 = require("./config/env.js");
const firebase_js_1 = __importDefault(require("./config/firebase.js"));
const prisma_js_1 = require("./config/prisma.js");
const globalCategories_services_js_1 = require("./services/globalCategories.services.js");
(0, firebase_js_1.default)();
const startServer = async () => {
    try {
        await (0, prisma_js_1.prismaConnect)();
        await (0, globalCategories_services_js_1.initializeGlobalCategories)();
        await app_js_1.default.listen({ port: env_js_1.env.PORT, host: '0.0.0.0' });
        console.log(`Server listening at ${env_js_1.env.PORT}`);
    }
    catch (err) {
        console.error("Failed to start server:", err);
        process.exit(1);
    }
};
startServer();
