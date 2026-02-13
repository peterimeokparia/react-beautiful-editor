import type { IReplyComments } from '../../../../types';
import { useState } from 'react';
import type EditorStorage from '../../../editorStorageManager';
//import { nanoid } from 'crypto.randomUUID';
// import { v4 as uuidv4 } from 'uuid';
// import EditorStorage from '../../../editorStorage';

function useReplyComments( editorStore: EditorStorage<IReplyComments> ){

    let onlineComments = editorStore?.getData();
    
    const [ contentChanged, setContentChanged ] = useState( false );
         
    const addNewComment = ( parentComment: IReplyComments ) => {
        alert('adding new comment')
        const userId = 'testUser001'; // remove
        let config = {
            id: crypto.randomUUID(), 
            commentId: crypto.randomUUID(),
            paragraphId: parentComment?.paragraphId,
            commentParentId: ( parentComment?.id === undefined ) ? undefined :  parentComment?.id,
            childComments: [],
            userId, 
            placeHolder: null,
            questionCreatedBy: userId,
            commentDateTime: Date.now(),
            //color: ( parentComment?._id === undefined ) ? getCalendarColor( parentComment ) :  parentComment?.color,  Later!
            //inputFieldOptions, Later!
        };

        console.log(`new comment info:`, parentComment?.id, parentComment,  config)
        editorStore.addData( config );
        setContentChanged( true );
    };

    const deleteSelectedComment = ( selectedComment: IReplyComments ) => {
        editorStore.deleteData( selectedComment );
        setContentChanged( true );
    };

    return {
        onlineComments,
        contentChanged,
        addNewComment:(val: IReplyComments) => addNewComment( val ),
        deleteComment:(val: IReplyComments) => deleteSelectedComment( val )
    }; 
};

export default useReplyComments;