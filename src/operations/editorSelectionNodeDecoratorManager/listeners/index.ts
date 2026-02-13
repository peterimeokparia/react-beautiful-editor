import type { DecoratorHandlerProps, IMessageData, ISelectionData, SelectionProps } from "../../../types";
import type EditorWebSocketManager from "../../editorWebSocketManager";
import type EditorSelectionNodeDecoratorManager from "..";
import type EditorParagraphNodeManager from "../../editorParagraphNodeManager";
import { buildParagraphCollection } from "../../editorParagraphNodeManager/listeners/helpers";
import { EditorDecoratorNodeCommandEnum, WsMessageEnum } from "../../../enums"; 
import { getPathTo } from "../../../helpers/nodeTraversal";
import EditorCursorPositionManager from "../../editorCursorPositionManager";

export default class EditorSelectionNodeDecoratorEventListener {
    private author: string;
    private nodeManager: EditorSelectionNodeDecoratorManager;
    private paragraphNodeManager: EditorParagraphNodeManager;
    private cursorManager: EditorCursorPositionManager;
    private handleSelectionData: ( selectionData: IMessageData ) => void;
    // private webSocketManager: EditorWebSocketManager;

    constructor(
        author: string,
        nodeManager: EditorSelectionNodeDecoratorManager,
        paragraphNodeManager: EditorParagraphNodeManager,
        cursorManager: EditorCursorPositionManager,
        selectionDataFunc: ( selectionData: IMessageData) => void,
        // webSocketManager: EditorWebSocketManager
    ) {
        this.author = author;
        this.nodeManager = nodeManager;
        this.paragraphNodeManager = paragraphNodeManager;
        this.cursorManager = cursorManager;
        this.handleSelectionData = selectionDataFunc;
        // this.webSocketManager = webSocketManager
    }

    handleSelection(mouseEvent: React.MouseEvent<HTMLElement>) {
        try {
            if (!mouseEvent) throw Error('event is not defined!')
            if ( this.cursorManager!.cursorSelection!.selection!.toString()?.length === 0 ) return;

            const { paragraphCollection } = this.initHandleSelection()!;
            this.handleParagraphNode(
                this.handleSelectionData, 
                paragraphCollection, 
                this.handleSingleParagraphNodeSelection
            );
            this.handleParagraphNode(
                this.handleSelectionData, 
                paragraphCollection, 
                this.handleMultiParagraphNodeSelection
            );
        } catch (error) {
            console.log('handleKeyDownKeyBoardEventListener', error)
            throw error;
        }
    }

