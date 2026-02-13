
import type EditorCursorPositionManager from "../../../editorCursorPositionManager";
import type EditorTextEditManager from "../../../editorTextEditManager";
import type EditorWebSocketManager from "../../../editorWebSocketManager";
import type { ICurrentAuthorEditorState, IMessageData } from "../../../../types";
import { InputEventEnum, WsMessageEnum } from "../../../../enums";
import { getNodeIdByNodeName } from "../../../../helpers/nodeTraversal";


export default class EditorParagraphNodeInputEventListener {
    private author: string;
    private editor: HTMLElement;
    private textEditsManager: EditorTextEditManager;
    private cursorManager: EditorCursorPositionManager;
    private webSocketManager: EditorWebSocketManager;

    constructor(
        author: string,
        editor: HTMLElement,
        textEditTracker: EditorTextEditManager,
        cursorManager: EditorCursorPositionManager, 
        webSocketManager: EditorWebSocketManager
    ) {
        this.author = author;
        this.editor = editor;
        this.cursorManager = cursorManager;
        this.webSocketManager = webSocketManager;
        this.textEditsManager = textEditTracker;
    }


    async handleTextInput() {
        try {
            this.editor.addEventListener( InputEventEnum.InputEvent, (inputEvent: Event) => {
                if ( !inputEvent ) throw Error('handleInputEventListener: InputEvent not set.');
                inputEvent.preventDefault();
                inputEvent.stopPropagation();  
                inputEvent.stopImmediatePropagation(); 
    
                const selection = this.cursorManager.cursorSelection.getCursorSelection();
                if ( !selection ) throw Error('handleInputEventListener: selectionData is not defined!');

                const paragraphNode = document.getElementById(getNodeIdByNodeName(selection?.anchorNode!, 'P')!);
                if ( !paragraphNode ) throw Error(`handleInputEventListener: getFocusedNodeElements. paragraphNode not set`);

                const selectionData = this.cursorManager.cursorSelection.handleSelectionEvents();
                if ( !selectionData ) throw Error('initKeyboardEvent: selectionData is not defined!');

                const range = selection.getRangeAt(0);
                if ( !range ) throw Error('range is not defined!');

                paragraphNode.normalize();

                let startOffset = selectionData.startOffset!;
                let endOffset = selectionData.endOffset!;

                let focusedNodeId = this.cursorManager.cursorSelection.focusedElementId;
                let paragraphNodeId = this.cursorManager.cursorSelection.paragraphElementId;

                this.cursorManager!.cursorCaret.cursorPosition!.caretOffset! = selectionData.endOffset;
                this.cursorManager!.cursorCaret.cursorPosition!.caretPositionMovementSourceTruth! = selectionData.endOffset;

                const updatedTextEvent: IMessageData = { 
                    messageId: WsMessageEnum.ContentInput,
                    author: this.author,
                    paragraphNodeId,
                    focusedNodeId,
                    startOffset,
                    endOffset,
                    keyPressed: (inputEvent as unknown as InputEvent)!.data!,
                    serializedSelectionData: { ...selectionData, startOffset: selectionData?.startOffset -1, endOffset: selectionData?.endOffset -1 },
                    cursorManager: this.cursorManager
                };

                if ( updatedTextEvent ) {

                    this.webSocketManager.send(JSON.stringify(updatedTextEvent));

                }

            });

        } catch (error) {
            console.log('handleKeyDownKeyBoardEventListener', error)
            throw error;
        }
    }


    async trackEditsByAuthor() {
        try {
            this.editor.addEventListener(InputEventEnum.InputEvent, async (inputEvent: Event) => {
                if ( !inputEvent ) throw Error('handleInputEventListener: InputEvent not set.');
                inputEvent.preventDefault();
                inputEvent.stopPropagation();  
                inputEvent.stopImmediatePropagation(); 

                const selection = this.cursorManager.cursorSelection.getCursorSelection();
                if ( !selection ) throw Error('handleInputEventListener: selectionData is not defined!');

                const range = selection.getRangeAt(0);
                if ( !range ) throw Error('range is not defined!');

                const paragraphNode = document.getElementById(getNodeIdByNodeName(selection?.anchorNode!, 'P')!);
                if ( !paragraphNode ) throw Error(`handleInputEventListener: getFocusedNodeElements. paragraphNode not set`);
            
                paragraphNode.normalize();

                if ( !this.textEditsManager.isEditOperation( range, paragraphNode, this.cursorManager ) ) return;

                const savedEditorState = this.textEditsManager.checkForSavedEditState( paragraphNode?.id )!; 

                if ( savedEditorState ) {

                    const currentAuthorEditorState = savedEditorState.find( editState => editState?.author === this.author && editState.paragraphId === paragraphNode?.id )!;
                    const startOffset = this.textEditsManager.initialTextContent[0].offset!; // set in clickhandler
    
                    this.updateExistingTextEditCollection( currentAuthorEditorState, paragraphNode?.id, startOffset );

                    return;
                }

                const startOffset = this.textEditsManager.initialTextContent[0].offset!; // set in clickhandler

                this.addNewTextEditCollection( paragraphNode?.id, startOffset );            
            });

        } catch (error) {
            console.log('handleKeyDownKeyBoardEventListener', error)
            throw error;
        }
    }


