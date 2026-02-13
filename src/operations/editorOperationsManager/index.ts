import type { IMessageData, IMultipleChoice, IMultipleChoiceParagraphBlock, IParagraphBlock } from "../../types";
import EditorKeyboardEventListener from "../editorKeyboardEventListener";
import EditorCursorPositionManager from "../editorCursorPositionManager";
import EditorMolecularFormulaNodeManager from "../editorMolecularFormulaNodeManager";
import EditorParagraphNodeManager from "../editorParagraphNodeManager";
import EditorSelectionNodeDecoratorManager from "../editorSelectionNodeDecoratorManager";
import EditorSelectionNodeDecoratorEventListener from "../editorSelectionNodeDecoratorManager/listeners";
import EditorTextEditsManager from "../editorTextEditManager";
import EditorParagraphNodeMouseEventListener from "../editorParagraphNodeManager/listeners/editorParagraphNodeMouseEventListener";
import FileUpload from "../../frontEnd/components/helpers/fileUpload";

export default class EditorOperationsManager {
    protected _author: string | undefined;
    protected _cursorPositionManager: EditorCursorPositionManager | undefined;    
    protected _paragraphNodeManager: EditorParagraphNodeManager | undefined;  
    protected _stemNodeManager: EditorMolecularFormulaNodeManager | undefined;   
    protected _selectionNodeDecoratorManager: EditorSelectionNodeDecoratorManager | undefined;    
    protected _textEditManager: EditorTextEditsManager | undefined;  
    protected _decoratorManagerListener: EditorSelectionNodeDecoratorEventListener | undefined;
    protected _mouseEventListener: EditorParagraphNodeMouseEventListener | undefined;   
    protected _fileUpload: FileUpload | undefined;
    protected _selectedParentBlock: IParagraphBlock | IMultipleChoiceParagraphBlock | undefined;
    protected _selectedChildBlock: IMultipleChoice | undefined;
    protected _keyboardEventListener: EditorKeyboardEventListener | undefined;

    constructor( 
      author: string, 
      handleSelectionData: (selectionData: IMessageData) => void, 
      handleCursor: (clickData: IMessageData) => void 
    ) {
      this._author = author;
      this._cursorPositionManager = new EditorCursorPositionManager();
      this._paragraphNodeManager = new EditorParagraphNodeManager( this._cursorPositionManager );
      this._stemNodeManager = new EditorMolecularFormulaNodeManager();
      this._selectionNodeDecoratorManager = new EditorSelectionNodeDecoratorManager( this._cursorPositionManager );
      this._textEditManager = new EditorTextEditsManager( author!, this._cursorPositionManager );
      this._keyboardEventListener = new EditorKeyboardEventListener(author!, this.cursorPositionManager);
      this._fileUpload = new FileUpload();
      this._decoratorManagerListener = new EditorSelectionNodeDecoratorEventListener( author!, this._selectionNodeDecoratorManager,
        this._paragraphNodeManager, this._cursorPositionManager, handleSelectionData
      );
      this._mouseEventListener = new EditorParagraphNodeMouseEventListener( 
        author!, this._paragraphNodeManager, this._cursorPositionManager, handleCursor
      );
    }

    get cursorPositionManager() {
      return this._cursorPositionManager!;
    }

    get paragraphNodeManager() {
      return this._paragraphNodeManager!;
    }

    get stemNodeManager() {
      return this._stemNodeManager!;
    }

    get selectionNodeDecoratorManager() {
      return this._selectionNodeDecoratorManager!;
    }

    get textEditManager() {
      return this._textEditManager!;
    }

    get decoratorManagerListener() {
      return this._decoratorManagerListener!;
    }

    get mouseEventListener() {
      return this._mouseEventListener!;
    }

    get fileUpload() {
      return this._fileUpload!;
    }

    get keyboardEventListener() {
      return this._keyboardEventListener;
    }

    get selectedParentBlock() {
      return this._selectedParentBlock!;
    }

    set selectedParentBlock( selectedParentBlock: IParagraphBlock | IMultipleChoiceParagraphBlock ) {
      this._selectedParentBlock = selectedParentBlock!;
    }

    get selectedChildBlock() {
      return this._selectedChildBlock!;
    }

    set selectedChildBlock( selectedChildBlock: IMultipleChoice | undefined ) {
      this._selectedParentBlock = selectedChildBlock!;
    }

}