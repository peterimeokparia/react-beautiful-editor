import type EditorParagraphNodeManager from "../..";
import type { IMessageData } from "../../../../types";
import type EditorCursorPositionManager from "../../../editorCursorPositionManager";
import { WsMessageEnum } from "../../../../enums";
import { buildParagraphCollection } from "../helpers";
import { getNodeIdByNodeName } from "../../../../helpers/nodeTraversal";
import EditorWebSocketManager from "../../../editorWebSocketManager";


export default class EditorParagraphNodeMouseEventListener {
    private author: string;
    private paragraphNodeManager: EditorParagraphNodeManager;
    private cursorManager: EditorCursorPositionManager;
    private handleCursor: (clickData: IMessageData) => void;
    // private webSocketManager: EditorWebSocketManager;

    constructor(
        author: string,
        paragraphNodeManager: EditorParagraphNodeManager,
        cursorManager: EditorCursorPositionManager, 
        clickDataFunc: (clickData: IMessageData) => void,
        // webSocketManager: EditorWebSocketManager
    ) {
        this.author = author;
        this.paragraphNodeManager = paragraphNodeManager;
        this.cursorManager = cursorManager;
        this.handleCursor = clickDataFunc;
        // this.webSocketManager = webSocketManager;
    } 

    handleClickEvent(mouseEvent: React.MouseEvent<HTMLElement>) {
        try {
            if ( !mouseEvent ) throw Error('handleClickEvent: MouseEvent not set.');
                mouseEvent.preventDefault();
                mouseEvent.stopPropagation();  
              
                const selection = this.cursorManager.cursorSelection.getCursorSelection();
                if ( !selection ) throw Error('handleClickEvent: selectionData is not defined!');

                let selectionData = this.cursorManager.cursorSelection.handleSelectionEvents();
                if ( !selectionData ) throw Error('handleClickEvent: selectionData is not set!');

                const range = this.cursorManager.cursorSelection.getCursorSelectionRange();
                if ( !range ) throw Error('handleClickEvent: range is not set!');

                selectionData = { ...selectionData, startOffset: range?.startOffset!, endOffset: range?.endOffset! };

                this.cursorManager.cursorSelection.focusedElementId = getNodeIdByNodeName(selection?.anchorNode!, (selection?.anchorNode?.parentNode?.nodeName));
                           
                let focusedNodeId = this.cursorManager.cursorSelection.focusedElementId;
                let serializedSelectionData = { ...this.cursorManager.cursorSelection.serializedSelectionData, startOffset: range?.startOffset!, endOffset: range?.endOffset! }

                const paragraphCollection = buildParagraphCollection(selection, range);

                if ( !paragraphCollection || paragraphCollection?.length === 0 ) throw Error('paragraphCollection not defined!');

                this.cursorManager.cursorCaret.cursorPosition!.caretOffset = range.endOffset!;
                this.cursorManager.cursorCaret.cursorPosition = { node: null, caretOffset: range.endOffset!, caretPositionMovementSourceTruth: range.endOffset!! };

                this.cursorManager.cursorSelection.serializedSelectionDataValue = {
                    startOffset: range?.startOffset, 
                    endOffset: range?.endOffset,
                    startPath: (selectionData.startPath!)! as unknown as number[],
                    endPath: (selectionData!.endPath!)! as unknown as number[]
                }!;

                paragraphCollection.forEach(paragraphNodeId => {

                    this.cursorManager.cursorSelection.paragraphElementId = paragraphNodeId;

                    // const paragraph = document.getElementById( paragraphNodeId )!;
                    ///this.handleZeroWidthIndex( paragraph ); DELETE --- not yet!

                    const clickNodesEventMessageData: IMessageData = { 
                        ...selectionData,
                        messageId: WsMessageEnum.MouseClickCursorMovement,
                        author: this.author,
                        startOffset: range?.startOffset,
                        endOffset: range?.endOffset,
                        paragraphNodeId,
                        focusedNodeId,
                        paragraphCollection,
                        serializedSelectionData,
                        cursorManagerCursorPositionNode: null,
                        cursorManagerCursorPositionCaretOffset: range?.endOffset,
                        cursorManager: this.cursorManager
                    };

                    
                    if ( selection?.toString()?.length >= 1  ) {

                        return;   
                    }

                    if ( clickNodesEventMessageData ) {

                        this.handleCursor( clickNodesEventMessageData );
                    }

                    const isSuccessfulUpdate = this.paragraphNodeManager.handleClickWithinParagraph(clickNodesEventMessageData);

                        if (isSuccessfulUpdate) {

                            // this.webSocketManager.send(JSON.stringify(clickNodesEventMessageData)); 
                        }
                    });
        } catch (error) {
            console.log('handleClickEvent', error)
            throw error;
        }
    }

    private getCurrentCursorPosition(x: number, y: number) {
        try {  
            if (typeof x !== 'number' || typeof y !== 'number') return;       

            let offSet = { startOffset: 0 , endOffset: 0 };

            if (document.caretPositionFromPoint) {
                const result = document.caretPositionFromPoint(x, y);
                if ( result ) {

                    offSet.startOffset = result.offset!;
                    offSet.endOffset = result.offset;
                }
            }
            // Fallback for Safari/older browsers
            else if (document.caretRangeFromPoint) {
                const result = document.caretRangeFromPoint(x, y);
                if ( result ) {

                    offSet.startOffset = result.startOffset!;
                    offSet.endOffset = result.endOffset;
                }
            }
            return offSet;
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }

    private handleZeroWidthIndex( paragraph: HTMLElement | Node ) {
        try {
            if (!paragraph) throw Error('paragraph is not defined!');
            if ( paragraph && paragraph!.textContent?.indexOf(`\u200B`) !== -1 ) {
                const zeroWidthSpaceRegex = /\u200B/g;
                paragraph!.textContent = paragraph!.textContent!.replace(zeroWidthSpaceRegex, "");
            }
        } catch (error) {
            console.log('error: handleZeroWidthIndex', error);
            throw error;
        }
    }

}