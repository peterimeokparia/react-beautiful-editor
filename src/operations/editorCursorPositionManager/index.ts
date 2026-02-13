import type { IMessageData } from "../../types";
import { WsMessageEnum } from "../../enums";
import CursorSelection from "./cursorSelection";
import CursorCaret from "./cursorCaret";

export default class EditorCursorPositionManager {
    protected controlEvent: boolean | undefined;    
    protected _cursorSelection: CursorSelection | null = null;
    protected _cursorCaret: CursorCaret | null = null;
  
    constructor() {
      this.controlEvent = undefined;
      this._cursorSelection = new CursorSelection();
      this._cursorCaret = new CursorCaret( this.cursorSelection );
    }

    get cursorSelection() {
      return this._cursorSelection!;
    }

    get cursorCaret() {
      return this._cursorCaret!;
    }

    get controlCursorEvent() {
      return this.controlEvent!;
    }

    set controlCursorEvent( eventSet: boolean ) {
      this.controlEvent = eventSet!;
    }

    handleWsMessage( editor: HTMLElement, message: IMessageData ) {
      try {
          if ( !message ) throw Error(`EditorCursorPositionManager: 
            handleWsMessage: messageData not set.`);

          if ( message.messageId === WsMessageEnum.ContentInput )
            this.cursorCaret.handleCursorPositionListeners(editor);
      } catch ( error: any ) {
        console.log( 'handleWsMessage', error );
        throw error;
      }
    }
}