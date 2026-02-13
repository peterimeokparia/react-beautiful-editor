import type EditorCursorPositionManager from "../editorCursorPositionManager";
import EditorNodeCreatorManager from "../editorNodeCreatorManager";

export default class EditorNodeManager extends EditorNodeCreatorManager {
  private cursorManager: EditorCursorPositionManager;

  constructor( cursorPositionManager: EditorCursorPositionManager ) { 
    super();
    this.cursorManager = cursorPositionManager;
  }

  insertingNode(newElement: HTMLElement, cb?: (range: Range, element?: HTMLElement) => void, _e?: Event) {
    if (!this.cursorManager.cursorSelection.focusedElement) throw Error('handleInsertingNode: FocusedNode not set');
    this.cursorManager.cursorCaret.handleNodeInsertAtCursorPosition( newElement, this.cursorManager.cursorSelection.focusedElement, cb );
  }

  insertingCustomAttributeTextNode(newElement: HTMLElement, renderUseRef: React.RefObject<boolean>, cb?: (range: Range, element?: HTMLElement) => void, _e?: Event) {
    if ( this.cursorManager.cursorSelection.focusedElement && !renderUseRef.current ) {
        this.cursorManager.cursorCaret.handleNodeInsertAtCursorPosition( newElement, this.cursorManager.cursorSelection.focusedElement, cb );
        renderUseRef.current = true;
      } else {
        renderUseRef.current = false;
    }
  }

  handleFocusInNodeElement(elementToFocusOn: HTMLElement | undefined, startOffSet: number, endOffSet: number, range?: Range) {
    if ( !elementToFocusOn ) return;

    const rangeSelection =  range ?? document.createRange();  
    rangeSelection.selectNode(elementToFocusOn);
    rangeSelection.setStart(elementToFocusOn, startOffSet);
    rangeSelection.setEnd(elementToFocusOn, endOffSet);
    document.getSelection()!.removeAllRanges();
    document.getSelection()!.addRange(rangeSelection);
    rangeSelection.insertNode(document.createTextNode(`\u00A0`))
    rangeSelection.collapse(true);
  }

  insertNodeAtCursorPosition(element: HTMLElement, targetEl: HTMLElement, cb?:(range: Range, element: HTMLElement) => void) {
    this.cursorManager.cursorCaret.handleNodeInsertAtCursorPosition(element, targetEl, (range) => {
      if ( cb ) {
        cb( range, element );
      }
      range.collapse(false);
    });
  }
}