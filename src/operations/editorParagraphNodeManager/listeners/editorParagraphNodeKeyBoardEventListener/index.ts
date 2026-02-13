import type EditorParagraphNodeManager from "../..";
import type { IMessageData } from "../../../../types";
import type EditorCursorPositionManager from "../../../editorCursorPositionManager";
import { getNodeIdByNodeName } from "../../../../helpers/nodeTraversal";
import { KeyBoardEventEnum, WsMessageEnum } from "../../../../enums";
import EditorWebSocketManager from "../../../editorWebSocketManager";
import { multipleChoiceParagraphNodeProps } from "../../../../testHelpers/selectionControlTestHelpers";


export default class EditorParagraphNodeKeyBoardEventListener {
    private author: string;
    private editor: HTMLElement;
    private paragraphNodeManager: EditorParagraphNodeManager;
    private cursorManager: EditorCursorPositionManager;
    private webSocketManager: EditorWebSocketManager;

    constructor(
        author: string,
        editor: HTMLElement,
        paragraphNodeManager: EditorParagraphNodeManager,
        cursorManager: EditorCursorPositionManager, 
        webSocketManager: EditorWebSocketManager
    ) {
        this.author = author;
        this.editor = editor;
        this.paragraphNodeManager = paragraphNodeManager;
        this.cursorManager = cursorManager;
        this.webSocketManager = webSocketManager;
    }


    addNewParagraphNode() {
        try {
            this.editor.addEventListener(KeyBoardEventEnum.KeyDownEvent, (kb: KeyboardEvent) => {
                if ( !KeyboardEvent ) throw Error('handleKeyUpKeyBoardEventListener: KeyboardEvent not set.');
                if (( kb?.key === KeyBoardEventEnum.EnterKey ) ||
                 ( kb?.location === 3 && kb.key === KeyBoardEventEnum.EnterKey ) ) {

                    kb.preventDefault();
                    kb.stopPropagation();  
                    kb.stopImmediatePropagation(); 

                    //  const { paragraphNode } = this.initKeyboardEvent();

                    // this.handleNewParagraphNodeOnKeyBoardEvent(kb, paragraphNode);

                    const messageData: IMessageData = {
                        messageId: WsMessageEnum.AddNewMultipleChoiceParagraphNode,
                        multipleChoiceParagraphNodeProps
                    };

                    this.webSocketManager.send( JSON.stringify( messageData ) );
                }
            });
        } catch (error) {
            console.log('handleKeyDownKeyBoardEventListener', error)
            throw error;
        }
    }


    removeParagraphNode() {
        try {
            this.editor.addEventListener(KeyBoardEventEnum.KeyDownEvent, (kb: KeyboardEvent) => {
                if ( !KeyboardEvent ) throw Error('handleKeyUpKeyBoardEventListener: KeyboardEvent not set.');
                if (( (kb?.key !== KeyBoardEventEnum.BackspaceKey) && kb.repeat ) ||
                   ( (kb?.key !== KeyBoardEventEnum.BackspaceKey || 
                    kb?.code !== KeyBoardEventEnum.BackspaceKey) && kb.repeat ) ) {

                    kb.preventDefault();
                    kb.stopPropagation();  
                    kb.stopImmediatePropagation(); 

                    const { paragraphNode } = this.initKeyboardEvent();

                    this.handleNodeRemovalOnKeyBoardEvent(kb, paragraphNode);
                }          
            });
        } catch (error) {
            console.log('handleKeyDownKeyBoardEventListener', error)
            throw error;
        }
    }


    private initKeyboardEvent() {
        try {
            const selection = this.cursorManager.cursorSelection.getCursorSelection();
            if ( !selection ) throw Error('initKeyboardEvent: selectionData is not defined!');

            const paragraphNode = document.getElementById(getNodeIdByNodeName(selection.anchorNode!, 'P')!)!
            if ( !paragraphNode ) throw Error(`initKeyboardEvent: getFocusedNodeElements. paragraphNode not set`);
                
            paragraphNode.normalize();

            const selectionData = this.cursorManager.cursorSelection.handleSelectionEvents();
            if ( !selectionData ) throw Error('initKeyboardEvent: selectionData is not defined!');

            const range = this.cursorManager.cursorSelection.getCursorSelectionRange();
            if ( !range ) throw Error('initKeyboardEvent: range is not defined!');

            return {

                selection, paragraphNode, selectionData, range
            }
        } catch (error) {
            console.log('initKeyboardEvent', error);
            throw error;
        }
    }

     
    private handleNewParagraphNodeOnKeyBoardEvent( kb: KeyboardEvent, paragraphNode: HTMLElement  ) {
        try {
            if ( kb?.key !== KeyBoardEventEnum.EnterKey ) return;
            if ( kb?.location === 3 && kb.key !== KeyBoardEventEnum.EnterKey ) return;
          
            const SelectionCursorMessageData = {
                messageId: WsMessageEnum.SelectionMouseClickCursorControl,
                nodeCountToRemove: 0
            };

            this.webSocketManager.send(JSON.stringify(SelectionCursorMessageData));

            const newParagraphNodeEventMessageData: IMessageData = {
                messageId: WsMessageEnum.AddParagraphNode,
                author: this.author,
                paragraphNodeId: crypto.randomUUID(),
                currentParagraphNodeId: paragraphNode?.id 
            };

            this.webSocketManager.send(JSON.stringify(newParagraphNodeEventMessageData));

            this.paragraphNodeManager
                .generateParagraphNode(this.editor, newParagraphNodeEventMessageData);

        } catch (error) {
            console.log('handleKeyDownTextInput', error)
            throw error;
        }
    }


    private handleNodeRemovalOnKeyBoardEvent( kb: KeyboardEvent, paragraphNode: HTMLElement ) {
        try {
            if ( (kb?.key !== KeyBoardEventEnum.BackspaceKey) && kb.repeat ) return;
            if ( (kb?.key !== KeyBoardEventEnum.BackspaceKey || kb?.code !== KeyBoardEventEnum.BackspaceKey) && kb.repeat ) return;
        
            let range = this.cursorManager?.cursorSelection.getCursorSelectionRange()!;

            if ( range?.startOffset === 0 && paragraphNode ) {

                const keydownKeyboardEventMessageData: IMessageData = {
                    messageId: WsMessageEnum.RemoveParagraphNode,
                    author: this.author,
                    paragraphNodeId: paragraphNode?.id, 
                    prevSiblingNodeId: paragraphNode?.previousElementSibling?.id,
                    offSet: this.cursorManager!.cursorCaret.cursorPosition!.caretOffset! // range.startOffset?? check
                };

                const isSuccessfulUpdate = this.paragraphNodeManager
                    .removeParagraphNode(this.editor, keydownKeyboardEventMessageData);

                if ( isSuccessfulUpdate ) {

                    this.webSocketManager.send(JSON.stringify(keydownKeyboardEventMessageData));

                }
        
            }
        } catch (error) {
            console.log('handleNodeRemoval', error);
            throw error;
        }
    }

}