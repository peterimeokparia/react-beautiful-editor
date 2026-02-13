import type EditorCustomTextNodeManager from "..";
import { attributes } from "../../../constants";
import type EditorCursorPositionManager from "../../editorCursorPositionManager";

export const handleInsertingCustomDataFields = (fieldSelector: string, editor: HTMLElement, cursorManager: EditorCursorPositionManager,
  customEditableTextNode: EditorCustomTextNodeManager,
  renderUseRef: React.RefObject<boolean> 
) => {
  let fields = document.querySelectorAll(fieldSelector);
  let props = { elementName: 'span', attributes: attributes};
  cursorManager?.handleCursorPositionListeners( editor );
  fields.forEach( field => customEditableTextNode?.handleCustomAttributeTextNodes(field, props, renderUseRef));  
};

export const handleInsertingEditableCustomDataFields = (fieldSelector: string, editor: HTMLElement, content: string, 
  setContent: React.Dispatch<React.SetStateAction<string>>, customEditableTextNode: EditorCustomTextNodeManager,
  cursorManager: EditorCursorPositionManager, 
  renderUseRef: React.RefObject<boolean>
) => {
  let fields = document.querySelectorAll(fieldSelector);
  let props = { elementName: 'span', attributes: attributes};
  cursorManager.handleCursorPositionListeners( editor );
  fields.forEach( field => customEditableTextNode?.handleEditableCustomAttributeTextNodes(field, props, content, setContent, renderUseRef));  
};