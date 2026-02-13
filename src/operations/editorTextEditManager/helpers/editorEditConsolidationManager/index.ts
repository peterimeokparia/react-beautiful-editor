import { WsMessageEnum } from "../../../../enums";
import type { IMessageData } from "../../../../types";
import type EditorCursorPositionManager from "../../../editorCursorPositionManager";

export default class EditorEditConsolidationManager {
    private author: string | null = null;
    private cursorManager: EditorCursorPositionManager;

    constructor( 
        author: string,
        cursorManager: EditorCursorPositionManager
    ) {
        this.author = author;
        this.cursorManager = cursorManager;
    }

    handleWsMessage( message: IMessageData ) {
        try {
            if ( !message ) throw Error(`EditorEditConsolidationManager: 
              handleWsMessage: messageData not set.`);
    
            if ( message.messageId === WsMessageEnum.AddParagraphNode )  // Change Message Id
              this.setEditorCurrentEdits( message );
            
            if ( message.messageId === WsMessageEnum.RemoveParagraphNode ) // Change Message Id
              this.getAllEditorCurrentEdits( message );
            
        } catch ( error: any ) {
          console.log( 'handleWsMessage', error );
          throw error;
        }
    }

    setEditorCurrentEdits ( messageData: IMessageData ) {
        throw Error(`Not Yet Implemented! : ${ messageData } `);
    //   try {
    //       if (!messageData) throw Error('updateAuthorParagraphNodeContent: MessageData is not defined!');

    //       this.getAuthor( messageData );

    //       const editorEdits = messageData?.editorContentEditsTracker?.edits;

    //       if (editorEdits) {

    //         // this.editorCurrentAuthorEdits = editorEdits[0];

    //       }
          
    //       // const paragraphId = messageData?.paragraphNodeId!; // check
    //       // if (!paragraphId) throw Error('updateAuthorParagraphNodeContent paragraphId not defined!');

    //       // const paragraphNode = document.getElementById( messageData?.paragraphNodeId! );
    //       // if (!paragraphNode) throw Error('updateAuthorParagraphNodeContent paragraphNode not defined!');

    //       // const innerHtml = paragraphNode.innerHTML!;
    //       // const content = paragraphNode?.textContent!
    //       // const edits = this.editorsEdits;

    //       // const data: ICurrentAuthorEditorState = {
    //       //   author: this.editorAuthor!,
    //       //   paragraphId,
    //       //   edits,
    //       //   content,
    //       //   innerHtml,
    //       //   timeStamp: Date.now(),
    //       //   isCurrent: true
    //       // };

    //       // remove later
    //       const words1 = "This is a test!";
    //       const words2 = "This is another test";
    //       // const result = JsDiff.diffWordsWithSpace(words1, words2);
    //       // console.log('ICurrentClientEditorState-result', result, this.currentEditorState, data)
    //       //

    //       // return data;
          
    //   } catch ( error: any ) {
    //     console.log( 'updateSessionAuthor', error )
    //     throw error;
    //   }
    }

    getAllEditorCurrentEdits ( messageData: IMessageData ) {
       throw Error(`Not Yet Implemented! : ${ messageData }`);
    //   try {
    //       if (!messageData) throw Error('updateAuthorParagraphNodeContent: MessageData is not defined!');

    //       this.getAuthor( messageData );

    //       const editorEdits = messageData?.editorContentEditsTracker?.edits;
    //       if (editorEdits) {

    //         // this.editorCurrentAuthorEdits = editorEdits[0];

    //       }
          
    //       const paragraphId = messageData?.paragraphNodeId!; // check
    //       if (!paragraphId) throw Error('updateAuthorParagraphNodeContent paragraphId not defined!');

    //       const paragraphNode = document.getElementById( messageData?.paragraphNodeId! );
    //       if (!paragraphNode) throw Error('updateAuthorParagraphNodeContent paragraphNode not defined!');

    //       const innerHtml = paragraphNode.innerHTML!;
    //       const content = paragraphNode?.textContent!
    //       //const edits = this.editorsEdits; CHANGED DEFINITION

    //       const data: ICurrentAuthorEditorState = {
    //         author: this.author!,
    //         previousAuthor: 'unknown',
    //         paragraphId,
    //         // edits,
    //         content,
    //         innerHtml,
    //         timeStamp: Date.now(),
    //         isCurrent: true
    //       };

    //       // remove later
    //       const words1 = "This is a test!";
    //       const words2 = "This is another test";
    //       const result = JsDiff.diffWordsWithSpace(words1, words2);
    //       console.log('ICurrentClientEditorState-result', result, this.currentAuthorEditState, data)
    //       //

    //       return data;
          
    //   } catch ( error: any ) {
    //     console.log( 'updateSessionAuthor', error )
    //     throw error;
    //   }
    }
}