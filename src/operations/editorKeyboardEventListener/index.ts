import type EditorCursorPositionManager from "../editorCursorPositionManager";
import { KeyBoardEvents } from "../../enums";

export default class EditorKeyboardEventListener {
  private _author: string | undefined;
  private _cursorPositionManager: EditorCursorPositionManager | undefined;
  private _caretOffSet: number | undefined;

  constructor( 
    author: string,
    cursorPositionManager: EditorCursorPositionManager 
  ) {
    this._author = author;
    this._cursorPositionManager = cursorPositionManager;
  }

  get author() {
    return this._author;
  }

  get cursorPositionManager() {
    return this._cursorPositionManager;
  }

  get caretOffSet() {
    return this._caretOffSet;
  }

  set caretOffSet( offSet: number | undefined ) {
    this._caretOffSet = offSet;
  }

  handleKeyboardEvent(event: React.KeyboardEvent<HTMLElement | HTMLParagraphElement>) {
    try {
        if ( !event ) throw Error('handleKeyboardEvent: KeyboardEvent not set.');
          // event?.stopPropagation();
          
          this.handleCursorManager(event);
          this.handleEnterKey(event);
          this.handleBackSpaceKey(event);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  private handleCursorManager(event: React.KeyboardEvent<HTMLElement | HTMLParagraphElement>) {
    try {
         if ( this.isEnterKey(event) ) return;
         if ( this.isBackSpaceKey(event) ) return;

          // for selection...remove          
          // this.caretOffSet = this.cursorPositionManager!.cursorCaret?.cursorPosition!.caretOffset;
          // this.cursorPositionManager!.cursorSelection!.serializedSelectionDataValue!.startOffset! = this.caretOffSet!;
          // this.cursorPositionManager!.cursorSelection!.serializedSelectionDataValue!.endOffset! = this.caretOffSet!;

          const selection = this.cursorPositionManager!.cursorSelection.getCursorSelection();
          if ( !selection ) throw Error('handleKeyboardEvent selection is not defined!');

          const paragraphNode = this.cursorPositionManager!.cursorSelection.paragraphNodeElement;
          if ( !paragraphNode ) throw Error(`handleKeyboardEvent: paragraphNode is not defined!`);

          paragraphNode.normalize();
            
          const selectionData = this.cursorPositionManager!.cursorSelection.handleSelectionEvents();
      
          if ( selectionData && paragraphNode ) {

              // let startOffset = selectionData?.startOffset;
              let endOffset = selectionData?.endOffset + 1;
              // let focusedNodeId = this.CursorPositionManager!.cursorSelection.focusedElementId;
              // let paragraphNodeId = this.CursorPositionManager!.cursorSelection.paragraphElementId;
              // let keyPressed = event?.key;
              // let serializedSelectionData = selectionData;

              this.cursorPositionManager!.cursorCaret.cursorPosition!.caretOffset! = endOffset; // change
              this.cursorPositionManager!.cursorCaret!.cursorPosition!.caretPositionMovementSourceTruth! = endOffset; // check this

              // remove later
              this.caretOffSet = endOffset;
              this.cursorPositionManager!.cursorSelection!.serializedSelectionDataValue!.startOffset! = endOffset!;
              this.cursorPositionManager!.cursorSelection!.serializedSelectionDataValue!.endOffset! = endOffset!;
  
              // const updatedTextEvent: IMessageData = { // websocket for later
              //     messageId: WsMessageEnum.ContentInput,
              //     clientId,
              //     paragraphNodeId,
              //     focusedNodeId,
              //     startOffset,
              //     endOffset,
              //     keyPressed,
              //     serializedSelectionData,
              //     cursorManager: this.CursorPositionManager!
              // };

              // socket.send(JSON.stringify(updatedTextEvent));

              }
    } catch (error) {
      console.log('error', error);
      throw error;
    }
  }

  private handleEnterKey(event: React.KeyboardEvent<HTMLElement | HTMLParagraphElement>) {
    try {
        if (!this.isEnterKey(event)) return;
            event.preventDefault();
            event.stopPropagation();  

            // const SelectionCursorMessageData = {
            //     messageId: WsMessageEnum.SelectionMouseClickCursorControl,
            //     nodeCountToRemove: 0
            // };

            // socket.send(JSON.stringify(SelectionCursorMessageData));

            this.cursorPositionManager?.cursorSelection?.getCursorSelection();

            const paragraphNode = this.cursorPositionManager!.cursorSelection.paragraphNodeElement;
            if ( !paragraphNode ) throw Error(`handleKeyboardEvent: paragraphNode is not defined!`);
        
            paragraphNode.normalize();

            // const newParagraphNodeId = crypto.randomUUID();

            // const newParagraphNodeEventMessageData: IMessageData = {
            //     messageId: WsMessageEnum.AddParagraphNode,
            //     author: this.Author,
            //     paragraphNodeId: newParagraphNodeId,
            //     currentParagraphNodeId: paragraphNode?.id 
            // };

            // use dispatch to add a paragraph block...we need to handle using websockets...right????
            // const isSuccessfulUpdate = nodeManager.generateParagraphNode(editor, newParagraphNodeEventMessageData);
            // if (isSuccessfulUpdate) {
            //     alert('enter key')
            //     socket.send(JSON.stringify(newParagraphNodeEventMessageData));
            // }
    } catch (error) {
      console.log('error', error);
      throw error;
    }
  }

  private handleBackSpaceKey(event: React.KeyboardEvent<HTMLElement | HTMLParagraphElement>) {
    try {
        if ( !this.isBackSpaceKey(event) ) return;
            event.stopPropagation();  

            const paragraphNode = this.cursorPositionManager!.cursorSelection?.paragraphNodeElement;
            if ( !paragraphNode ) throw Error(`handleKeyboardEvent. paragraphNode not set`);

            paragraphNode?.normalize(); // remove

            // const selection = this.CursorPositionManager!.cursorSelection?.getCursorSelection()!;
            // const range = this.CursorPositionManager!.cursorSelection?.getCursorSelectionRange()!;

            // if ( selection && range?.startOffset === 0 && paragraphNode ) {

            //     const keydownKeyboardEventMessageData: IMessageData = {
            //         messageId: WsMessageEnum.RemoveParagraphNode,
            //         author: this.Author,
            //         paragraphNodeId: paragraphNode?.id, 
            //         prevSiblingNodeId: paragraphNode?.previousElementSibling?.id,
            //         // offSet: nodeManager!.cursorPosition?.caretOffset! // change
            //         offSet: this.CursorPositionManager!.cursorCaret!.cursorPosition!.caretOffset!
            //     };
        
            //     socket.send(JSON.stringify(keydownKeyboardEventMessageData));
                
            // }
    } catch (error) {
      console.log('error', error);
      throw error;
    }
  }

  private isEnterKey(event: React.KeyboardEvent<HTMLElement | HTMLParagraphElement>) {
    try {
          return ( (event?.key === KeyBoardEvents.EnterKey || 
              event?.code === KeyBoardEvents.EnterKey || 
              event?.code === KeyBoardEvents.NumberPadEnterKey ) 
          );
    } catch (error) {
      console.log('error', error)
      throw error;
    }
  }

  private isBackSpaceKey(event: React.KeyboardEvent<HTMLElement | HTMLParagraphElement>) {
    try {
          return ( (event?.key === KeyBoardEvents.BackspaceKey || 
              (event?.code === KeyBoardEvents.BackspaceKey)  && event.repeat) 
          );
    } catch (error) {
      console.log('error');
      throw error;
    }
  }


} 