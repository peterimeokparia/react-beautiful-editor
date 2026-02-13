import type { EditorBlockState } from "../../../../types";
import { fetchEditorBlockByBlockId, postEditorBlock, putEditorBlockByBlockId, deleteEditorBlockByBlockId } from "./thunks";
import { addBlockFunc, updateBlockHtmlFunc, updateBlockTagFunc, deleteBlockFunc } from "./reducerFunctions/editorBlock";
import { addMultipleChoiceOptionBlockFunc, updateMultipleChoiceOptionBlockHtmlFunc, updateMultipleChoiceOptionBlockFunc, 
    deleteMultipleChoiceOptionBlockFunc } from "./reducerFunctions/multipleChoiceBlock";
import { addFileUploadBlockFunc, deleteFileUploadBlockFunc, updateFileUploadBlockFunc } from "./reducerFunctions/fileUploadBlock";
import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "./state";


const editorReducerSlice = createSlice({
    name: 'editor', 
    initialState, 
    reducers: {    
        addBlock: addBlockFunc,
        updateBlockHtml: updateBlockHtmlFunc,  
        updateBlockTag: updateBlockTagFunc, 
        deleteBlock: deleteBlockFunc,
        addMultipleChoiceOptionBlock: addMultipleChoiceOptionBlockFunc,
        updateMultipleChoiceOptionBlockHtml: updateMultipleChoiceOptionBlockHtmlFunc,
        updateMultipleChoiceOptionBlock: updateMultipleChoiceOptionBlockFunc,  
        deleteMultipleChoiceOptionBlock: deleteMultipleChoiceOptionBlockFunc, 
        addFileUploadBlock: addFileUploadBlockFunc,
        updateFileUploadBlock: updateFileUploadBlockFunc,
        deleteFileUploadBlock: deleteFileUploadBlockFunc
    },
    extraReducers: (builder) => {
        builder.addCase(fetchEditorBlockByBlockId.pending, (state) => {
            state.onLoading = true;
            state.onError = null;
        }); 
        builder.addCase(fetchEditorBlockByBlockId.fulfilled, (state, action) => {
            state.editorBlock = action?.payload;
            state.onLoading = false;
            state.onError = null;
        }); 
        builder.addCase(fetchEditorBlockByBlockId.rejected, (state, action) => {
            state.onLoading = false;
            state.onError = action.error.message;;
        }); 

        builder.addCase(postEditorBlock.pending, (state) => {
            state.onLoading = true;
            state.onError = null;  
        });
        builder.addCase(postEditorBlock.fulfilled, (state, action) => {
            state.editorBlock = action.payload;
            state.onError = null;
        });
        builder.addCase(postEditorBlock.rejected, (state, action) => {
            state.onLoading = false;
            state.onError = action.error.message;
        });

        builder.addCase(putEditorBlockByBlockId.pending, (state) => {
            state.onLoading = true;
            state.onError = null;  
        });
        builder.addCase(putEditorBlockByBlockId.fulfilled, (state, action) => {
            state.editorBlock = action.payload;
            state.onLoading = false;
        });
        builder.addCase(putEditorBlockByBlockId.rejected, (state, action) => {
            state.onError = action.error.message;
            state.onLoading = false;
        });

        builder.addCase(deleteEditorBlockByBlockId.pending, (state) => {
            state.onLoading = true;
            state.onError = null;  
        });
        builder.addCase(deleteEditorBlockByBlockId.fulfilled, (state, action) => {
            state.editorBlock = action.payload;
            state.onLoading = false;
        });
        builder.addCase(deleteEditorBlockByBlockId.rejected, (state, action) => {
            state.onError = action.error.message;
            state.onLoading = false;
        });
    }
});


export const editorBlockSelector = ( state: {  editorBlock: EditorBlockState  } ) => state?.editorBlock;
export const editorBlockReducer = editorReducerSlice.reducer;
export const { addBlock, updateBlockHtml,  addMultipleChoiceOptionBlock, updateMultipleChoiceOptionBlock, 
    updateMultipleChoiceOptionBlockHtml, deleteBlock, deleteMultipleChoiceOptionBlock, 
    addFileUploadBlock, updateFileUploadBlock, deleteFileUploadBlock } = editorReducerSlice.actions;

export default editorReducerSlice;

