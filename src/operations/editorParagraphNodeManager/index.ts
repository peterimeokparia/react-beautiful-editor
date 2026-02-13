import type { IMessageData,  SerializedSelectionType } from "../../types";
import type EditorCursorPositionManager from "../editorCursorPositionManager";
import { paragraphProps, textNodeProps } from "../../constants/index";
import { WsMessageEnum } from "../../enums";
import { removeNodes, insertNode, handleParagraphNodeRemovalBeforeEditorBoundry } from "./helpers";
import { replicateSelection } from "../../helpers/nodeSelection";
import EditorNodeManager from "../editorNodeManager/index";

// CLEAN <<< IN PROGRESS
export default class EditorParagraphNodeManager extends EditorNodeManager {

  constructor( cursorPositionManager: EditorCursorPositionManager ) {
    super( cursorPositionManager );
  }

  handleWsMessage( editor: HTMLElement, message: IMessageData ) {
    try {
        if ( !message ) throw Error(`EditorParagraphNodeManager: 
          handleWsMessage: messageData not set.`);

        if ( message.messageId === WsMessageEnum.AddParagraphNode ) 
          this.generateParagraphNode(editor, message);
        
        if ( message.messageId === WsMessageEnum.RemoveParagraphNode ) 
          this.removeParagraphNode(editor, message);
        
        if ( message.messageId === WsMessageEnum.BackspaceCursorMovement ) 
          this.handleBackSpace(editor, message);

        if ( message.messageId === WsMessageEnum.SelectionMouseClickCursorControl )
          this.handleSelectionMouseClickCursorControl(editor, message); 

        if ( message.messageId === WsMessageEnum.MouseClickCursorMovement )
         this.handleClickWithinParagraph(message); 
          
        if ( message.messageId === WsMessageEnum.ContentInput )
          this.handleInputWithinParagraph(editor, message);

    } catch ( error: any ) {
      console.log( 'handleWsMessage', error );
      throw error;
    }
  }

  initializeEditorWithFirstParagraphNode(editor: HTMLElement) {
    try {
        if (!editor) return;
        
        const firstParagraph = this.createParagraphNode(paragraphProps);
        if (!firstParagraph) throw Error('ParagraphNode is not defined!');

        firstParagraph.appendChild(this.createEditorTextNode(textNodeProps))
        editor.append( firstParagraph );
        editor.appendChild(firstParagraph);

        const range = document.createRange();
        if ( !range ) throw Error( 'range is not defined!' );

        range.selectNode(firstParagraph!.firstChild!);
        range.setStartAfter(firstParagraph!.firstChild!);
        range.collapse(true);
        const selection = window.getSelection();
        selection!.removeAllRanges();
        selection!.addRange(range);
        editor.focus()
        firstParagraph.focus();
        firstParagraph.click();
        
    } catch (error: any) {
      console.log('initializeEditorWithFirstParagraphNode', error);
      throw error
    }
  }

  // NOT DONE!!!
  handleBackSpace(editor: HTMLElement, messageData: IMessageData) { //
    try {
        if (!editor) return;
        if (!messageData) return;
        // fix this!
    } catch ( error: any ) {
      console.log( 'handleBackSpace', error );
      throw error;
    }
  }

  handleSelectionMouseClickCursorControl( editor: HTMLElement, messageData: IMessageData ) {
    try {
        if (!editor) return;
        if (!messageData) return; 
        removeNodes('span.new-cursor', messageData?.nodeCountToRemove!);
    } catch ( error: any ) {
      console.log( 'handleSelectionMouseClickCursorControl', error );
      throw error;
    }
  }

  handleClickCursorControl( editor: HTMLElement, messageData: IMessageData ) {
    try {
        if (!editor) return;
        if (!messageData) return; 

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
      console.log( 'handleClickCursorControl', error );
      throw error;
    }
  }

