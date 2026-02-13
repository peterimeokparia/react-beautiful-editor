import type { EditorBlockState, IMultipleChoice, IMultipleChoiceParagraphBlock } from "../../../../../../types";
import type { EditorMultipleChoiceActionAddOptionBlock, EditorMultipleChoiceActionUpdateBlock, 
    EditorMultipleChoiceActionUpdateOptionBlockHtml, EditorMultipleChoiceActionDeleteOptionBlock } from "../../actions/multipleChoiceBlock";
import type { CaseReducer, PayloadAction, WritableDraft } from "@reduxjs/toolkit";


export const addMultipleChoiceOptionBlockFunc: CaseReducer<EditorBlockState, PayloadAction<(EditorMultipleChoiceActionAddOptionBlock)>> = (state, action) => {
    try {
        if ( !state ) throw Error('state is not defined!');
        if ( !action ) throw Error('action is not defined!');

        const payload = action?.payload as unknown as EditorMultipleChoiceActionAddOptionBlock;
        if ( !payload ) throw Error('payload is not defined!');
        
        const multipleChoiceParagraphBlockStateValue = state?.editorBlocks as unknown as IMultipleChoiceParagraphBlock[];
        const blockToUpdateIndex = multipleChoiceParagraphBlockStateValue?.findIndex( block => block?.id === payload?.questionId );
        if ( blockToUpdateIndex === -1 ) return;
        
        let blockToUpdate = multipleChoiceParagraphBlockStateValue?.find( block  => block?.id === payload?.questionId );
        if ( !blockToUpdate ) return;

        let shallowCopy = [ ...blockToUpdate?.choices ];
        shallowCopy.splice(payload?.index, 0, payload?.choice);
     
        blockToUpdate = { ...blockToUpdate, choices: shallowCopy };
        state?.editorBlocks?.splice( blockToUpdateIndex, 1, blockToUpdate! );   
    } catch (error) {
        console.log('addMultipleChoiceOptionBlock', error);
        throw error;
    }
};

export const updateMultipleChoiceOptionBlockFunc: CaseReducer<EditorBlockState, PayloadAction<EditorMultipleChoiceActionUpdateBlock>> = (state, action) => {
    try {
        if ( !state ) throw Error('state is not defined!');
        if ( !action ) throw Error('action is not defined!');

        const payload = action?.payload as unknown as EditorMultipleChoiceActionUpdateBlock;
        const multipleChoiceParagraphBlockStateValue = state.editorBlocks as unknown as IMultipleChoiceParagraphBlock[];

        const selectedBlockId = payload?.questionId;
        const blockToUpdateIndex = multipleChoiceParagraphBlockStateValue?.findIndex( block => block?.id === selectedBlockId );
        
        let blockToUpdate = multipleChoiceParagraphBlockStateValue?.find( block => block?.id === selectedBlockId); 
        if ( blockToUpdateIndex === -1  || !blockToUpdate ) return;

        let tempChoices = [ ...blockToUpdate?.choices ];

        const checkedOption = tempChoices?.find(choice => choice?.id === payload?.id);
        if (!checkedOption) throw Error('checkedOption is not defined!');

        checkedOption.isChecked = payload?.choice?.isChecked;

        let selectedAnswerValue = tempChoices?.find(choice => choice?.id === payload?.id && choice?.isChecked);
        if ( selectedAnswerValue ) {
            updateAnswerValue(selectedAnswerValue, true, tempChoices);
        }
        
         let currentlySelectedAnswerValue = tempChoices?.find(choice => choice?.id !== payload?.id && choice?.isChecked);
        if ( currentlySelectedAnswerValue ) {
            updateAnswerValue(currentlySelectedAnswerValue, false, tempChoices);
        }
        
        blockToUpdate = { ...blockToUpdate,  choices: [...tempChoices] }!;

        const stateToUpdateIndex = multipleChoiceParagraphBlockStateValue.findIndex( block => block?.id === selectedBlockId );
        if ( stateToUpdateIndex === -1 ) return;

        state?.editorBlocks?.splice( stateToUpdateIndex, 1, blockToUpdate!);
    } catch (error) {
        console.log('updateMultipleChoiceOptionBlock', error);
        throw error;
    }
};

