import type { ISessionData } from '..';
import { it, describe, beforeEach, expect, jest, afterEach } from '@jest/globals';
import SessionStoreTestHelper from './sessionStoreTestHelper';
import '@testing-library/jest-dom';



describe('Websocket connection store', () => {
  
    beforeEach(() => {  
        // Set up a simple DOM structure
    });

    afterEach(() => {
        jest.restoreAllMocks(); // Restore all mocks after each test
    });


    it('Test_001_Add_Client_Session_To_Memory_Storage', () => {

        const {

            sessionStore,
            spySaveSession, 
            sessionData, 
            wsConnection,
            url

        } = new SessionStoreTestHelper()
            .test_001_Add_Client_Session_To_Memory_Storage();


        const userId = `test-user-001`;
        const clientSession = sessionStore.saveSession( userId, sessionData );


        expect(clientSession).not.toBe( undefined );
        const currentSessionData = clientSession?.get( userId );
        expect(currentSessionData?.wsConnection).toStrictEqual( wsConnection ); 
        const anotherConnection = (new WebSocket(url)!) as unknown as import('ws').WebSocket;

        expect(currentSessionData!.wsConnection as any).not.toBe(anotherConnection as any); //
        
        expect(currentSessionData?.wsConnection.url).toStrictEqual( url );
        expect(currentSessionData?.author).toStrictEqual( userId );
        expect(spySaveSession).toHaveBeenCalled();
        expect(spySaveSession).toHaveBeenCalledTimes(1);

    });


    it('Test_002_Get_A_Client_Session_From_Memory_Storage', () => {

        const {

            sessionStore,
            mockGetSession,
            userId,
            wsConnection,
            url

        } = new SessionStoreTestHelper()
            .test_002_Get_A_Client_Session_From_Memory_Storage();


        const clientSession = sessionStore.getSession( userId );


        expect(clientSession).not.toBe( undefined );
        expect(mockGetSession).toHaveBeenCalled();
        expect(mockGetSession).toHaveBeenCalledTimes(1);
        expect(clientSession?.wsConnection).toStrictEqual( wsConnection );
        const anotherConnection = (new WebSocket(url)) as unknown as import('ws').WebSocket;
        expect(clientSession?.wsConnection as any).not.toBe(anotherConnection as any);
        expect(clientSession?.author).toStrictEqual( userId );
 
    });


    it('Test_003_Update_An_Existing_Client_Session_In_Memory_Storage', () => {

        const {

            sessionStore,
            userId,
            url,
            existingClientSession,
            mockSaveSession

        } = new SessionStoreTestHelper()
            .test_003_Update_An_Existing_Client_Session_In_Memory_Storage();

        const wsConnection = (new WebSocket( url )) as unknown as import('ws').WebSocket;
        const newSession: ISessionData = {

            author: userId,
            wsConnection

        };

        sessionStore.saveSession( userId, newSession );


        const newClientSession = sessionStore.getSession( userId ); 


        expect(mockSaveSession).toHaveBeenCalled();
        expect(mockSaveSession).toHaveBeenCalledTimes( 2 );
        expect( newClientSession ).not.toBe( undefined );
        expect( newClientSession?.author ).toStrictEqual( existingClientSession?.author );
        expect( newClientSession?.wsConnection === existingClientSession?.wsConnection ).toBe( false );
        
    });


    it('Test_004_Delete_An_Existing_Client_Session_In_Memory_Storage', () => {

        const {

            sessionStore,
            userId,
            mockDeleteSession

        } = new SessionStoreTestHelper()
            .test_004_Delete_An_Existing_Client_Session_In_Memory_Storage();


        const result = sessionStore.deleteSession( userId );


        expect( result ).toBe( true );
        expect( mockDeleteSession ).toHaveBeenCalled();
        expect( mockDeleteSession ).toHaveBeenCalledTimes( 1 );
        const clientSession = sessionStore.getSession( userId );
        expect( clientSession ).toBe( undefined );

    });


    
});

