import { deleteData, getRequest, postData, putData } from "./helpers";

export const add = async <T> ( data: T, route: string ) => {
    try {
        if ( !data ) throw Error( 'data is not defined!' );
        if ( !route ) throw Error( 'route is not defined!' );

        return await postData<T>( route, { ...data } );
    } catch (error: any) {
        console.log('add', error?.message);
        throw error;
    }
};


export const update = async <T> ( data: T, route: string ) => {
    try {
        if ( !data ) throw Error( 'data is not defined!' );
        if ( !route ) throw Error( 'route is not defined!' );

        return await putData<T>( route, { ...data } );
    } catch (error: any) {
        console.log('update', error?.message);
        throw error;
    }
};


export const get = async ( route: string ) => {
    try {
        if ( !route ) throw Error( 'route is not defined!' );

        return await getRequest( route );
    } catch (error: any) {
        console.log('get', error?.message);
        throw error;
    }
};


export const getById = async ( routePlusId: string ) => {
    try {
        if ( !routePlusId ) throw Error( 'routePlusId is not defined!' );

        return await getRequest( routePlusId );
    } catch (error: any) {
        console.log('getById', error?.message);
        throw error;
    }
};


export const remove = async <T> ( data: T, route: string ) => {
    try {
        if ( !data ) throw Error( 'data is not defined!' );
        if ( !route ) throw Error( 'route is not defined!' );

        return await deleteData( route, data );
    } catch (error: any) {
        console.log('remove', error?.message);
        throw error;
    }
};