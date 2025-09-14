import express from 'express';
import http from 'http';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import authRouter from './routes/auth';
import projectRouter from './routes/projects';
import taskRouter from './routes/tasks';
import {Server as SocketIOServer} from 'socket.io';

const prisma = new PrismaClient();
const app = express();
app.use(cors({origin :'http://localhost:5173', credentials:true}));
app.use(express.json());

app.use('/api/auth',authRouter(prisma));
app.use('/api/projects',projectRouter(prisma));
app.use('/api/tasks',taskRouter(prisma));

const server = http.createServer(app);
const io = new SocketIOServer(server, {
    cors: {
        origin: "http://localhost:3000" }});

app.set('io', io);//make io available in routes

io.on('connection', (socket) => {
    console.log('socket connected', socket.id);
});

server.listen(4000, () => {
    console.log('Server is running on port 4000');
});