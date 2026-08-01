// src/server.ts
import app from './app';
import { config } from './config/env';

const startServer = () => {
    app.listen(config.port, () => {
        console.log(`Server is running on port ${config.port} in a production-ready structure.`);
    });
};

startServer();