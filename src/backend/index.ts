// import type { ICurrentAuthorEditorState, IMessageData } from "../types";
import type { IMessageData } from "../types";
import { SessionHandler, SessionStore } from "./sessionStore.ts";
import { createServer } from "http";
import { WsMessageEnum } from "../enums/index.ts";
import WebSocket, { WebSocketServer } from 'ws';
import express from 'express';

const app = express();
const httpServer = createServer(app);
const wss = new WebSocketServer({ port: 443 });
const sessionStore = new SessionStore();
const sessionHandler = new SessionHandler( sessionStore );

app.get('/', (_req, res) => {
    res.send('Server is running!');
});

// type TempCurrentAuthorEditorStore = Omit<ICurrentAuthorEditorState, 'edits'>;

// interface IExtendCurrentAuthorEditorStore extends TempCurrentAuthorEditorStore {
//     edits: { data: string, offSet: number }[]
// };

// on refresh, I need to delete the data.author session data and then rebuild it with stayAlive set to false!!!!!
wss.on('connection', (ws: WebSocket) => {
    console.log('# clients connected:', wss.clients.size);
    const connectionEstablishedMessage: IMessageData = {
        messageId: WsMessageEnum.Connection,
        message: 'connection established'
    };

    ws.send( JSON.stringify( connectionEstablishedMessage ) );

    ws.on('message', function( message ) {
        const data = sessionHandler?.getWebSocketMessageAsMessageData( message );
        sessionHandler.saveConnectionSessionData( data, ws );
        sessionHandler.connectionStayingAliveSanityCheck( data, ws );
        sessionHandler.broadcastMessageToAllButSender( data ); 

        // handle incoming editor messages // <<< in progress
        // handle negotiations between connected clients
    });

    ws.on('close', () => {
        console.log('Client disconnected');
    });
        
    ws.on('error', error => {
        console.error('WebSocket error:', error);
    });
});


httpServer.on('upgrade', (request, socket, head) => {
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit('connection', ws, request);
    });
});

const port = process.env.PORT || 4000;

httpServer.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});


