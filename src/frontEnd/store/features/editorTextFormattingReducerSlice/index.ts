import type { PayloadAction } from "@reduxjs/toolkit";
import type { FormattingType, ISelectionData } from "../../../../types";
import type { EditorActionAddFormatting, EditorActionLoadSelectionData, EditorActionRemoveFormatting } from "./actions";
import { createSlice } from "@reduxjs/toolkit";
import EditorSelectionNodeDecoratorManager from "../../../../operations/editorSelectionNodeDecoratorManager";
import EditorCursorPositionManager from "../../../../operations/editorCursorPositionManager";

export interface IInitialState {
    format?: { type: FormattingType, selectionData: string },
    selectionData?: string[];
    // onLoading?: boolean,
    // onError?: any
};

export const initialState: IInitialState = {
  format: {
    type: 'highlight', selectionData: ""
  }, 
  selectionData: [""],
//   onLoading: false,
//   onError: null
};

const editorTextFormattingReducerSlice = createSlice({
    name: 'textFormatting', 
    initialState, 
    reducers: {
        loadSelectionData: ( state, action: PayloadAction<EditorActionLoadSelectionData> ) => {
            alert('loadSelectionData')
            const selectionData = action?.payload?.selectionData!;
            if ( selectionData ) {
                console.log('selectionData payload', selectionData, state)
                state!.selectionData!.push( selectionData );
                state.format!.selectionData = selectionData;
            }
        },
        addFormat: ( state, action: PayloadAction<EditorActionAddFormatting> ) => {
            alert('addFormat')
            const formatTag = action?.payload?.formattingData;
            if ( formatTag && state?.selectionData ) {
                console.log('addFormat formatTag state.selectionData', state.selectionData, formatTag)

                const nodeManager = new EditorSelectionNodeDecoratorManager( new EditorCursorPositionManager() );

                const selectionMessageData = JSON.parse( state?.selectionData[0]! );

                if ( selectionMessageData ) {

                    let temp = selectionMessageData as unknown as ISelectionData;

                    nodeManager.handleClassListOnDecoratedNodesWithinParagraph( temp );
                }
            }
            // const blockToUpdateIndex = state.editorBlocks.findIndex(block => block.id === action.payload?.editorBlock?.block?.id)
            // if ( blockToUpdateIndex > -1 ) return;
            // const newBlock = action.payload.editorBlock.block;
            // state.editorBlocks.splice( action.payload.editorBlock.index + 1, 0, newBlock );
        },
        addMultipleChoiceOptionBlock: ( _state, _action: PayloadAction<EditorActionAddFormatting > ) => { 
            // const payload = action?.payload as unknown as EditorMultipleChoiceActionAddOptionBlock;
            // const multipleChoiceParagraphBlockStateValue = state.editorBlocks as unknown as MultipleChoiceParagraphBlock[];

            // const blockToUpdateIndex = multipleChoiceParagraphBlockStateValue.findIndex( block => block.id === payload?.optionBlock?.questionId );
            // if ( blockToUpdateIndex === -1 ) return;

            // let blockToUpdate = multipleChoiceParagraphBlockStateValue.find( block  => block.id === payload?.optionBlock?.questionId );
            // if ( !blockToUpdate ) return;
            
            // let choices = [ ...blockToUpdate?.choices ];

            // choices?.splice( payload?.optionBlock?.optionBlock?.index! + 1, 0, payload?.optionBlock?.optionBlock?.choices![0])

            // blockToUpdate = { ...blockToUpdate, choices };

            // state.editorBlocks.splice( blockToUpdateIndex, 1, blockToUpdate! ); 
        }, 
        updateBlockHtml: ( _state, _action: PayloadAction<EditorActionRemoveFormatting> ) => {   
            // const blockToUpdateIndex = state.editorBlocks.findIndex( block => block?.id === action.payload.editorBlock?.id );
            // if ( blockToUpdateIndex === -1 ) return;

            // const blockToUpdate = state.editorBlocks.find( block => block?.id === action.payload.editorBlock?.id ); 
            // blockToUpdate!.content = action.payload.editorBlock?.html;

            // state.editorBlocks.splice( blockToUpdateIndex, 1, blockToUpdate! );        
        },   
        updateMultipleChoiceOptionBlockHtml: ( _state, _action: PayloadAction<EditorActionRemoveFormatting> ) => {   
            // const payload = action?.payload as unknown as EditorMultipleChoiceActionUpdateOptionBlockHtml;
            // const multipleChoiceParagraphBlockStateValue = state.editorBlocks as unknown as MultipleChoiceParagraphBlock[];

            // const blockToUpdateIndex = multipleChoiceParagraphBlockStateValue.findIndex( block => block?.choices?.find(choice => choice?.id === payload?.editorBlock?.id ) );
            // if ( blockToUpdateIndex === -1 ) return;

            // const blockToUpdate = multipleChoiceParagraphBlockStateValue.find( block => block?.choices?.find(choice => choice?.id === payload?.editorBlock?.id )  ) as unknown as WritableDraft<MultipleChoiceParagraphBlock>; 
            // if ( !blockToUpdate ) return;

            // const choiceToUpdateIndex = blockToUpdate?.choices?.findIndex(choice => choice.id ===  payload?.editorBlock?.id );
            // if ( choiceToUpdateIndex === -1 ) return;

            // const choiceToUpdate = blockToUpdate?.choices?.find(choice => choice.id ===  payload?.editorBlock?.id );
            // if ( !choiceToUpdate ) return;

            // choiceToUpdate!.content = payload?.editorBlock?.html;

            // state.editorBlocks.splice( blockToUpdateIndex, 1, blockToUpdate );
        },
        updateMultipleChoiceOptionBlock: ( _state, _action: PayloadAction<EditorActionRemoveFormatting> ) => { 
            // try {
            //     const payload = action?.payload as unknown as EditorMultipleChoiceActionAddOptionBlock;
            //     const multipleChoiceParagraphBlockStateValue = state.editorBlocks as unknown as MultipleChoiceParagraphBlock[];

            //     const selectedBlockId = payload?.optionBlock?.questionId;
            //     const blockToUpdateIndex = multipleChoiceParagraphBlockStateValue.findIndex( block => block?.id === selectedBlockId );
                
            //     let blockToUpdate = multipleChoiceParagraphBlockStateValue.find( block => block?.id === selectedBlockId); 
            //     if ( blockToUpdateIndex === -1  || !blockToUpdate ) return;

            //     let currentlySelectedAnswerValue = payload.optionBlock?.optionBlock
            //         .choices?.find(choice => choice.isCorrect);   

            //     currentlySelectedAnswerValue = { 
            //         ...currentlySelectedAnswerValue, 
            //         questionId: currentlySelectedAnswerValue!.questionId!, 
            //         id: currentlySelectedAnswerValue!.id!, 
            //         content: currentlySelectedAnswerValue!.content!,
            //         isCorrect: false 
            //     }; 

            //     let newSelectedAnswerValue = payload.optionBlock?.
            //         optionBlock?.choices?.find(choice => choice.id === payload?.optionBlock?.id);   

            //     newSelectedAnswerValue = { 
            //         ...newSelectedAnswerValue, 
            //         questionId: newSelectedAnswerValue!.questionId!, 
            //         id: newSelectedAnswerValue!.id!, 
            //         content: newSelectedAnswerValue!.content!,
            //         isCorrect: !currentlySelectedAnswerValue?.isCorrect 
            //     }; 

            //     const choices = payload.optionBlock?.optionBlock?.choices;

            //     let tempChoices = [ ...choices! ];

            //     const indexOfCurrentlySelectedAnswer = choices?.findIndex(choice => choice?.id === currentlySelectedAnswerValue?.id)!
            //     if ( indexOfCurrentlySelectedAnswer > -1 ) {
            //         tempChoices?.splice( indexOfCurrentlySelectedAnswer, 1); 
            //         tempChoices?.splice( indexOfCurrentlySelectedAnswer, 0, currentlySelectedAnswerValue);
            //     } 

            //     const indexOfNewSelectedAnswer = choices?.findIndex(choice => choice?.id === newSelectedAnswerValue?.id)!
            //     if ( indexOfNewSelectedAnswer > -1 ) {
            //         tempChoices?.splice( indexOfNewSelectedAnswer, 1);
            //         tempChoices?.splice( indexOfNewSelectedAnswer, 0, newSelectedAnswerValue);
            //     } 

            //     blockToUpdate = { ...blockToUpdate,  choices: [...tempChoices] }!;

            //     const stateToUpdateIndex = multipleChoiceParagraphBlockStateValue.findIndex( block => block.id === selectedBlockId );
            //     if ( stateToUpdateIndex === -1 ) return;

            //     state.editorBlocks.splice( stateToUpdateIndex, 1, blockToUpdate!);
            // } catch (error) {
            //     console.log('trace', error)
            // }
        } 
    },
    extraReducers: (_builder) => {

    }
});

export const editorTextFormattingFormatSelector = ( state: {  editorTextFormat: IInitialState  } ) => state?.editorTextFormat.format
export const editorTextFormattingReducer = editorTextFormattingReducerSlice.reducer;
export const editorTextFormattingSelector = ( state: { editorTextFormat: IInitialState  } ) => state?.editorTextFormat;
export const { addFormat, loadSelectionData } = editorTextFormattingReducerSlice.actions;

export default editorTextFormattingReducerSlice;

