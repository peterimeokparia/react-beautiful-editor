import type { IEditorBlock, IFileBlock, IFileUploadBlock } from "../../../../../../types";

export type EditorActionAddFileBlock = { 
    type: 'ADD_FILE_BLOCK';  
    block: (IEditorBlock | IFileUploadBlock | IFileBlock)
};

export type EditorActionUpdateFileBlock = { 
    type: 'UPDATE_FILE_BLOCK'; 
    id: string, 
    partialFileBlockUpdateData: Partial<IFileBlock | IFileUploadBlock> 
};

export type EditorActionDeleteFileBlock = { 
    type: 'DELETE_FILE_BLOCK'; 
    id: string, 
    parentId: string
};