
import type { IMessageData } from "../../types";
import type { ISessionData } from "../../backend/sessionStore.ts";
import { ConnectionSanityCheckEnum, WsMessageEnum } from "../../enums";

export const serverUrl = 'ws://localhost:443/';

export default class EditorWebSocketManager {
  public socket: WebSocket | null = null;
  private static instance: EditorWebSocketManager;
  private url: string | null = serverUrl;
  private sessionData: Partial<ISessionData | undefined> = undefined;
  private author: string | null = null;
  private retryMessageQueue: string[] = [];
  private clientWsUrl: string | null = null;

  private constructor( sessionData: Partial<ISessionData> ) {
    console.log('constructor', sessionData)
    this.sessionData = sessionData;
    this.url = this.sessionData.url!;
    //`${this.url}?author=${response.author}`;
    this.Author = sessionData.author!
    this.ClientWsUrl = `${serverUrl}`
  }

  private get RetryMessageQueue() {
    return this.retryMessageQueue;
  }

  private set RetryMessageQueue( messageDataQueue: string[] ) {
    this.retryMessageQueue = messageDataQueue;
  }

  public get Author() {
    return this.author;
  }

  private set Author( author: string | null ) {
    this.author = author;
  }

  public get ClientWsUrl() {
    return this.clientWsUrl;
  }

  private set ClientWsUrl( clientWsUrl: string | null ) {
    this.clientWsUrl = clientWsUrl;
  }


  public static getInstance( sessionData: Partial<ISessionData> ): EditorWebSocketManager | undefined {
    try {
        if ( !EditorWebSocketManager.instance ) {
          EditorWebSocketManager.instance = new EditorWebSocketManager( sessionData );
          EditorWebSocketManager.instance.connect();
        }
        return EditorWebSocketManager.instance;
    } catch (error) {
      console.log( 'getInstance', error );
      throw error;
    }
  }


  public send(data: string): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
       console.log('websocket sending...',this.socket && this.socket.readyState)
      this.socket.send( data );
    } else {
      console.error("WebSocket is not connected...sending data to retryMessageQueue");
      this.RetryMessageQueue.push( data );
    }
  }


  public close(): void {
    if (this.socket) {
      this.socket.close(1000, 'Normal Closure');
    }
  }


  public handleReceivedWsMessage(cb:(message: IMessageData, ...args: any[]) => void ) {
    try {
        if( !this.socket ) return;
        this.socket.onmessage = (event)=> {

          const blob = event?.data;
          if (!blob?.text && event?.data) {
            const temp = JSON.parse(event.data as unknown as string ) as unknown as IMessageData;
            cb(temp);
          }

          if (blob?.text && event?.data) {
             blob?.text()?.then((text: string) => {
              const message = JSON.parse(text);
              cb(message);
            });
          }
          
        }
    } catch (error: any) {
      console.log('handleReceivedWsMessage', error);
      throw error;
    }
  }

  public connect(): void {
    try {
        if ( !this.socket || this.socket.readyState !== WebSocket.OPEN ) { 
  
          this.socket = new WebSocket( serverUrl );

          this.socket.onopen = (_event: Event) => {
            const clientConnectionSessionMessage = { 
              messageId: WsMessageEnum.Connection, 
              author: this.Author,
              url: this.clientWsUrl, 
              ws: this.socket
            };

            this?.send( JSON.stringify( clientConnectionSessionMessage ) );
            this.sendQueuedMessages();
          };

          this.socket.onerror = ( _event: Event) => {
            console.log('after setting session data: connection error...')
            this.reconnectWebSocket();
          };

          this.socket.onclose = (event) => {
            console.log("WebSocket connection closed:", event.code, event.reason);
            if ( ( event as unknown as any as CloseEvent).code !== 1000 ) {
              this.reconnectWebSocket();
            }
            this.socket = null;
          };
      }
    } catch (error) {
      console.log( 'connect', error );
      throw error;
    }
  }
  
  
  public sanityCheck( message: IMessageData ) {
    try {
        if ( !(message?.sanityCheckMessage === ConnectionSanityCheckEnum.pingMessage ) ) return;
        if ( !message?.author ) throw Error('Sanity check, message author is not defined!')

          const pongMessage: IMessageData = {
            messageId: WsMessageEnum.ConnectionSanityCheck,
            author: message?.author,
            sanityCheckMessage: ConnectionSanityCheckEnum.pongMessage
          }

          this?.send( JSON.stringify( pongMessage ) );
    } catch (error) {
      console.log('sanityCheck', error);
      throw error;
    }
  }


  private sendQueuedMessages() { 
    try {
        if ( this.RetryMessageQueue.length > 0 ) {
          let temp = [ ...this.RetryMessageQueue ];

          this.socket!.onopen = ((_event: Event) => {
            temp.forEach( ( message, index ) => {
              console.log('handled queued message', message)
              this.send( message );
              temp.splice( index, 1 );
            });
          })

          this.RetryMessageQueue = temp;
        }
    } catch (error: any) {
      console.log('sendQueuedMessages', error)
      throw error;
    } 
  }
  
  private reconnectWebSocket(): void {
    try {
      let retryCount = 0; const maxRetry = 3;
        do {
          retryCount += 1;
          setTimeout(this.connect, 5000); // Attempt reconnection after 5 seconds || exponential retry 
          // const delay = Math.pow(2, this.reconnectAttempts) * 1000; // Exponential backoff (1s, 2s, 4s, 8s, ...)
          console.log(`Attempting to reconnect WebSocket. Retry count...${retryCount}: Max attempt: ${maxRetry}`);
        } while(((retryCount < maxRetry) && this.socket && this.socket.readyState !== WebSocket.OPEN));
    } catch (error: any) {
      console.log(error)
      return error;
    }
  }
    
}