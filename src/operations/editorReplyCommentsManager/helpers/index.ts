import type { IReplyComments } from "../../../types";

export type CommentEntry = {
    commentKey: string | undefined;
    parentKey: string | undefined;
    parent?: IReplyComments | undefined;
    children?: IReplyComments[] | undefined;
    hasChildren?: boolean;
    isChild?: boolean;
};

export const getCommentIdCollection = ( onlineComments: IReplyComments[] ) => {
 
    let commentObjects: Record<string, CommentEntry> = {};

    const parentCommentIdCollection = getSortedRecordsByDate(onlineComments, 'commentDateTime');

    parentCommentIdCollection.forEach( parent => {

        let parentKey = parent?.id;

        let children = onlineComments?.filter(_comments => _comments?.commentParentId === parentKey );

        let hasChildren = children?.length > 0, isChild =  parent?.commentParentId !== undefined;

        if ( parentKey ) {

            commentObjects[ parentKey ] = { commentKey: 'parent', parentKey, parent, hasChildren, children, isChild };

        }
    });

    return commentObjects;
};


export const getSortedRecordsByDate = <T>(collection: T[], date: keyof T): T[] => {
    return collection?.sort((a: T, b: T) => {
        try {
            const aDate = new Date( (a[date] as Date | string | number) )?.getTime();
            const bDate = new Date( (b[date] as Date | string | number) )?.getTime();
    
            if ( (bDate - aDate) > 0 ) {

                return  1;

            } else if( bDate - aDate < 0 ) {

                return -1;

            } else {

                return 0;
            } 

        } catch (error) {   
            console.log('date sort error', error)
            throw error;
        }

    });
};