    private initHandleSelection() {
        try {
            const selection = this.cursorManager?.cursorSelection.getCursorSelection();
            const range = this.cursorManager?.cursorSelection.getCursorSelectionRange();
            const paragraphCollection = buildParagraphCollection(selection, range);
            const lastParagraphNodeInCollection = paragraphCollection.length - 1;
            const anchorNodeId = paragraphCollection[0];
            const focusNodeId = paragraphCollection[lastParagraphNodeInCollection];
            const anchorNode = document.getElementById(anchorNodeId);
            const focusNode =  document.getElementById(focusNodeId);

            const editorSelectionData =  {
                startPath: getPathTo(range.startContainer, anchorNode!),
                startOffset: range.startOffset,
                endPath: getPathTo(range.endContainer, focusNode!),
                endOffset: range.endOffset
            };

            return {
                selection, range, paragraphCollection, lastParagraphNodeInCollection, anchorNodeId, focusNodeId,
                anchorNode, focusNode, editorSelectionData,
                cursorManager: this.cursorManager, 
                paragraphNodeManager: this.paragraphNodeManager, 
                author: this.author, nodeManager: this.nodeManager, 
                buildSelectionMessageData: this.buildSelectionMessageData,
            };
        } catch (error) {
            console.log('initHandleSelection', error);
            throw error;
        }
    }

 
    private handleParagraphNode( 
        getSelection: ( selectionData: IMessageData ) => void, paragraphCollection: string[], 
        decoratorHandlerCallback: ( getSelection: ( selectionData: IMessageData ) => void, 
        paragraphNodeId: string, index: number | undefined, 
        collectionLength: number | undefined, ...args: DecoratorHandlerProps[] ) => void ) {
        try {
            paragraphCollection?.forEach((paragraphNodeId, index) => {

                const isMultiParagraphSelection = paragraphCollection?.length > 1;
                const initHandleSelectionProps = this.initHandleSelection()!;
                const props = {

                    isMultiParagraphSelection, 
                    ...initHandleSelectionProps
                };

                if ( decoratorHandlerCallback ) {

                    const collectionLength = paragraphCollection?.length -1;

                    decoratorHandlerCallback( getSelection, paragraphNodeId, index, collectionLength, props );
                }
            });
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }


    private handleSingleParagraphNodeSelection( 
        getSelectionNodeData: ( selectionData: IMessageData ) => void, 
        paragraphNodeId: string, 
        _index: number | undefined, 
        _collectionLength: number | undefined,  
        ...args: DecoratorHandlerProps[] 
    ) {
        try {
            // const { isMultiParagraphSelection, paragraphCollection, cursorManager, paragraphNodeManager, 
            //     webSocketMgr, author, editor, buildSelectionMessageData, nodeManager  } = args[0]; 
            const { isMultiParagraphSelection, paragraphCollection, cursorManager, paragraphNodeManager, 
                author, buildSelectionMessageData, nodeManager  } = args[0]; 

            if ( isMultiParagraphSelection ) return;

            const paragraphNode = document.getElementById( paragraphNodeId );
            if ( !paragraphNode ) throw Error('paragraphNode is not defined!')

            let selectionData = cursorManager.cursorSelection.handleSelectionEvents()!;   

            selectionData = { ...selectionData, startOffset: selectionData?.startOffset!, endOffset: selectionData?.endOffset! }!;  

            cursorManager.cursorSelection.serializedSelectionData! = selectionData!

            cursorManager.cursorSelection.serializedSelectionDataValue! = {
                ...cursorManager.cursorSelection.serializedSelectionDataValue!,
                startOffset: selectionData?.endOffset!,
                endOffset: selectionData?.endOffset! 
            };


            // come back to this
            // const clickMessageData = {
            //     messageId: WsMessageEnum.MouseClickCursorMovement,
            //     paragraphNodeId,
            //     startOffset: cursorManager?.cursorSelection?.serializedSelectionDataValue?.endOffset!,
            //     endOffset: cursorManager?.cursorSelection?.serializedSelectionDataValue?.endOffset!,
            //     serializedSelectionData: cursorManager?.cursorSelection?.serializedSelectionDataValue!,
            //     cursorManager: cursorManager
            // };

            // come back
            // const isSuccessfulClickUpdate = paragraphNodeManager!.handleClickWithinParagraph( editor, clickMessageData )!;
            // if (isSuccessfulClickUpdate) {

            //     // webSocketMgr.send( JSON.stringify( clickMessageData ) );
            // }

            let selectionProps: IMessageData = {
                messageId: WsMessageEnum.Selection, 
                author,
                command: EditorDecoratorNodeCommandEnum.HighLight,
                paragraphNodeId,
                paragraphCollection,
                serializedSelectionData: selectionData,
                cursorManager: cursorManager
            };

            const selectionMessageData = buildSelectionMessageData( selectionProps, nodeManager );

            if ( selectionMessageData ) {

                console.log('selectionMessageData', selectionMessageData)

                getSelectionNodeData( selectionMessageData );
            }

            // const isSuccessfulUpdate = nodeManager.handleClassListOnDecoratedNodesWithinParagraph( selectionMessageData );

            // if (isSuccessfulUpdate) {

            //     // webSocketMgr.send( JSON.stringify( selectionMessageData ) );
            // }
            
        } catch (error) {
            console.log('', error);
            throw error;
        }
    }

    private handleMultiParagraphNodeSelection( getSelectionNodeData: ( selectionData: ISelectionData ) => void, paragraphNodeId: string, index: number | undefined, collectionLength: number | undefined, ...args: DecoratorHandlerProps[] ) {
        try {
            // const { anchorNode, editorSelectionData, isMultiParagraphSelection, paragraphCollection, 
            //     cursorManager, paragraphNodeManager, webSocketMgr, author, editor, buildSelectionMessageData, nodeManager
            //   } = args[0];
            //  const { anchorNode, editorSelectionData, isMultiParagraphSelection, paragraphCollection, 
            //     cursorManager, paragraphNodeManager, author, buildSelectionMessageData, nodeManager
            //   } = args[0];

             const { anchorNode, editorSelectionData, isMultiParagraphSelection, paragraphCollection, 
                cursorManager, author, buildSelectionMessageData, nodeManager
              } = args[0];

            if ( !isMultiParagraphSelection ) return;

            const paragraphNode = document.getElementById( paragraphNodeId );
            if ( !paragraphNode ) throw Error('paragraphNode is not defined!')

            const initChar = 0, isFirstParagraphNode = ( index === 0 ), isLastParagraphNode = (index === collectionLength );
            const anchorNodeLength = anchorNode?.textContent?.length!, paragraphNodeLength = paragraphNode?.textContent?.length!;

            const startOffset = isFirstParagraphNode ? editorSelectionData?.startOffset : initChar; 
            const endOffset = isFirstParagraphNode ? anchorNodeLength : ( isLastParagraphNode ? editorSelectionData?.endOffset : paragraphNodeLength )!

            cursorManager.cursorSelection.serializedSelectionDataValue! = {
                ...editorSelectionData,
                startOffset, 
                endOffset
            };

            if ( isLastParagraphNode ) {

                // come back to this

                // const clickSerializationData = {
                //     ...cursorManager?.cursorSelection.serializedSelectionDataValue,
                //     startOffset: cursorManager?.cursorSelection.serializedSelectionDataValue?.endOffset,
                //     endOffset: cursorManager?.cursorSelection.serializedSelectionDataValue?.endOffset,
                // };

                // const clickMessageData = {
                //     messageId: WsMessageEnum.MouseClickCursorMovement,
                //     author,
                //     paragraphNodeId,
                //     startOffset: clickSerializationData?.endOffset,
                //     endOffset:  clickSerializationData?.endOffset,
                //     serializedSelectionData: { ...clickSerializationData, startOffset: clickSerializationData!.endOffset!, endOffset: clickSerializationData!.endOffset!  },
                //     cursorManager: cursorManager
                // };

                // come back
                // const isSuccessfulClickUpdate = paragraphNodeManager!.handleClickWithinParagraph( editor, clickMessageData )!;

                // if (isSuccessfulClickUpdate) {

                //     // webSocketMgr.send( JSON.stringify( clickMessageData ) );
                // }

            }

            let selectionProps = { 
                author: author,
                command: EditorDecoratorNodeCommandEnum.HighLight,
                paragraphNodeId,
                paragraphCollection,
                serializedSelectionData: cursorManager.cursorSelection.serializedSelectionDataValue!,
                cursorManager: cursorManager
            };

            let selectionMessageData = buildSelectionMessageData( selectionProps, nodeManager );

            if ( selectionMessageData ) {

                getSelectionNodeData( selectionMessageData );
            }

            // const isSuccessfulUpdate = nodeManager.handleClassListOnDecoratedNodesWithinParagraph( selectionMessageData );
            
            // if (isSuccessfulUpdate) {

            //     // webSocketMgr.send( JSON.stringify( selectionMessageData ) );
            // }

        } catch (error) {
            console.log('handleMultiParagraphNodeSelection', error);
            throw error;
        }
    }

    private buildSelectionMessageData ( buildSelectionProps: SelectionProps, selectionNodeManager: EditorSelectionNodeDecoratorManager ) {
        try {

            let {
                paragraphNodeId, cursorManager, author, paragraphCollection, serializedSelectionData, command
            } = buildSelectionProps;
            
            let newSpanId = selectionNodeManager.buildSpanIdCollection(paragraphNodeId, serializedSelectionData!);

            return  { 
                messageId: WsMessageEnum.Selection, author, command,
                paragraphNodeId, paragraphCollection, newSpanId,
                startOffset: cursorManager?.cursorSelection.serializedSelectionDataValue?.startOffset!,
                endOffset: cursorManager?.cursorSelection.serializedSelectionDataValue?.endOffset!,
                serializedSelectionData, cursorManager
            };
        } catch (error) {
            console.log('buildSelectionMessageData', error);
            throw error
        }
    }

}


