import type { PayloadAction } from "@reduxjs/toolkit";
import type { EditorBlockState, IMultipleChoiceParagraphBlock, IParagraphBlock } from "../../../../../../types";
import type { CaseReducer } from '@reduxjs/toolkit';
import type { EditorActionAddBlock, EditorActionDeleteBlock, EditorActionUpdateBlockHtml, EditorActionUpdateBlockTag } from "../../actions/editorBlock";


export const addBlockFunc: CaseReducer<EditorBlockState, PayloadAction<EditorActionAddBlock>> = (state, action) => {
  try {
    if ( !state ) throw Error('state is not defined!');
    if ( !action ) throw Error('action is not defined!');

    const blockToUpdateIndex = state?.editorBlocks?.findIndex(block => block?.id === action?.payload?.block?.id);
    if ( blockToUpdateIndex > -1 ) return;

    const newBlock = action?.payload?.block;
    if ( !newBlock ) throw Error('newBlock: editorBlock is not defined!');

    state?.editorBlocks?.splice( action?.payload?.index + 1, 0, newBlock );
  } catch (error) {
    console.log('addBlockFunc', error);
    throw error;
  }
};

export const updateBlockHtmlFunc: CaseReducer<EditorBlockState, PayloadAction<EditorActionUpdateBlockHtml>> = (state, action) => {
    try {
        if ( !state ) throw Error('state is not defined!');
        if ( !action ) throw Error('action is not defined!');

        const { id, questionId } = action?.payload;

        updateQuestionParagraphContent( state, action, id, questionId, );
    } catch (error) {
        console.log('updateBlockHtmlFunc', error);
        throw error;
    }
};

function updateQuestionParagraphContent(state: EditorBlockState, action: PayloadAction<EditorActionUpdateBlockHtml>, id: string, questionId: string ){
    try {
        if (!id) throw Error('id is not defined!');
        if (!questionId) throw Error('questionId is not defined!');
        if ( !( questionId && id && ( questionId === id )) ) return;

        const blockToUpdateIndex = state?.editorBlocks?.findIndex( block => block?.id === action?.payload?.questionId );
        if ( blockToUpdateIndex === -1 ) return;

        const blockToUpdate = state?.editorBlocks?.find( block => block?.id === action?.payload?.questionId ) as unknown as (IParagraphBlock | IMultipleChoiceParagraphBlock);
        blockToUpdate!.content = action?.payload?.html;

        state?.editorBlocks?.splice( blockToUpdateIndex, 1, blockToUpdate! );
    } catch (error) {
        console.log('updateQuestionParagraphContent', error);
        throw error;
    }
};

export const updateBlockTagFunc: CaseReducer<EditorBlockState, PayloadAction<EditorActionUpdateBlockTag>> = (state, action) => {
    try {
        if ( !state ) throw Error('state is not defined!');
        if ( !action ) throw Error('action is not defined!');

        const blockToUpdateIndex = state?.editorBlocks?.findIndex( block => block?.id === action?.payload?.id );
        if ( blockToUpdateIndex === -1 ) return;

        // const newBlock = action.payload.editorBlock;
        // const tag = action.payload.tag
        // state.editorBlocks.splice( blockToUpdateIndex, 1, { ...newBlock, tag } );
    } catch (error) {
        console.log('updateBlockTagFunc', error);
        throw error;
    }
};

export const deleteBlockFunc: CaseReducer<EditorBlockState, PayloadAction<EditorActionDeleteBlock>> = (state, action) => {
    try {
        if ( !state ) throw Error('state is not defined!');
        if ( !action ) throw Error('action is not defined!');

        const blockToUpdateIndex = state?.editorBlocks?.findIndex( block => block?.id === action?.payload?.id );
        if ( blockToUpdateIndex === - 1 ) return;

        state?.editorBlocks?.splice( blockToUpdateIndex, 1 );
    } catch (error) {
        console.log('deleteBlockFunc', error);
        throw error;
    }
};