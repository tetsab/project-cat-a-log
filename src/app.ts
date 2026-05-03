import express, { json } from 'express';
import router from './routes';
import cors from 'cors';

function createApp() {
    const app = express();
    app.use(json());

    app.use('/api', router);

    const corsOpt = {
        origin: '*',
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    }
    app.use(cors(corsOpt));
    return app;
}
export default createApp;
