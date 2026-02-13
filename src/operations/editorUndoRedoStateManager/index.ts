import type { IMessageData } from "../../types";
import { WsMessageEnum } from "../../enums";
import EditorImageNodeManager from "../editorImageNodeManager";
import EditorParagraphNodeManager from "../editorParagraphNodeManager";
import EditorStateManager from "../editorStateManager";

export default class EditorUndoRedoStateManager {
    protected editorStateManager: EditorStateManager;
    private editorParagraphNodeManager: EditorParagraphNodeManager;
    private editorImageNodeManager: EditorImageNodeManager;
    
    constructor( 
      editorStateManager: EditorStateManager,
      editorParagraphNodeManager: EditorParagraphNodeManager,
      editorImageNodeManager: EditorImageNodeManager
    ) {
      this.editorStateManager = editorStateManager;
      this.editorParagraphNodeManager = editorParagraphNodeManager;
      this.editorImageNodeManager = editorImageNodeManager; 
    }

    // user can commit to state : NOTE
    saveEditorUpdatesToUndoStack( message: IMessageData, undoStackState: IMessageData[],  setUndoStackState: React.Dispatch<React.SetStateAction<IMessageData[]>>   ) {
      try {
          if ( !message ) return;

          if ( message?.messageId === WsMessageEnum.ContentInput || message?.messageId === WsMessageEnum.ImageUpload ) { // change
            undoStackState.push( message );
            setUndoStackState( undoStackState );
            sessionStorage.setItem('editorState', JSON.stringify(undoStackState));
          }

      } catch (error: any) {
        console.log('saveEditorUpdatesToUndoStack', error)
        throw error;
      }
    }
 
    handleUndo( undoStackState: IMessageData[], redoStackState: IMessageData[], setUndoStackState: React.Dispatch<React.SetStateAction<IMessageData[]>>, setRedoStackState: React.Dispatch<React.SetStateAction<IMessageData[]>> ) {
      try {
          if ( undoStackState?.length < 0  ) return;

          const editor = document.getElementById('editor');
          if ( !editor ) throw Error('handleUndo: editor not set.');

          const undoMessage = undoStackState.pop();
          if ( !undoMessage ) {
            this.handleEmptyEditorContentUndo( editor, redoStackState );
            return;
          }
         
          setUndoStackState( undoStackState );

          this.editorParagraphNodeManager.handleWsMessage( editor,  undoMessage! ); 
          this.editorImageNodeManager.handleWsMessage( editor,  undoMessage! );

          redoStackState.push( undoMessage ); 
          setRedoStackState( redoStackState );

      } catch (error: any) {
          console.log(error)
          throw error;
      }
    }

    handleRedo( undoStackState: IMessageData[], redoStackState: IMessageData[], setUndoStackState: React.Dispatch<React.SetStateAction<IMessageData[]>>, setRedoStackState: React.Dispatch<React.SetStateAction<IMessageData[]>> ) {
      try {
          if ( redoStackState?.length < 0  ) return;

          const editor = document.getElementById('editor');
          if ( !editor ) throw Error('handleRedo: editor not set.');
         
          const redoMessage = redoStackState.pop();
          if ( !redoMessage ) return;
    
          setRedoStackState( redoStackState );

          this.editorParagraphNodeManager.handleWsMessage( editor,  redoMessage! );
          this.editorImageNodeManager.handleWsMessage( editor,  redoMessage! );

          undoStackState.push( redoMessage ); 
          setUndoStackState( undoStackState );

      } catch (error: any) {
          console.log(error)
          throw error;
      }
    }

    private handleEmptyEditorContentUndo( editor: HTMLElement, redoStackState: IMessageData[] ) {
      try {
          const lastNodeData = redoStackState[redoStackState.length - 1];
          if ( lastNodeData?.messageId === WsMessageEnum.ContentInput ) {
            this.editorParagraphNodeManager.handleWsMessage( editor,  { ...lastNodeData, startContainerContent: "" } );
          }
          
      } catch (error) {
        console.log('handleEmptyEditorContentUndo', error);
        throw error;
      }
    }

}