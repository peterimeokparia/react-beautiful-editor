import type { ICursorPosition } from "../../../types";
import type CursorSelection from "../cursorSelection";

export default class CursorCaret {
    public _cursorPosition: ICursorPosition | null;
    public cursorSelection: CursorSelection | null;
    
    constructor( 
      cursorSelection: CursorSelection
    ) {
      this._cursorPosition = { node: null, caretOffset: 0, caretPositionMovementSourceTruth: 0 };  
      this.cursorSelection = cursorSelection;
    }

    get cursorPosition() {
      return this._cursorPosition!;
    }

    set cursorPosition( cursorPosition: ICursorPosition | null ) {
      this._cursorPosition = cursorPosition!;
    }

    handleCursorPositionListeners = ( editor: HTMLElement, timeOut = 250 ) => {
      let handler: NodeJS.Timeout | undefined = undefined;
      if ( editor ) {
        if (handler) {
          clearTimeout(handler);
        }
        handler = setTimeout(() => {    
        this.cursorPosition!.caretOffset! =  this.getCaretPositionOffset( editor );
        }, timeOut );
      }
    }

    getCaretPositionOffset( context: HTMLElement ) {
      try {
          let lastCaretPosition = 0; 
          const cursor = document.getElementById( 'cursor' );
          if ( cursor ) { 
            lastCaretPosition = context!.textContent!.indexOf( `\u200B` );
          } 
          return lastCaretPosition;
      } catch (error) {
        console.log('getCaretPositionOffset', error);
        throw error;
      }
    }

    restoreCaretPosition( context: HTMLElement, caretPosition: number ) {
      try {
          if (caretPosition === null) return;
          
          const treeWalker = document.createTreeWalker( context, NodeFilter.SHOW_TEXT, null );

          let charCount = 0, textNode = null;

          while (treeWalker.nextNode()) {
            const currentNode = treeWalker.currentNode;
            const nodeLength = currentNode!.textContent!.length!;
            const nextCharCount = charCount + nodeLength;
            if ( nextCharCount >= caretPosition ) {
              textNode = currentNode;
              break;
            }
            charCount = nextCharCount;
          }

          if ( !textNode ) return;

          const finalOffset = caretPosition - charCount; 
          if ( finalOffset >= 0 ) {
            const selection = this.cursorSelection!.getCursorSelection();
            if ( !selection ) throw Error('RestoreCaretPosition: selection not defined!');

            const range = document.createRange();
            if ( !range ) throw Error('RestoreCaretPosition: range was not created!');

            range.setStart(textNode, finalOffset);
            range.collapse(true); // Collapse the range to a single point (the cursor)
            selection.removeAllRanges();
            selection.addRange(range);

            this.cursorPosition = { node: textNode, caretOffset: caretPosition };
          }
      } catch (error) {
        console.log('resoreCaretPosition', error);
        throw error;
      }
    }

    storeCursorPosition() { // Come back to this 
      try {
          if ( this.cursorSelection!.focusedElement?.nodeName === 'DIV' && this.cursorSelection!.focusedElement?.id !== 'editor' ) throw Error(`storeCursorPosition: Can't set cursor on div.`);

          const selection = this.cursorSelection!.selection;
          if ( !selection ) throw Error('Selection not set!');

          const range = this.cursorSelection!.getCursorSelectionRange();
          if ( !range ) throw Error('Range not set!');

          this.cursorPosition! = { node: range.endContainer, caretOffset: range.endOffset }; // should be at end ?? 
      } catch (error) {
        console.log('Error: storeCursorPosition', error);
        throw error;
      }
    }

    handleNodeInsertAtCursorPosition( element: HTMLElement | Node, targetEl: HTMLElement, callBack?:(range: Range) => void ) {
      try {
          if ( !element ) throw Error('handleInsertNodeAtCursorPosition: element is not defined!');
          this.restoreCursorPosition(targetEl); // change

          const cursorSelection = this.cursorSelection!.getCursorSelection();
          if ( !cursorSelection ) throw Error('handleInsertNodeAtCursorPosition: cursorSelection is not defined!'); 

          let cursorRangeLocation = this.cursorSelection!.getCursorSelectionRange();
          if ( !cursorRangeLocation ) throw Error('handleInsertNodeAtCursorPosition: cursorRangeLocation is not defined!'); 

          const htmlElement = (element as unknown as HTMLElement);
          if ( element.nodeType === Node.ELEMENT_NODE && element.nodeName === 'SPAN' && htmlElement?.id === 'cursor' ) {
            htmlElement.insertAdjacentText('afterend', `\u200B`);
          }

          cursorRangeLocation.insertNode( element );

          if ( callBack ) { callBack( cursorRangeLocation );  }

          cursorRangeLocation.collapse(false);

          this.storeCursorPosition();
      } catch (error) {
        console.log('handleInsertNodeAtCursorPosition error', (error as unknown as Error)?.message );
        throw error;
      }
    }

    private restoreCursorPosition( element: HTMLElement ) {
      try {
          if (!element) throw Error('restoreCursorPosition: element to focus on is not defined!');

          let range = document.createRange();
          if(!range) throw Error('restoreCursorPosition: range is not defined!');

          range.setStart(this.cursorPosition?.node!, this.cursorPosition!.caretOffset);
          range.collapse(false);

          const selection = this.cursorSelection!.selection;
          if(!selection) throw Error('restoreCursorPosition: selection is not defined!');
         
          selection.removeAllRanges();
          selection.addRange(range);
        
          element.focus();
      } catch (error) {
        console.log('restoreCursorPosition', error)
        throw error;
      }
    }

    
}