import express, { NextFunction } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';
import passport from 'passport';

import baseRouter from './routes/baseRouter';

import { ConfigFileHelper } from './config';
import { DatabaseHelper } from './models/DatabaseHelper';

const configFileHelper = ConfigFileHelper.getInstance();
configFileHelper.loadConfigFile();
export const databaseHelper = new DatabaseHelper();

const PORT = Number(process.env.PORT) || configFileHelper.getConfigValue().serverPort;

const app = express();
app.disable('x-powered-by');
app.use(cors());
app.use(helmet());
app.use(bodyParser.json({ limit: '100mb' }));
app.use(bodyParser.urlencoded({ limit: '100mb', extended: true }));
app.use(passport.initialize());

app.use('/', baseRouter);

app.use((req, res) => {
    res.status(404).send({ Version: 'API running in version 1.0.0' });
});

const server = app.listen(PORT, async () => {
    console.log(`Server listening in PORT: "${PORT}"`);

    try {
        await databaseHelper.initDatabase();
    } catch (e) {
        console.error('[index][DatabaseHelper] Error al inicializar:', e);
    }
});

server.on('error', (err) => {
    console.error('[server][error]', err);
});


