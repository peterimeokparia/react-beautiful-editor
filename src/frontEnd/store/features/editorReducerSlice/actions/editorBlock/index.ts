import type { IEditorBlock, BlockType } from "../../../../../../types";

export type EditorActionAddBlock = { 
    type: 'ADD_BLOCK'; 
    index: number,  
    block: IEditorBlock 
};

export type EditorActionUpdateBlockHtml = { 
    type: 'UPDATE_BLOCK_HTML'; 
    id: string, 
    questionId: string,  
    html: string 
};

export type EditorActionUpdateBlockTag = { 
    type: 'UPDATE_BLOCK_TAG'; 
    id: string, 
    tag: BlockType 
};

export type EditorActionDeleteBlock = { 
    type: 'DELETE_BLOCK'; 
    id: string 
};