    addNewTextEditCollection( paragraphNodeId: string, startOffset: number ) {
        try {
            if ( !paragraphNodeId ) throw Error('paragraphNodeId is not defined!');
            if ( !startOffset || typeof startOffset !== 'number'  ) throw Error('startOffset is not defined!');

            this.textEditsManager.addNewEditByAuthor( paragraphNodeId, startOffset );

            return;
        } catch (error) {
            console.log('addNewTextEditCollection', error);
            throw error;
        }
    }


    updateExistingTextEditCollection( currentAuthorEditorState: ICurrentAuthorEditorState, paragraphNodeId: string, startOffset: number ) {
        try {
            if ( !paragraphNodeId ) throw Error('paragraphNode is not defined');
            if ( !startOffset || typeof startOffset !== 'number'  ) throw Error('startOffset is not defined!');
            if ( !currentAuthorEditorState ) throw Error('currentAuthorEditorState is not defined!');;

            this.textEditsManager.updateExistingEditsByAuthor( currentAuthorEditorState, paragraphNodeId, startOffset );

            return;
        } catch (error) {
            console.log( 'updateExistingTextEditCollection', error );
            throw error;
        }
    }

    // move this from here...
    // handleChangeControlForCurrentAuthor() {
    //     try {
    //         this.editor.addEventListener(InputEventEnum.InputEvent, (inputEvent: Event) => {
    //             if ( !inputEvent ) throw Error('handleInputEventListener: InputEvent not set.');
    //             inputEvent.preventDefault();
    //             inputEvent.stopPropagation();  
    //             inputEvent.stopImmediatePropagation(); 

    //             const selection = this.cursorManager.getCursorSelection();
    //             if ( !selection ) throw Error('handleInputEventListener: selectionData is not defined!');

    //             const paragraphNode = document.getElementById(getNodeIdByNodeName(selection?.anchorNode!, 'P')!);
    //             if ( !paragraphNode ) throw Error(`handleInputEventListener: getFocusedNodeElements. paragraphNode not set`);
            
    //             paragraphNode.normalize();

    //             const currentAuthorEdits = this.textEditsManager.editorCurrentAuthorEditorState.find(state => state?.author === this.author); // change

    //             if ( currentAuthorEdits ) {

    //                 currentAuthorEdits!.edits!.push({data: (inputEvent as unknown as InputEvent).data!, offSet: this.cursorManager!.cursorPosition!.caretOffset!})!;
    //                 console.log( 'currentOffSetscurrentEdits', currentAuthorEdits!.edits )

    //             } else {
    //                 //
    //                 const edits = [{ data: (inputEvent as unknown as InputEvent).data!, offSet: this.cursorManager!.cursorPosition!.caretOffset! }];
    //                 const editorContentEditsTracker: ICurrentAuthorEditorState = {
    //                     author: this.author, 
    //                     previousAuthor: `IN PROGRESS`,
    //                     isCurrent: true,
    //                     paragraphId: paragraphNode?.id,
    //                     edits,
    //                     timeStamp: Date.now(), 
    //                 }

    //                 const editorContentEditsTrackerMessageData: IMessageData = {
    //                     messageId: WsMessageEnum.ApproveChangeControl,
    //                     paragraphNodeId: paragraphNode?.id,
    //                     author: this.author, 
    //                     editorContentEditsTracker      
    //                 };
                
    //                 this.textEditsManager.setEditorCurrentEdits( editorContentEditsTrackerMessageData );
    //             }

        
    //         });

    //     } catch (error) {
    //         console.log('handleKeyDownKeyBoardEventListener', error)
    //         throw error;
    //     }
    // }
     

}