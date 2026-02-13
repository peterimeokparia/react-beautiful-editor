
import { EditOperationElementTypeEnum } from "../../enums";
import type { ICurrentAuthorEditorState, IEditDiff, IEdits, IMessageData, TextEditProps } from "../../types";
import EditorCursorPositionManager from "../editorCursorPositionManager";
import EditConfigurationManager from "./helpers/editConfigurationManager";


export default class EditorTextEditsManager {

    private author: string | null = null;
    private currentAuthorEditState: ICurrentAuthorEditorState[];
    private editorsEdits: { data: string; offSet: number; }[] = [];
    private cursorManager: EditorCursorPositionManager;
    private editConfigurationManager: EditConfigurationManager;
    private _initialTextContent: Array<{text: string,  offset: number}>;
    private _editDiff: IEditDiff[];
    public _sessionStorageKey: string | null; // change accessibility!!!!
    public _edits: IEdits[];

 
    constructor( 
        author: string,
        cursorManager: EditorCursorPositionManager
    ) {
      this.editConfigurationManager = new EditConfigurationManager();
      this.currentAuthorEditState = [];
      this.author = author;
      this.cursorManager = cursorManager;
      this._initialTextContent = [];
      this._editDiff = [];
      this._edits = [];
      this._sessionStorageKey = null;
    }

    get editorCurrentAuthorEditorState(){
      return this.currentAuthorEditState;
    }

    set editorCurrentAuthorEditorState( currentAuthorEditorState: ICurrentAuthorEditorState[] ){
      this.currentAuthorEditState = currentAuthorEditorState;
    }

    get editorCurrentAuthor(){
      return this.author;
    }

    set editorCurrentAuthor( currentAuthor: string | null ){
      this.author = currentAuthor;
    }

    set editorCurrentAuthorEdits( authorEdits: { data: string; offSet: number; } ){
      this.editorsEdits.push( authorEdits )
    }

    get edits(){
      return this._edits;
    }

    set edits( edits: IEdits[] ) {
      this._edits = edits;
    }

    get editDiff(){
      return this._editDiff;
    }

    private set editDiff( diff: IEditDiff[] ) {
      this._editDiff = diff;
    }

    get initialTextContent(){
      return this._initialTextContent;
    }

    private set initialTextContent( initialText: Array<{ text: string, offset: number }> ) {
      this._initialTextContent = initialText;
    }

    get sessionStorageKey(){
      return this._sessionStorageKey;
    }

    private set sessionStorageKey( editStateSessionStorageKey: string | null ) {
      this._sessionStorageKey = editStateSessionStorageKey;
    }


    getAuthor( messageData: IMessageData ) {
      try {
          if (!messageData) throw Error('updateSessionAuthor: MessageData is not defined!');

          this.author = messageData?.author!;
      } catch ( error: any ) {
        console.log( 'updateSessionAuthor', error )
        throw error;
      }
    }


    isEditOperation( range: Range, currentParagraph: HTMLElement, cursorManager: EditorCursorPositionManager ) {
      try {
          if (!range) throw Error('range is not defined!')
          if (!currentParagraph) throw Error('currentParagraph is not defined!');
          if (!cursorManager) throw Error('cursorManager is not defined!');

          const cursorCaretOffset = cursorManager.cursorCaret.cursorPosition?.caretOffset!;

          return ( cursorCaretOffset >= range.startOffset &&   
            cursorCaretOffset! <= range.endOffset
          );

      } catch (error) {
          console.log('isEditOperation', error)
          throw error;
      }
    }


    checkForSavedEditState( paragraphId: string ) {
      try {
          if ( !paragraphId ) throw Error('paragraphId is not defined!');

          this.sessionStorageKey = `editState-${paragraphId}-${this.author!}`;

          const result = sessionStorage.getItem( this.sessionStorageKey );

          if ( result ) {

            this.currentAuthorEditState = JSON.parse( result ) as unknown as ICurrentAuthorEditorState[];

            return this.currentAuthorEditState;
          }     

          return undefined;

      } catch (error) {
          console.log('isEditOperation', error)
          throw error;
      }
    }


    async addNewEditByAuthor( paragraphId: string, startOffset: number ) {
      try {
          if ( !paragraphId ) throw Error('paragraphId is not defined!');
          if ( !startOffset || typeof startOffset !== 'number' ) throw Error('startOffset is not defined!');

          let newEditorStateResult = await this.editConfigurationManager?.
            generateCurrentAuthorEditorState( this.getTextEditProps( paragraphId, startOffset ) );

          if ( !newEditorStateResult ) throw Error( 'editsByAuthor is not defined. Can not save edits' );

          this.editorCurrentAuthorEditorState!.splice( 0, 1, newEditorStateResult );

          sessionStorage.setItem( this.getSessionKey( paragraphId ), JSON.stringify( this.editorCurrentAuthorEditorState ) );
          this.sessionStorageKey = this.getSessionKey( paragraphId );
          //sessionStorage & db to persist.
          
      } catch (error) {
          console.log('addNewEditsByAuthor', error);
          throw error;
      }
    }


    async updateExistingEditsByAuthor( currentAuthorEditorState: ICurrentAuthorEditorState, paragraphId: string, startOffset: number ) {
      try {
          if ( !currentAuthorEditorState ) throw Error('currentAuthorEditorState is not defined!');
          if ( !paragraphId ) throw Error('paragraphId is not defined!');
          if ( !startOffset ) throw Error('startOffset is not defined!');
          if ( !this.sessionStorageKey ) throw Error(`SessionstorageKey is not defined!`);
          
          let updatedEditorStateResult = await this.editConfigurationManager?.
            generateCurrentAuthorEditorState( this.getTextEditProps( paragraphId, startOffset ), currentAuthorEditorState );

          if ( !updatedEditorStateResult ) throw Error('updatedCurrentAuthorEditorStateResult is not defined. Can not save edits');

          this.editorCurrentAuthorEditorState!.splice( 0, 1, updatedEditorStateResult );

          sessionStorage.setItem( this.sessionStorageKey,  JSON.stringify( this.editorCurrentAuthorEditorState ) );

      } catch (error) {
    
        console.log( 'updateExistingEditsByAuthor :error', error );

        if ( (error as unknown as Error)?.message?.toLowerCase().includes(`SessionstorageKey is not defined!`) ) {
          const key = this.getSessionKey( paragraphId );
          sessionStorage.setItem( key,  JSON.stringify( this.editorCurrentAuthorEditorState ) );
          this.sessionStorageKey = key;
          return;
        }
        throw error;
      }
    }


    private getTextEditProps( paragraphId: string, startOffset: number ):TextEditProps {
      try {
          if ( !paragraphId ) throw Error( 'getTextEditProps: paragraphId is not defined!' );
          if ( !startOffset || typeof startOffset !== 'number' ) throw Error( 'paragraphId is not defined!' );
          return {
            author: this.author!,
            type: EditOperationElementTypeEnum.Text,
            initialTextContent: this.initialTextContent[0].text,
            paragraphId,
            startOffset,
            endOffset: this.cursorManager.cursorCaret.cursorPosition?.caretOffset!
          };
      } catch (error) {
        console.log('getTextEditProps: error', error);
        throw error;
      }
    }


    private getSessionKey( paragraphId: string ) {
      try {
          if ( !paragraphId ) throw Error('getSessionKey: paragraphId is not defined!');
          return `editState-${paragraphId}-${this.author!}`
      } catch (error) {
          console.log('getSessionKey', error);
          throw error;
      }
    }

}

