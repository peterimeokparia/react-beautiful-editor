import type { ISessionData } from '../../../../backend/sessionStore.ts';
import { getByTestId } from '@testing-library/dom';
import EditorWebSocketManager, { serverUrl } from "../..";
import DomNodeSelectionTestHelper from "../../../../testHelpers/domNodeSelectionTestHelper";


export default class EditorWebSocketManagerTestHelper extends DomNodeSelectionTestHelper {
  
    constructor () {
        super()

        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p id='first-paragraph' data-testid="first-paragraph-testId">This is the initial text!</p>
            </div>
        `;
    }

    arrange_Test_001_Singleton_Web_Socket_Connection_Created_A_Single_Instance() {
            try {
   
                const editableDiv = getByTestId(document.body, 'editable-div');
                const paragraphNode = document.getElementById('first-paragraph')!; 
                const sesssionData: Partial<ISessionData> = { author: 'testAuthor', url: serverUrl };
                const editorWebSocketManagerInstance = EditorWebSocketManager.getInstance( sesssionData );
                const { webSocketManager, simpleMockWebSocket } = this.handleWebsocketMock();

                Object.defineProperty(global, 'WebSocket', {
                    value: simpleMockWebSocket,
                    writable: true, // Allow reassigning values to this property if needed
                });

                const mockSpyWebSocketConnect = jest.spyOn(webSocketManager, 'send').mockImplementation(() => simpleMockWebSocket );
                const mockSpyWebSocket = jest.spyOn(webSocketManager, 'send');

                return { 
          
                    editor: editableDiv, 
                    paragraphNode,  
                    mockSpyWebSocket, 
                    mockSpyWebSocketConnect,
                    editorWebSocketManagerInstance
            
                };
                
            } catch (error) {
                console.log('error', error);
            throw error;
        }

    }


    arrange_Test_002_Establish_A_Single_Connection() {
        try {

            const editableDiv = getByTestId(document.body, 'editable-div');
            const paragraphNode = document.getElementById('first-paragraph')!;
            const sesssionData: Partial<ISessionData> = { author: 'testAuthor', url: serverUrl };
            const editorWebSocketManagerInstance = EditorWebSocketManager.getInstance( sesssionData );
            this.handleWebsocketMock();
            const mockSpyWebSocket = jest.spyOn( editorWebSocketManagerInstance!, 'connect' );

            return { 
                
                editor: editableDiv, 
                paragraphNode,
                editorWebSocketManagerInstance, 
                mockSpyWebSocket
        
            };
                
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    
    }


    arrange_Test_003_Establish_A_Single_Connection_Handle_Onopen_Event() {
        try {

            const editableDiv = getByTestId(document.body, 'editable-div');
            const paragraphNode = document.getElementById('first-paragraph')!;
            const sesssionData: Partial<ISessionData> = { author: 'testAuthor', url: serverUrl };
            const editorWebSocketManagerInstance = EditorWebSocketManager.getInstance( sesssionData );
                      
            this.handleWebsocketMock();

            const mockSpyWebSocket = jest.spyOn( editorWebSocketManagerInstance!, 'connect' );
            const mockSpySendQueuedMessage = jest.spyOn( editorWebSocketManagerInstance!, 'sendQueuedMessages' as any );

            return { 
                
                editor: editableDiv, 
                paragraphNode,
                editorWebSocketManagerInstance, 
                mockSpyWebSocket,
                mockSpySendQueuedMessage
        
            };
                
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    
    }

    arrange_Test_004_Fail_To_Establish_Connection_Handle_Onerror_Event() {
        try {

            const editableDiv = getByTestId(document.body, 'editable-div');
            const paragraphNode = document.getElementById('first-paragraph')!;
            const sesssionData: Partial<ISessionData> = { author: 'testAuthor', url: serverUrl };
            const editorWebSocketManagerInstance = EditorWebSocketManager.getInstance( sesssionData );
                      
            this.handleWebsocketMock();

            const mockSpyWebSocket = jest.spyOn( editorWebSocketManagerInstance!, 'connect' );
            const mockSpyReconnectWebSocket = jest.spyOn( editorWebSocketManagerInstance!, 'reconnectWebSocket' as any );
            const mockSpySendQueuedMessage = jest.spyOn( editorWebSocketManagerInstance!, 'sendQueuedMessages' as any );

            return { 
                
                editor: editableDiv, 
                paragraphNode,
                editorWebSocketManagerInstance, 
                mockSpyWebSocket,
                mockSpyReconnectWebSocket, 
                mockSpySendQueuedMessage
        
            };
                
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    
    } 

    arrange_Test_005_Close_Connection_Handle_Onclose_Event() {
        try {

            const editableDiv = getByTestId(document.body, 'editable-div');
            const paragraphNode = document.getElementById('first-paragraph')!;
            const sesssionData: Partial<ISessionData> = { author: 'testAuthor', url: serverUrl };
            const editorWebSocketManagerInstance = EditorWebSocketManager.getInstance( sesssionData );
            const mockWebSocketClose = jest.spyOn(editorWebSocketManagerInstance!, 'close');
                      
            this.handleWebsocketMock();


            return { 
                
                editor: editableDiv, 
                paragraphNode,
                editorWebSocketManagerInstance, 
                mockWebSocketClose
        
            };
                
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    
    }


    async arrange_Test_006_Generate_Websocket_Session_ClientId_Client_Url() {
        try {
                    
            const editableDiv = getByTestId(document.body, 'editable-div');
            const paragraphNode = document.getElementById('first-paragraph')!;
            const sesssionData: Partial<ISessionData> = { author: 'testAuthor', url: serverUrl };            
            const editorWebSocketManagerInstance = EditorWebSocketManager.getInstance( sesssionData );

            this.handleWebsocketMock(); 

            const mockSpyWebSocket = jest.spyOn( editorWebSocketManagerInstance!, 'connect' );
        
            return { 

                editor: editableDiv, 
                paragraphNode,
                editorWebSocketManager: EditorWebSocketManager,
                editorWebSocketManagerInstance, 
                mockSpyWebSocket

            };
                
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    
    }
}