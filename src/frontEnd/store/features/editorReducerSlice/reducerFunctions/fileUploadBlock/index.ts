import type { PayloadAction } from "@reduxjs/toolkit";
import type { EditorBlockState, IEditorBlock, IFileUploadBlock, IMultipleChoiceParagraphBlock, IParagraphBlock } from "../../../../../../types";
import type { CaseReducer } from '@reduxjs/toolkit';
import type { EditorActionAddFileBlock, EditorActionDeleteFileBlock, EditorActionUpdateFileBlock } from "../../actions/fileBlock";
import Media from "../../../../../components/helpers/media";

export const addFileUploadBlockFunc: CaseReducer<EditorBlockState, PayloadAction<EditorActionAddFileBlock>> = (state, action) => {
  try {
    if (!state) throw Error('state is not defined!');
    if (!action) throw Error('action is not defined!');

    const fileUploadBlock = action?.payload?.block as unknown as IFileUploadBlock;
    if ( !fileUploadBlock ) throw Error('fileUploadBlock is not defined!');

    const fileBlockToAddIndex = state?.editorBlocks?.findIndex(block => block?.id === fileUploadBlock?.id);
    if ( fileBlockToAddIndex > -1 ) return;

    const parentId = fileUploadBlock?.childId ? fileUploadBlock?.childId : fileUploadBlock?.parentId;
    if ( !parentId ) throw Error('fileUploadBlock parent block is not defined!');

    const parentBlockIndex = state?.editorBlocks?.findIndex(block => block?.id === parentId);
    if ( parentBlockIndex === -1 ) throw Error('fileUploadBlock parentBlock is not defined!');

    const parentBlock = state?.editorBlocks?.find(block => block?.id === parentId) as unknown as ( IParagraphBlock | IMultipleChoiceParagraphBlock );
    if ( !parentBlock ) throw Error('fileUploadBlock parentBlock is not defined!');

    updateParentBlockChildrenCollection(state, parentBlockIndex, parentBlock, fileUploadBlock);
    addMediaBlockFromFileUploadBlock(state, parentBlock, fileUploadBlock);
  } catch (error) {
    console.log('addBlockFunc', error);
    throw error;
  }
};

function updateParentBlockChildrenCollection(state: EditorBlockState, parentBlockIndex: number, parentBlock: IEditorBlock, fileBlock: IFileUploadBlock){
    try {
        if (!state) throw Error('state is not defined!');
        if (typeof parentBlockIndex !== 'number') throw Error('parentBlockIndex is not defined!');
        if (!parentBlock) throw Error('parentBlock is not defined!');
        if (!fileBlock) throw Error('fileBlock is not defined!');

        const parentBlockToUpdate = parentBlock; 
        parentBlockToUpdate!.children = [...parentBlock!.children!, fileBlock?.id ];

        state?.editorBlocks?.splice(parentBlockIndex, 1, parentBlockToUpdate!);
    } catch (error) {
        console.log('updateQuestionParagraphContent', error);
        throw error;
    }
};

function addMediaBlockFromFileUploadBlock(state: EditorBlockState, parentBlock: IEditorBlock, fileBlock: IFileUploadBlock){
    try {
        if (!state) throw Error('state is not defined!');
        if (!parentBlock) throw Error('parentBlock is not defined!');
        if (!fileBlock) throw Error('fileBlock is not defined!');

        const mediaBlockIndex = state?.editorBlocks?.findIndex(block => block?.id === fileBlock?.id);
        if ( mediaBlockIndex > -1 ) return;

        const mediaFileBlock = new Media();
        const mediaBlock = mediaFileBlock.generateMediaBlock(fileBlock);

        state?.editorBlocks?.splice( (parentBlock?.index! + 1), 0, mediaBlock);
    } catch (error) {
        console.log('updateQuestionParagraphContent', error);
        throw error;
    }
};

export const updateFileUploadBlockFunc: CaseReducer<EditorBlockState, PayloadAction<EditorActionUpdateFileBlock>> = (state, action) => {
    try {
        if (!state) throw Error('state is not defined!');
        if (!action) throw Error('action is not defined!');

        const fileuploadBlockId = action?.payload?.id;

        const blockToUpdateIndex = state?.editorBlocks?.findIndex( block => block?.id === fileuploadBlockId );
        if ( blockToUpdateIndex === -1 ) return;

        const blockToUpdate = state?.editorBlocks?.find( block => block?.id === fileuploadBlockId ) as unknown as (IFileUploadBlock);
        if ( !blockToUpdate ) throw Error('blockToUpdate is not defined!');

        const newUpdates = action?.payload?.partialFileBlockUpdateData;

        state?.editorBlocks?.splice( blockToUpdateIndex, 1, { ...blockToUpdate, ...newUpdates } );
    } catch (error) {
        console.log('updateFileUploadBlockFunc', error);
        throw error;
    }
};

export const deleteFileUploadBlockFunc: CaseReducer<EditorBlockState, PayloadAction<EditorActionDeleteFileBlock>> = (state, action) => {
    try {
        if (!state) throw Error('state is not defined!');
        if (!action) throw Error('action is not defined!');

        const fileuploadBlockParentId = action?.payload?.parentId;
      
        const fileuploadBlockParentIndex = state?.editorBlocks?.findIndex( block => block?.id === fileuploadBlockParentId );
        if ( fileuploadBlockParentIndex === -1 ) return;

        const fileuploadBlockParent = state?.editorBlocks?.find( block => block?.id === fileuploadBlockParentId ) as unknown as (IParagraphBlock | IMultipleChoiceParagraphBlock);
        if ( !fileuploadBlockParent ) throw Error('fileuploadBlockParent is not defined!');

        const fileuploadBlockToDeleteId = action?.payload?.id;

        const children = fileuploadBlockParent?.children?.filter(childId => childId !== fileuploadBlockToDeleteId);

        state?.editorBlocks?.splice( fileuploadBlockParentIndex, 1, { ...fileuploadBlockParent, children } );
        
        const fileUploadBlockToDeleteIndex = state?.editorBlocks?.findIndex( block => block?.id === fileuploadBlockToDeleteId );
        if ( fileUploadBlockToDeleteIndex === -1 ) return;

        state?.editorBlocks?.splice( fileUploadBlockToDeleteIndex, 1 );
    } catch (error) {
        console.log('deleteFileUploadBlockFunc', error);
        throw error;
    }
};