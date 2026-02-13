import type { IMessageData, SerializedSelectionType } from "../../types";
import { WsMessageEnum } from "../../enums";
import { replicateSelection } from "../../helpers/nodeSelection";
//import { insertNode } from "../editorParagraphNodeManager/helpers";
import EditorCursorPositionManager from "../editorCursorPositionManager";
import EditorTextEditManager from "../editorTextEditManager";
import Swal from 'sweetalert2';
import '../../index.css';
import '../../App.css';

// clean...
export default class EditorConnectionManager {

  private cursorPositionManager: EditorCursorPositionManager;
  private contentUpdatesManager: EditorTextEditManager;
  constructor( editorCursorPositionManager: EditorCursorPositionManager, editorContentUpdatesManager: EditorTextEditManager ) {
    this.cursorPositionManager = editorCursorPositionManager;
    this.contentUpdatesManager = editorContentUpdatesManager;
  }

  get editorCursorPositionManager(){
    return this.cursorPositionManager;
  }

  set editorCursorPositionManager( editorCursorPositionManager: EditorCursorPositionManager ){
    this.cursorPositionManager = editorCursorPositionManager;
  }

  get editorContentUpdatesManager(){
    return this.contentUpdatesManager;
  }

  set editorContentUpdatesManager( contentUpdatesManager: EditorTextEditManager ){
    this.contentUpdatesManager = contentUpdatesManager;
  }

  handleWsMessage( message: IMessageData, socket: WebSocket) {
    try {
        if ( !message ) throw Error(`EditorConnectionManager: 
          handleWsMessage: messageData not set.`);

        if ( message.messageId === WsMessageEnum.Connection ) 
          this.updateSessionAuthor(message);

        if ( message.messageId === WsMessageEnum.ChangeConnectionRequest ) 
          this.handleChangeOfControl(message, socket);

        if ( message.messageId === WsMessageEnum.DeniedChangeControl ) 
          this.displayChangeControlRequestDenialMessage(message);

        if ( message.messageId === WsMessageEnum.UpdateCursorPositionOnChangeRequestApproval ) 
          this.updateCursorLocationOnChangeOwnershipApproval(message);
        
    } catch ( error: any ) {
      console.log( 'handleWsMessage EditorConnectionManager', error );
      throw error;
    }
  }
 
  updateSessionAuthor(messageData: IMessageData) {
    try {
        if (!messageData) throw Error('updateSessionAuthor: MessageData is not defined!');

        const existingAuthor = sessionStorage.getItem('author');

        if ( !existingAuthor ) {

            const author = messageData?.author;

            if ( author ) {

              sessionStorage.setItem('author', `${author}`);

            }
        }
    } catch ( error: any ) {
      console.log( 'updateSessionAuthor', error )
      throw error;
    }
  }

  handleChangeOfControl(messageData: IMessageData, socket: WebSocket) {
    try {
        if (!messageData) throw Error('handleChangeOfControl: MessageData is not defined!');

        const editor = document.getElementById('editor');

        if ( editor ) {

            Swal.fire({
              theme: 'auto',
              title:`${messageData?.changeControlRequester}`,
              text: `${messageData?.message}`,
              icon: 'question',
              confirmButtonText: 'Grant',
              confirmButtonColor: 'green', 
              showDenyButton: true,
              denyButtonText: 'Deny', 
              denyButtonColor: 'red'

            }).then(result => {

              if ( result ) {

                if ( result?.isConfirmed ) {

                  // const editorContentEditsTracker = this.contentUpdatesManager.setEditorCurrentEdits(messageData);

                  const changeRequestApprovalMessage: IMessageData = {
                    messageId: WsMessageEnum.ApproveChangeControl, 
                    author: messageData?.author,
                    message: `Change control approved!. Please wait...!`, // change
                    changeControlRequester: messageData?.changeControlRequester,
                    // editorContentEditsTracker // 
                  };

                  socket.send(JSON.stringify(changeRequestApprovalMessage));

                }

                if ( result?.isDenied ) {

                  const changeRequestDeniedMessage: IMessageData = {
                    messageId: WsMessageEnum.DeniedChangeControl, 
                    author: messageData?.author,
                    message: `Change control denied. Please try again later!`,
                    changeControlRequester: messageData?.changeControlRequester
                  };

                  socket.send(JSON.stringify(changeRequestDeniedMessage)) // send something

                }

              }
            }).catch( error => {
              console.log('error', error)
              const changeRequestDeniedMessage: IMessageData = {
                messageId: WsMessageEnum.DeniedChangeControl, 
                author: messageData?.author,
                message: `Change control denied. There was an error. Please try again!`,
                changeControlRequester: messageData?.changeControlRequester
              };

              socket.send(JSON.stringify(changeRequestDeniedMessage)) // send something
            });  
        }

    } catch ( error: any ) {
      console.log( 'handleChangeOfControl', error )
      throw error;
    }
  }

  displayChangeControlRequestDenialMessage(messageData: IMessageData) {
    try {
        if (!messageData) throw Error('updateSessionAuthor: MessageData is not defined!');

        const editor = document.getElementById('editor');

        if ( editor ) {

          Swal.fire({
            theme: 'auto',
            title:`${messageData?.changeControlRequester}`, // do something here
            text: `${messageData?.message}`,
            icon: 'info',
            showCancelButton: true
          });

        }

    } catch ( error: any ) {
      console.log( 'updateSessionAuthor', error )
      throw error;
    }
  }

  // work on this later --- works...might need a few tweaks...maybe.
  updateCursorLocationOnChangeOwnershipApproval(messageData: IMessageData) {
    try {
        const paragraphNode = document.getElementById( messageData?.paragraphNodeId! );
        if ( !paragraphNode ) throw Error('Paragraph node not found!');

        const selection = window.getSelection();
        if (!selection) throw Error('No selection data.');

        const serializedSelection: SerializedSelectionType = {
          startPath: [0],endPath: [0],
          startOffset: 0, endOffset: 0!
        };

        const range = replicateSelection( serializedSelection!, paragraphNode )!

        if (!range) throw Error('Range is not defined.');

        if ( range?.startContainer?.nodeName !== '#document' && range?.endContainer?.nodeName !== '#document' ) {
          range.setStartBefore(paragraphNode);
          range.setStartBefore(paragraphNode);
          range.collapse(false); // false: Collapses to the end.

          selection.removeAllRanges();
          selection.addRange(range);
        }

        // insertNode(selection, range, 'span', 'new-cursor', "afterend", 'false');
    } catch (error) {
      console.log('updateCursorLocationOnChangeOwnership: error', error);
      throw error;
    }
  }
  

}