function updateAnswerValue( answerValue: IMultipleChoice | undefined, isChecked: boolean, tempChoices: IMultipleChoice[] ) {
    try {
        if ( !answerValue ) throw Error('answerValue is not defined!');
        if ( typeof isChecked !== 'boolean' ) throw Error('isChecked is not defined!');
        if ( !tempChoices ) throw Error('tempChoices is not defined!');

        answerValue = { ...answerValue!, 
            questionId: answerValue!.questionId!, 
            id: answerValue!.id!, 
            content: answerValue!.content!,
            isChecked
        };

        const indexOfCurrentlySelectedAnswer = tempChoices?.findIndex(choice => choice?.id === answerValue?.id)!
        if ( indexOfCurrentlySelectedAnswer > -1 ) {
            tempChoices?.splice( indexOfCurrentlySelectedAnswer, 1, answerValue);
        }
    } catch (error) {
        console.log('updateAnswerValue', error);
        throw error;
    }
};

export const updateMultipleChoiceOptionBlockHtmlFunc: CaseReducer<EditorBlockState, PayloadAction<EditorMultipleChoiceActionUpdateOptionBlockHtml>> = (state, action) => {
    try {
        if ( !state ) throw Error('state is not defined!');
        if ( !action ) throw Error('action is not defined!');

        const { id, questionId } = action?.payload;
        updateMultipleChoiceOptionParagraphContent( id, questionId, state, action );
    } catch (error) {
        console.log('updateBlockHtml', error);
        throw error;
    }
}; 

function updateMultipleChoiceOptionParagraphContent(id: string, questionId: string, state: WritableDraft<EditorBlockState>, action: { payload: EditorMultipleChoiceActionUpdateOptionBlockHtml; type: string;}) {
    try {
        if (!id) throw Error('id is not defined!');
        if (!questionId) throw Error('questionId is not defined!');
        if ( !(questionId && id && ( questionId !== id )) ) return;

        const parentBlockIndex = state?.editorBlocks?.findIndex( block => block?.id === action?.payload?.questionId );
        if ( parentBlockIndex === -1 ) return;

        let parentBlock = state?.editorBlocks?.find( block => block?.id === action?.payload?.questionId ) as unknown as IMultipleChoiceParagraphBlock; 
        if ( !parentBlock ) return;

        const choiceToUpdate = parentBlock?.choices?.find(choice => choice?.id === id);
        choiceToUpdate!.content = action?.payload?.html!

        state?.editorBlocks?.splice( parentBlockIndex, 1, parentBlock! );
    } catch (error) {
        console.log('updateMultipleChoiceOption', error);
        throw error;
    }
};

export const deleteMultipleChoiceOptionBlockFunc: CaseReducer<EditorBlockState, PayloadAction<EditorMultipleChoiceActionDeleteOptionBlock>> = (state, action) => {
    try {
        if ( !state ) throw Error('state is not defined!');
        if ( !action ) throw Error('action is not defined!');

        const selectedBlockId = action?.payload?.questionId!;
        const blockToUpdateIndex = state?.editorBlocks?.findIndex( block => block?.id === action?.payload?.id );
        if ( blockToUpdateIndex === -1 ) return;

        let blockToUpdate = state?.editorBlocks?.find( block => block?.id === selectedBlockId) as unknown as WritableDraft<IMultipleChoiceParagraphBlock>; 
        if ( !blockToUpdate ) return;

        let optionToUpdate = blockToUpdate?.choices?.findIndex( option => option?.id === action?.payload?.id )!;
        if ( !optionToUpdate ) return;
        
        blockToUpdate?.choices?.splice( optionToUpdate, 1 );

        state?.editorBlocks?.splice( blockToUpdateIndex, 1, blockToUpdate );
    } catch (error) {
        console.log('deleteMultipleChoiceOptionBlock', error);
        throw error;
    }
};
