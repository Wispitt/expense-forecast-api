"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const auth_1 = require("firebase-admin/auth");
const authMiddleware = async (request, reply) => {
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return reply.status(401).send({ error: 'Authorization token not provided' });
    }
    ;
    const token = authHeader.replace('Bearer ', '');
    try {
        const decodedToken = await (0, auth_1.getAuth)().verifyIdToken(token);
        request.userId = decodedToken.uid;
    }
    catch (err) {
        request.log.error(`Error verifying the token, ${err}`);
        reply.status(401).send({ error: 'Invalid or expired token' });
    }
};
exports.authMiddleware = authMiddleware;
