import type { IMessageData } from "../../../types";
import EditorCursorPositionManager from "../../editorCursorPositionManager";

// CLEAN OR DELETE

export function joinTextNodeContent(textOne: string, textTwo: string) {
    try {
        if (!textOne) throw Error('textOne not set!');
        if (!textTwo) throw Error('textTwo not set!');
        return textOne + textTwo;
    } catch (error) {
        console.log('', error);
        throw error;
    }
};


export function handleTextInputCursorControl() {
    let currentCursorPosition = 0;
    try {
        const cursor = document.getElementsByClassName('new-cursor');
        if ( cursor ) {
          const cursors = Array.from(cursor);
          cursors.forEach(element => {
            if ( element ) {
              (element as unknown as HTMLElement).click();
              (element as unknown as HTMLElement).remove();
            }
          });
        }
    } catch ( error: any ) {
      console.log( 'handleClickWithinParagraph', error );
      throw error;
    }
    return currentCursorPosition;
};


export function removeNodes(className: string, maxNodeLeft: number) {
    try {
        if (!className) throw Error('Classname not set!');
        if (typeof maxNodeLeft !== 'number') throw Error('maxNodeLeft is not set!');

        const orphanSpans = document.querySelectorAll(className);
        const temp = Array.from(orphanSpans);
         if ( temp?.length > 0 ) {
            temp.forEach((node) => {
                const orphanSpans = document.querySelectorAll(className);
                const temp = Array.from(orphanSpans);
                 if ( temp?.length !== maxNodeLeft ) {
                  node.remove();
                }  
            });
        }
    } catch (error) {
        console.log('removeNodes', error);
        throw error;
    }
};


// move from here
export function insertNode(selection: Selection, range: Range, nodeType: string, className?: string, location?: InsertPosition, isEditable?: string, id?: string ) {
  try {
      const spanCursorNode = document.createElement(nodeType);  

      if (id) spanCursorNode.id = id!;

      if (className) spanCursorNode.className = className;
        
      if(location) spanCursorNode.insertAdjacentText(location, `\u200B`); 
        
      if(isEditable) spanCursorNode.contentEditable = isEditable;
        
      if ( range?.startContainer?.nodeName !== '#document' && range?.endContainer?.nodeName !== '#document' ) {
        range.insertNode(spanCursorNode);
        range.setStartAfter(spanCursorNode);
        range.setEndAfter(spanCursorNode);
        range.collapse(false); // false: Collapses to the end.
        selection.removeAllRanges();
        selection.addRange(range); 
      }
    } catch (error) {
      throw error;
    }
};


export function handleParagraphNodeRemovalBeforeEditorBoundry(messageData: IMessageData) {
    try {
        const focusedNode = document.getElementById(messageData?.paragraphNodeId as string);
        if ( focusedNode?.id === 'editor' ) return;
        if ( focusedNode?.id.includes('first') ) return;

        focusedNode?.remove(); 
    } catch ( error: any ) {
      console.log( error )
    }
}


export function setParagraphNodeCursorPositionOnTextInput(messageData: IMessageData, cursorPositionManager: EditorCursorPositionManager) {
    try {
        if (!messageData) throw Error('setParagraphNodeCursorPositionOnTextInput: messageData not set!');
        if (!cursorPositionManager) throw Error('setParagraphNodeCursorPositionOnTextInput: editorCursorPositionManager not set!');

        setParagraphNodeCursorPositionOnTextInputRange(messageData, cursorPositionManager);

    } catch (error: unknown) {

      let errorMessage = (error as Error)?.message;

      if (errorMessage?.includes('startNode not set!') || 
          errorMessage?.includes('endNode not set!')) {
          setParagraphNodeCursorPositionOnTextInputRange(messageData, cursorPositionManager);
            return;
      } else if ((errorMessage?.includes("Failed to execute 'setStart' on 'Range':") && 
            errorMessage?.includes("is larger than the node's length")) || 
          (errorMessage?.includes("Failed to execute setEnd on Range") &&
            errorMessage?.includes("is larger than the node's length"))
        ) {
          setParagraphNodeCursorPositionOnTextInputRange(messageData, cursorPositionManager);
           return;
      } else {
        console.log('setParagraphNodeCursorPositionOnTextInput', error);
        throw error;
      }
    }
}


function setParagraphNodeCursorPositionOnTextInputRange( messageData: IMessageData, cursorManager: EditorCursorPositionManager) {
    try {
        if (!messageData) throw Error(`setParagraphNodeCursorPositionOnTextInputRange: messageData not set.`);
        if (!cursorManager) throw Error(`setParagraphNodeCursorPositionOnTextInputRange: cursorManager not set.`);

        const selectedParagraph = document.getElementById(messageData?.paragraphNodeId!);
        if ( selectedParagraph ) {

          const range = cursorManager?.cursorSelection.handleReplicateSelection(messageData!.serializedSelectionData!, selectedParagraph);
          if ( !range ) throw Error(`setParagraphNodeCursorPositionOnTextInputRange: range not set.`);

          const selection = window.getSelection();
          if (!selection) throw Error('setParagraphNodeCursorPositionOnTextInputRange: selection not set!');

          const startContainerLength = range?.startContainer?.textContent?.length!;
          const endContainerLength = range?.endContainer?.textContent?.length!

          const allowedStartNodeOffset = messageData?.startOffset! <= startContainerLength ? messageData?.startOffset : startContainerLength;
          const allowedEndNodeOffset = messageData?.endOffset! <= endContainerLength ? messageData?.endOffset : endContainerLength;

            range.setStart(range.startContainer!, allowedStartNodeOffset!);
            range.setEnd(range.endContainer!, allowedEndNodeOffset!);

            if ( range ) {

              insertNode(selection, range, 'span', 'new-cursor', "afterend", 'false');

            }
        }
    } catch (error) {
     // alert('error')
      console.log('setParagraphNodeCursorPositionOnTextInputRange', error);
      removeNodes('span.new-cursor', 0);
    }
}