  handleClickWithinParagraph( messageData: IMessageData ) {
    try {
        if (!messageData) return; 
        if (!messageData?.serializedSelectionData) throw Error('Serialized selection data is not defined!');

        const paragraphNode = document?.getElementById( messageData?.paragraphNodeId! );
        if (!paragraphNode) throw Error('paragraphNode is not defined!');

        paragraphNode?.normalize(); 

        const tempSerializedSelection: SerializedSelectionType = { // CHECK cursorManager
         ...messageData?.serializedSelectionData!,
            startOffset: messageData?.cursorManagerCursorPositionCaretOffset!,
            endOffset: messageData?.cursorManagerCursorPositionCaretOffset!
        };

        const range = replicateSelection( tempSerializedSelection!, paragraphNode )!  
        if ( !range ) throw Error('handleClickWithinParagraph: range is not defined!');
        // range.setStart( paragraphNode?.firstChild! ?? paragraphNode, messageData?.cursorManagerCursorPositionCaretOffset!  );
        // range.setEnd(  paragraphNode?.firstChild! ?? paragraphNode, messageData?.cursorManagerCursorPositionCaretOffset! );

        console.log('range click data', range.startOffset, range.endOffset)

        range.setStart( range.startContainer, messageData?.cursorManagerCursorPositionCaretOffset!  );
        range.setEnd(  range.endContainer, messageData?.cursorManagerCursorPositionCaretOffset! );
        range.collapse(); // Collapse the range to its end point (caret position)
        
        // // insertNode(selection, range, 'span', 'new-cursor', "afterend", 'false');
        const selection = window.getSelection();
        if (!selection || selection?.rangeCount === 0) throw Error('Selection is not defined!');
        selection.addRange(range);

      return true;

    } catch ( error: any ) {
      console.log( `handleClickWithinParagraph ${messageData?.paragraphNodeId}`, error );
      throw error;
    }
  }

  
  handleInputWithinParagraph( editor: HTMLElement, messageData: IMessageData ) { 
    try {
        if (!editor) return;
        if (!messageData) return;

        const selectedParagraph = document.getElementById(messageData?.paragraphNodeId!);
        if ( !selectedParagraph ) throw Error('selectedParagraph is not defined!');

        const selection = window.getSelection();
        if (!selection || selection?.rangeCount === 0) throw Error( 'Selection is not defined!' );

        selectedParagraph?.normalize(); 

        if ( selectedParagraph?.textContent?.length === 0 ) {
          // selectedParagraph.textContent = messageData?.keyPressed!;
          // selectedParagraph?.normalize(); 
          //return true
        }

        const range = replicateSelection(messageData?.serializedSelectionData!, selectedParagraph)!            
        if ( !range ) throw Error('handleInputWithinParagraph: range is not defined!');

        selectedParagraph?.normalize(); 

        const textNode = document.createTextNode( messageData?.keyPressed! );
        range.insertNode(textNode);
        selectedParagraph?.normalize(); 
        this.handleParagraphNodeSelectionRange(selection, range, range?.startContainer, range?.endContainer, range?.startOffset, range?.endOffset );

        if ( range?.startContainer?.nodeName === '#document' && range?.endContainer?.nodeName === '#document' ) return;
        //  insertNode(selection, range, 'span', 'new-cursor', "afterend", 'false');
        return true;

    } catch ( error: any ) {
      console.log( 'handleInputWithinParagraph error', error );
      throw error;
    }
  }

  removeParagraphNode(editor: HTMLElement, messageData: IMessageData) {
    try {
        if (!editor) return;
        if (!messageData) return;
        handleParagraphNodeRemovalBeforeEditorBoundry(messageData);
        return true;
    } catch ( error: any ) {
      console.log( 'removeParagrahNode', error )
    }
  }

  // We need a list of paragraph node types <<< IN PROGRESS
  // 1. Basic paragraph type,  2. Quiz paragraph node type,  3. ....
  // generateParagraphNode( editor:HTMLElement, messageData:IMessageData ) {
  //   try {
  //       if (!editor) return;
  //       if (!messageData) return;

