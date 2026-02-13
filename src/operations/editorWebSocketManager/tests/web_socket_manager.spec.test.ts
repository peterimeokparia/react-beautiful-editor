
import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { getByTestId } from '@testing-library/dom';
import EditorWebSocketManagerTestHelper from './editorWebSocketManagerTestHelper';
import '@testing-library/jest-dom';


describe('Websocket Manager. Initiate and handle websocket connections.', () => {
    let editableDiv: HTMLElement;
    
    beforeEach(() => {  
        // Set up a simple DOM structure
        document.body.innerHTML = `
            <div data-testid="editable-div" id="test-div" contenteditable="true">
                <p id='first-paragraph' data-testid="first-paragraph-testId"> This is the initial text! </p>
            </div>
        `;

        editableDiv = getByTestId(document.body, 'editable-div');

        const paragraphNode = document.createElement('p');
        paragraphNode.id = 'first-paragraph';
        editableDiv.appendChild(paragraphNode);
    });


    afterEach(() => {
        //jest.restoreAllMocks(); // Restore all mocks after each test
        jest.clearAllMocks();

        if ( !document.body.contains(editableDiv) ) return;
        document.body.removeChild(editableDiv);
    });


    it('test_001_Singleton_Web_Socket_Connection_Create_A_Single_Instance', async () => { 

        const {

            editorWebSocketManagerInstance

        } = new EditorWebSocketManagerTestHelper()
            .arrange_Test_001_Singleton_Web_Socket_Connection_Created_A_Single_Instance();

       
        expect(editorWebSocketManagerInstance).not.toBe( undefined );

    });


    it('test_002_Establish_A_Single_Connection', async () => { 

        try {
            const {

            mockSpyWebSocket,
            editorWebSocketManagerInstance

        } = new EditorWebSocketManagerTestHelper()
            .arrange_Test_002_Establish_A_Single_Connection();


            editorWebSocketManagerInstance?.connect();

            const OPEN = 1;
            expect( editorWebSocketManagerInstance?.socket?.OPEN ).toBe( OPEN );
            expect( mockSpyWebSocket ).toHaveBeenCalled();

        } catch (error) {
            console.log( 'error', error );
            throw error;
        }

    });


    it('test_003_Establish_A_Single_Connection_Handle_Onopen_Event', async () => { 

        try {

            const {

                editorWebSocketManagerInstance,
                mockSpySendQueuedMessage

            } = new EditorWebSocketManagerTestHelper()
                .arrange_Test_003_Establish_A_Single_Connection_Handle_Onopen_Event();

            editorWebSocketManagerInstance?.connect();
            editorWebSocketManagerInstance!.socket!.onopen!( new Event('open') );

            expect( mockSpySendQueuedMessage ).toHaveBeenCalled();
            expect( mockSpySendQueuedMessage ).toHaveBeenCalledTimes( 1 );
        
        } catch (error) {
            console.log( 'error', error );
            throw error;
        }

    });


    it('test_004_Fail_To_Establish_Connection_Handle_Onerror_Event', async () => { 

        try {

            const {

                editorWebSocketManagerInstance,
                mockSpyReconnectWebSocket

            } = new EditorWebSocketManagerTestHelper()
                .arrange_Test_004_Fail_To_Establish_Connection_Handle_Onerror_Event();


            editorWebSocketManagerInstance?.connect();
            editorWebSocketManagerInstance!.socket!.onerror!( new Event('error') );


            expect( mockSpyReconnectWebSocket ).toHaveBeenCalled();
            expect( mockSpyReconnectWebSocket ).toHaveBeenCalledTimes( 1 );
            console.log('editorWebSocketManagerInstance', (mockSpyReconnectWebSocket.mock.calls))
        
        } catch (error) {
            console.log( 'error', error );
            throw error;
        }

    });

    
    it('test_005_Close_Connection_Handle_Onclose_Event', async () => { 

        try {

            const {

                editorWebSocketManagerInstance
          
            } = new EditorWebSocketManagerTestHelper()
                .arrange_Test_005_Close_Connection_Handle_Onclose_Event();


            editorWebSocketManagerInstance?.connect();
            editorWebSocketManagerInstance!.socket!.onclose!( new CloseEvent('close') );
            
            expect( editorWebSocketManagerInstance?.socket ).toBe( null );
          
        } catch (error) {
            console.log( 'error', error );
            throw error;
        }

    });


    it('test_006_Generate_Websocket_Session_ClientId_Client_Url', async () => {

        try {

            const result = await new EditorWebSocketManagerTestHelper()
                .arrange_Test_006_Generate_Websocket_Session_ClientId_Client_Url();

            if ( result ) {

                const {
                    editorWebSocketManagerInstance,
                 } = result;

                editorWebSocketManagerInstance?.connect();

                expect( editorWebSocketManagerInstance!.Author ).toStrictEqual('testAuthor');
                expect( editorWebSocketManagerInstance!.ClientWsUrl ).toStrictEqual( `ws://localhost:443/` );
            }
                
        } catch (error) {
            console.log( 'error', error );
            throw error;
        }

    });
    
});







