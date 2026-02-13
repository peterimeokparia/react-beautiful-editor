import type EditorOperationsManager from "../../../../operations/editorOperationsManager";
import type { IFileUploadBlock, IImageBlock } from "../../../../types";

export function setImageParentContainerRange( range: Range, selection: Selection, imageContainer: HTMLElement | HTMLSpanElement ) {
    try {
        if (!range || !selection || !imageContainer ) throw Error('problem setting image');
        range.deleteContents();
        range.collapse();
        range.insertNode( imageContainer );
        range.setStartAfter( imageContainer! );
        range.setEndAfter( imageContainer! );
        selection.removeAllRanges();
        selection.addRange(range);
        range.collapse(false);
    } catch (error) {
      console.log('setImageParentContainer: error', error);
      throw error;
    }
}

export function getImageParentContainer( editorOperations: EditorOperationsManager, block: (IFileUploadBlock | IImageBlock) ) {
  try {
      if (!editorOperations) throw Error('editorOperationsManager is not defined!');
      if (!block) throw Error('block is not defined!');

      const selection = editorOperations?.cursorPositionManager.cursorSelection.getCursorSelection();
      if ( !selection ) throw Error('handleClickEvent: selection is not defined!');

      let selectionData = editorOperations?.cursorPositionManager.cursorSelection.handleSelectionEvents();
      if ( !selectionData ) throw Error('handleClickEvent: selectionData is not set!');

      const range = editorOperations?.cursorPositionManager.cursorSelection.getCursorSelectionRange();
      if ( !range ) throw Error('handleClickEvent: range is not set!');

      selectionData = { ...selectionData, startOffset: range?.startOffset!, endOffset: range?.endOffset! };

      const parentContainerSpan = document.createElement('span');
      parentContainerSpan.id = `span_${block?.id}`;
      parentContainerSpan.contentEditable='false';

      return { parentContainerSpan, selection, range };
  } catch (error) {
    console.log('error', error);
    throw error;
  }
}