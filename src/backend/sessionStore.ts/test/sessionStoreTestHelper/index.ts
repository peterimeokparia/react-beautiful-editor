
import  { SessionStore, type ISessionData } from "../..";
import { serverUrl } from "../../../../operations/editorWebSocketManager";
import DomNodeSelectionTestHelper from "../../../../testHelpers/domNodeSelectionTestHelper";


export default class SessionStoreTestHelper extends DomNodeSelectionTestHelper {

    constructor() {
        super()
    }
    

    public test_001_Add_Client_Session_To_Memory_Storage() {

        const sessionStore = new SessionStore();
        const spySaveSession = jest.spyOn( sessionStore, 'saveSession' );
        const userId = `test-user-001`;
        const url = `${serverUrl}?userId=${userId}`;
        const wsConnection = (new WebSocket(url)!) as unknown as import('ws').WebSocket;

        const sessionData: ISessionData = {
            author: userId,
            wsConnection
        };

        return {

            sessionStore,
            spySaveSession,
            sessionData,
            wsConnection,
            url,
            userId

        }

    }


    public test_002_Get_A_Client_Session_From_Memory_Storage() {

        const { sessionStore, userId, wsConnection, url } = this.test_001_Add_Client_Session_To_Memory_Storage();

        const mockGetSession = jest.spyOn( sessionStore, 'getSession' );

        const session: ISessionData = {
            author: userId,
            wsConnection
        };

        sessionStore.saveSession( userId, session );
        
        return {

            sessionStore,
            mockGetSession,
            userId,
            wsConnection, 
            url

        }

    }


    public test_003_Update_An_Existing_Client_Session_In_Memory_Storage() {

        const { sessionStore, userId, wsConnection, url } = this.test_001_Add_Client_Session_To_Memory_Storage();

        const mockSaveSession = jest.spyOn( sessionStore, 'saveSession' );

        const existingClientSession: ISessionData = {
            author: userId,
            wsConnection
        };

        sessionStore.saveSession( userId, existingClientSession );
        
        return {

            sessionStore,
            mockSaveSession,
            userId,
            wsConnection, 
            url,
            existingClientSession
        }

    }


    public test_004_Delete_An_Existing_Client_Session_In_Memory_Storage() {

        const { sessionStore, userId, wsConnection, url } = this.test_001_Add_Client_Session_To_Memory_Storage();

        const mockDeleteSession = jest.spyOn( sessionStore, 'deleteSession' );

        const existingClientSession: ISessionData = {
            author: userId,
            wsConnection
        };

        sessionStore.saveSession( userId, existingClientSession );
        
        return {

            sessionStore,
            userId,
            wsConnection, 
            url,
            existingClientSession,
            mockDeleteSession

        }

    }


}