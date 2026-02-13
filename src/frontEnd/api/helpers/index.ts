import { ResponseStatusEnum } from "../../../enums";

export function getRequest( url: string ) {
    try {
        if ( !url ) throw Error( 'url is not defined!' );
        return fetchWithHeaders( url );
    } catch (error) {
        console.log('getRequest', error);
        throw error;
    }
}

export async function postData<T> ( url: string, data: T ) {
    try {
        if ( !url ) throw Error( 'url is not defined!' );
        if ( !data ) throw Error( 'data is not defined!' );

        let result = await fetchWithData( url, data );
        if ( !result ) { return undefined }

        return result;
    } catch (error) {
        console.log('postData', error);
        throw error;
    }
}

export async function putData<T> ( url: string, data: T ) {
    try {
        if ( !url ) throw Error( 'url is not defined!' );
        if ( !data ) throw Error( 'data is not defined!' );

        let result = await fetchWithData( url, data, 'PUT' );
        if ( !result ) { return undefined }

        return result;
    } catch (error) {
        console.log('putData', error);
        throw error;
    }
}

export async function deleteData<T> ( url: string, data: T ) {
    try {
        if ( !url ) throw Error( 'url is not defined!' );
        if ( !data ) throw Error( 'data is not defined!' );

        let result = await fetchWithData( url, data, 'DELETE' );
        if ( !result ) { return undefined }

        return result;
    } catch (error) {
        console.log('deleteData', error);
        throw error;
    }
}


async function fetchWithHeaders( url: string )  {
    let responseData = null;
    try {
        if ( !url ) throw Error( 'url is not defined!' );
        responseData = await fetch(url, {
            headers: 
            {
                'Content-Type': 'application/json'
            }
        });
        await handleResponseData(  responseData );
    } catch (error) {
        console.log('fetchWithHeaders', error);
        throw error;
    }
    return await responseData?.json();
}


async function fetchWithData<T>( url: string, data: T, method = 'POST')  {
    let responseData = null;
    try {
        if ( !url ) throw Error( 'url is not defined!' );
        responseData = await fetch(url, {
            method,
            headers: 
            {
                'Accept': 'application/json, text/plain, */*', 
                'Content-Type': 'application/json'
            },
            body: JSON.stringify( data )
        });
        await handleResponseData(  responseData );
    } catch (error) {
        console.log('fetWithData', error);
        throw error;
    }
    return await responseData?.json();
}


async function handleResponseData( responseData: Response ) {
    try {
        if ( !responseData ) throw Error('responseData is not defined!');
        
        if ( responseData?.status >= ResponseStatusEnum[400].status && responseData?.status <= ResponseStatusEnum[500].status ) {
            let response = await responseData?.json();

            if ( response?.error ) {
                throw Error(  ResponseStatusEnum[400].response + response?.error?.message );
            } else {
                throw Error(  ResponseStatusEnum[400].response + response );
            }
        }

        if ( !responseData?.ok ) {
            let response = await responseData?.json();
          
            if ( response?.error ) {
                throw Error(  ResponseStatusEnum.Other.response + response?.error?.message );
            } else {
                throw Error(  ResponseStatusEnum.Other.response + response );
            } 
        }

    } catch (error) {
        console.log('handleResponseData', error);
        throw error;
    }
}