
import type { ISelectionData } from "../../types";

export class FormatDataStore {
    private store: Map<string | number, ISelectionData> | undefined;

    constructor() {
        this.store = new Map<string, ISelectionData>();
    }

    get FormatDataStore() {
        return this.store;
    }

    public getStoreData( messageId: string | number ) {
        try {
            if ( !messageId ) throw Error(`getStoreData: messageId is not defined!`);
            return this.store?.get(messageId);
        } catch (error) {
            console.log(`getSession-${messageId}`, error);
            throw error;
        }
    }

    public saveStoreData( messageId: string | number, data: ISelectionData ) {
        try {
            if ( !messageId ) throw Error('saveSession: messageId is not defined!');
            if ( !data ) throw Error('saveSession: data is not defined!');
            return this.store?.set(messageId, data);
        } catch (error) {
            console.log(`saveStoreData-${messageId}`, error);
            throw error;
        }
    }

    public deleteStoreData( messageId: string | number ) {
        try {
            if ( !messageId ) throw Error('deleteSession: messageId is not defined!');
            return this.store?.delete( messageId );
        } catch (error) {
            console.log(`deleteStoreData-${messageId}`, error);
            throw error;
        }
    }

}