  //       const paragraphNodeId = messageData?.paragraphNodeId;
  //       if ( !paragraphNodeId ) throw Error('generateParagraphNode: paragraphNodeId not set.');
        
  //       const paragraphNodeProps = { ...paragraphProps };
  //       paragraphNodeProps.attributes = [...paragraphNodeProps.attributes, {key: 'id', value: paragraphNodeId}];
        
  //       const newParagraph = this.createParagraphNode(paragraphNodeProps); 
  //       newParagraph.appendChild(this.createEditorTextNode(textNodeProps));

  //       const currentParaghNode = document.getElementById(messageData?.currentParagraphNodeId!);
  //       if ( !currentParaghNode ) throw Error('generateParagraphNode: Paragraph Node is not defined!');

  //       currentParaghNode.insertAdjacentElement('afterend', newParagraph);
       
  //       const paragraphNode = document?.getElementById( messageData?.paragraphNodeId! );
  //       if (!paragraphNode) throw Error('paragraphNode is not defined!');

  //       paragraphNode.focus();

  //       const selection = window.getSelection();
  //       if (!selection || selection?.rangeCount === 0) throw Error('Selection range is not defined!');

  //       const range = selection.getRangeAt(0);
  //       if (!range) throw Error('generateParagraphNode: range is not defined!');

  //       this.handleParagraphNodeSelectionRange(selection, range, paragraphNode, paragraphNode, 0, 0 );
  //       paragraphNode.click();
          
  //       return true;

  //   } catch ( error: any ) {
  //     console.log( 'Error: generateServerParagraphNode', error );
  //     throw error;
  //   }
  // }

   generateParagraphNode( editor:HTMLElement, messageData:IMessageData ) {
    try {
        if (!editor) return;
        if (!messageData) return;

        const paragraphNodeId = messageData?.paragraphNodeId;
        if ( !paragraphNodeId ) throw Error('generateParagraphNode: paragraphNodeId not set.');
        
        const paragraphNodeProps = { ...paragraphProps };
        paragraphNodeProps.attributes = [...paragraphNodeProps.attributes, {key: 'id', value: paragraphNodeId}];
        
        const newParagraph = this.createParagraphNode(paragraphNodeProps); 
        newParagraph.appendChild(this.createEditorTextNode(textNodeProps));

        const currentParaghNode = document.getElementById(messageData?.currentParagraphNodeId!);
        if ( !currentParaghNode ) throw Error('generateParagraphNode: Paragraph Node is not defined!');

        currentParaghNode.insertAdjacentElement('afterend', newParagraph);
       
        const paragraphNode = document?.getElementById( messageData?.paragraphNodeId! );
        if (!paragraphNode) throw Error('paragraphNode is not defined!');

        paragraphNode.focus();

        const selection = window.getSelection();
        if (!selection || selection?.rangeCount === 0) throw Error('Selection range is not defined!');

        const range = selection.getRangeAt(0);
        if (!range) throw Error('generateParagraphNode: range is not defined!');

        this.handleParagraphNodeSelectionRange(selection, range, paragraphNode, paragraphNode, 0, 0 );
        paragraphNode.click();
          
        return true;

    } catch ( error: any ) {
      console.log( 'Error: generateServerParagraphNode', error );
      throw error;
    }
  }


  private handleParagraphNodeSelectionRange( selection: Selection, range: Range, startContainer: Node, endContainer: Node, startOffset:  number, endOffset: number ) {
    try {
        if ( !selection ) throw Error('selection is not defined!');
        if ( !range ) throw Error('range is not defined!');
        if ( !startContainer ) throw Error('startContainer is not defined!');
        if ( !endContainer ) throw Error('endContainer is not defined!');
        if ( typeof startOffset !== 'number' ) throw Error('startOffset is not defined!');
        if ( typeof endOffset !== 'number' ) throw Error('endOffset is not defined!');

        range.setStart(startContainer, startOffset);
        range.setEnd(endContainer, endOffset);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
    } catch (error) {
      console.log('handleParagraphNodeSelectionRange', error);
      throw error;
    }
  }

}