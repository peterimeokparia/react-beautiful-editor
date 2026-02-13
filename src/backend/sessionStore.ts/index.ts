
import type { WebSocket } from "ws";
import type { IMessageData } from "../../types";
import { ConnectionSanityCheckEnum, WsMessageEnum } from "../../enums";

export interface ISessionData {
    id?: string;
    author: string;
    wsConnection: WebSocket | import('ws').WebSocket;
    url?: string;
    sanityCheck?: boolean
};


export class SessionStore {
    private sessionStore: Map<string, ISessionData> | undefined;

    constructor() {
        this.sessionStore = new Map<string, ISessionData>();
    }

    get SessionStore() {
        return this.sessionStore;
    }

    public getSession( userId: string ) {
        try {
            if ( !userId ) throw Error(`getSession: userId is not defined!`);
            return this.sessionStore?.get(userId);
        } catch (error) {
            console.log(`getSession-${userId}`, error);
            throw error;
        }
    }

    public saveSession( userId: string, data: ISessionData ) {
        try {
            if ( !userId ) throw Error('saveSession: userId is not defined!');
            if ( !data ) throw Error('saveSession: sessionData is not defined!');
            return this.sessionStore?.set(userId, data);
        } catch (error) {
            console.log(`getSession-${userId}`, error);
            throw error;
        }
    }

    public deleteSession( userId: string ) {
        try {
            if ( !userId ) throw Error('deleteSession: userId is not defined!');
            return this.sessionStore?.delete( userId );
        } catch (error) {
            console.log(`getSession-${userId}`, error);
            throw error;
        }
    }

}


export class SessionHandler {
    sessionStore: SessionStore;  // make private

    constructor( sessionStore: SessionStore ) {
        this.sessionStore = sessionStore
    }

    getWebSocketMessageAsMessageData ( message: any ) {
        try {
            return JSON.parse(Buffer.from(message as any).toString()) as unknown as IMessageData;
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 

    saveConnectionSessionData( data: IMessageData, ws: WebSocket | import('ws').WebSocket ) {
        try {
            if ( !data ) throw Error('MessageData data is not defined!');
            if ( !ws ) throw Error('WebSocket is not defined!');
            if ( data.messageId !== WsMessageEnum.Connection ) return;

            console.log(`# clients connected: messageId: ${data.messageId},  data: ${ data }`);

            const sessionData: ISessionData = {
                author:  data?.author!, 
                wsConnection: ws
            };
            
           this.sessionStore.saveSession( sessionData?.author, sessionData );
        } catch (error) {
            console.log('handleSavingSession', error);
            throw error;
        }
    }

    // change to an interval call : heartbeat monitoring of client connections
    connectionStayingAliveSanityCheck( data: IMessageData, ws: WebSocket | import('ws').WebSocket ) {
        try {
            if ( !data ) throw Error('MessageData data is not defined!');
            if ( !ws ) throw Error('WebSocket is not defined!');
            if ( data.messageId !== WsMessageEnum.Connection && data.messageId !== WsMessageEnum.ConnectionSanityCheck ) return;

            const savedSession = this.sessionStore.getSession( data?.author! );

            if ( !savedSession ) {
                ws.close(1006, `author: ${data?.author!}: session not found! Closing Connection!`);
                console.log('session not found! Closing Connection!');
                return;
            }
          
            if ( data.messageId === WsMessageEnum.Connection ) {

                console.log(`Sanity Check: Is this the same connection? Yes or No: 
                    ${ (savedSession!.wsConnection === ws) ? `Yes` : `No` }
                `);

                const connectionTest: IMessageData = {
                    messageId: WsMessageEnum.ConnectionSanityCheck,
                    author: data.author,
                    sanityCheckMessage: ConnectionSanityCheckEnum.pingMessage 
                };
                
                savedSession!.wsConnection.send( JSON.stringify( connectionTest) );

                return;
            }

            console.log('Updating staying alive sanity check ...PONG received from the client!!!', data);

            const sessionData: ISessionData = {
                author:  data?.author!, 
                wsConnection: ws
            };

            const currentData = this.sessionStore.getSession( data?.author! )!;
                
            this.sessionStore.saveSession( sessionData?.author, { ...currentData, sanityCheck: true } );
            
        } catch (error) {
            console.log('handleSavingSession', error);
            throw error;
        }
    }

    broadcastMessageToAllButSender( data: IMessageData ) {
        try {
            if ( !data ) throw Error('MessageData data is not defined!');
            if ( data.messageId === WsMessageEnum.Connection || data.messageId === WsMessageEnum.ConnectionSanityCheck ) return;

            for ( const [ key, value ] of this.sessionStore!.SessionStore! ) {
                
                if ( data.author !== key ) {

                    value.wsConnection.send( JSON.stringify( data ) );
                }
            }
        } catch (error) {
            console.log('broadcastMessageToAllButSender', error);
            throw error;
        }
    }
}


