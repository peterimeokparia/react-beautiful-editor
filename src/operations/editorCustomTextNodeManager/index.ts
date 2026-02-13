import type {  INewNodeElement } from "../../types";
import type EditorCursorPositionManager from "../editorCursorPositionManager";
import EditorNodeManager from "../editorNodeManager";

export default class EditorCustomTextNodeManager extends EditorNodeManager {
  constructor(
    cursorPositionManager: EditorCursorPositionManager
  ) { 
    super( cursorPositionManager );
  }

  handleCustomAttributeTextNodes(field: Element, newElementProps: INewNodeElement, renderUseRef: React.RefObject<boolean> ) {
    field.addEventListener('click', e => this.handleInsertingAttributeTextNode(this.createCustomTextNode(newElementProps, e, field), renderUseRef));
  }

  private handleInsertingAttributeTextNode(newElement: HTMLElement, renderUseRef: React.RefObject<boolean> ) {
    this.insertingCustomAttributeTextNode(newElement, renderUseRef, this.handleCustomTextNodeOperations );
  }

  handleEditableCustomAttributeTextNodes(field: Element, newElementProps: INewNodeElement, content: string, setContent: React.Dispatch<React.SetStateAction<string>>, renderUseRef: React.RefObject<boolean>) {
    const callback = (element?: HTMLElement) => {
        if ( element ) {
          element.innerHTML = content;
          element.onchange = (e) => {
            const target = e.target as HTMLInputElement;
            setContent(target.value);
          }
          return { node: element, updateNode: true }
      } 
    }
    field.addEventListener('click', e => this.handleInsertingEditableCustomTextNode(this.createCustomTextNode(newElementProps, e, field, callback), content, setContent, renderUseRef));
  }

  private handleInsertingEditableCustomTextNode(newElement: HTMLElement, _content: string, _setContent: React.Dispatch<React.SetStateAction<string>>, renderUseRef: React.RefObject<boolean>) {
    this.insertingCustomAttributeTextNode(newElement, renderUseRef, this.handleCustomTextNodeOperations );
  }
  
  private handleCustomTextNodeOperations(range: Range, element?: HTMLElement) {
    if ( element ) {
      element.insertAdjacentText('beforebegin', '\u00A0'); 
      element.insertAdjacentText('afterend', '\u00A0');
    }
    range.collapse(false);
    range.insertNode(document.createTextNode('\u00A0'))  
    range.collapse(false);
  }
 
}