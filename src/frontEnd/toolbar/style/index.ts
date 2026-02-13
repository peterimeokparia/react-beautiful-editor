import type EditorSelectionNodeDecoratorManager from "../../../operations/editorSelectionNodeDecoratorManager";
import type { FormattingType, IMessageData } from "../../../types";

export function addFormatTag( command: FormattingType, selectionData?: IMessageData, decoratorNode?: EditorSelectionNodeDecoratorManager ){
    try {
        if ( !command ) throw Error('command is not defined!');
        if ( !selectionData ) throw Error('selectionData is not defined!');
        if ( !decoratorNode ) throw Error('decoratorNode is not defined!');
        
        decoratorNode.handleClassListOnDecoratedNodesWithinParagraph( { ...selectionData, command } );
    } catch (error) {
        console.log('addFormatTag', error);
        throw error;
    }
};

export function manageFormatTag( command: FormattingType, selectionData?: IMessageData, decoratorNode?: EditorSelectionNodeDecoratorManager ){
    try {
        if ( !command ) throw Error('command is not defined!');
        if ( !selectionData ) throw Error('selectionData is not defined!');
        if ( !decoratorNode ) throw Error('decoratorNode is not defined!');
        
        decoratorNode.handleClassListOnDecoratedNodesWithinParagraphRemoveNodeDecoration( { ...selectionData, command } );
    } catch (error) {
        console.log('addFormatTag', error);
        throw error;
    }
};