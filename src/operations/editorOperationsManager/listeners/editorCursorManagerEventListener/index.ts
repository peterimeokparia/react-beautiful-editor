
import type EditorCursorPositionManager from "../..";
import type EditorStateManager from "../../../editorStateManager";

interface IHandleEditorStateListener {
    (editor: HTMLElement, editorStateManager: EditorStateManager): any
};

interface IHandleCursorListener {
    (editor: HTMLElement, cursorManager: EditorCursorPositionManager ): any
};

export default class EditorCursorManagerEventListener {
    private editor: HTMLElement;
    private cursorManager: EditorCursorPositionManager;
    private stateManager: EditorStateManager;

    constructor(
        editor: HTMLElement,
        cursorManager: EditorCursorPositionManager, 
        stateManager: EditorStateManager, 
    ) {
        this.editor = editor;
        this.cursorManager = cursorManager;
        this.stateManager = stateManager;
    } 

    handleEditorState() {
        try {
            if ( !this.editor ) throw Error('handleEditorState: editor is not defined!');

            const runHandler = (ev: Event) => {
                const res: IHandleEditorStateListener = this.handleSavingEditorState(ev);
                if (typeof res === 'function') {
                    res(this.editor, this.stateManager)
                }
            };

            this.editor.addEventListener("focusin",(ev: Event) => runHandler(ev));
            this.editor.addEventListener("input",(ev: Event) => runHandler(ev));
            this.editor.addEventListener("click", (ev: Event) => runHandler(ev));
            this.editor.addEventListener("load",(ev: Event) => runHandler(ev));
            this.editor.addEventListener("change",(ev: Event) => runHandler(ev));

        } catch (error) {
            console.log('handleEditorState', error)
            throw error;
        }
    }

    handleCursorPosition() {
        try {
            if ( !this.editor ) throw Error('handleCursorPosition: editor is not defined!');
   
            const runHandler = (ev: Event) => {
                const res: IHandleCursorListener = this.handleCursorPositionListeners(ev);
                if (typeof res === 'function') {
                    res(this.editor, this.cursorManager);
                }
            };

            this.editor.addEventListener("focusin",(ev: Event) => runHandler(ev) );
            this.editor.addEventListener("input", (ev: Event) => runHandler(ev) );
            this.editor.addEventListener("click", (ev: Event) => runHandler(ev) );
            this.editor.addEventListener("load", (ev: Event) => runHandler(ev) );
            this.editor.addEventListener("change", (ev: Event) => runHandler(ev) );

        } catch (error) {
            console.log('handleCursorPosition', error);
            throw error;
        }
    }

    handleCursorPositionListeners( ev: FocusEvent | MouseEvent | Event | KeyboardEvent ) {
        let handler: NodeJS.Timeout | undefined = undefined; 
        try {
            if ( !ev ) throw Error('Event is not defined!');

            return function ( editor: HTMLElement, cursorManager: EditorCursorPositionManager ) {
                if ( !editor ) throw Error('Editor is not defined!');
                if ( !cursorManager ) throw Error('CursorManager is not defined!');

                let target = ev.target;
                if ( target ) {
                    cursorManager.cursorSelection.focusedElement = target as unknown as HTMLElement;
                    if (handler) {
                        clearTimeout(handler); 
                    }
                    handler = setTimeout(() => {
                        cursorManager.cursorCaret.cursorPosition!.caretOffset! =  cursorManager.cursorCaret.getCaretPositionOffset(editor);
                    }, 250 );
                }
            }       
        } catch (error) {
            console.log('handleCursorPositionListeners', error);
            throw error;
        }
    }

    handleSavingEditorState ( ev: FocusEvent | MouseEvent | Event | KeyboardEvent) {
        try {
            if ( !ev ) throw Error('Event is not defined!');
        
            return function( editor: HTMLElement,  editorStateManager: EditorStateManager  ) {
                if ( !editor ) throw Error('Editor is not defined!');
                if ( !editorStateManager ) throw Error('editorStateManager is not defined!');
    
                editorStateManager.handleEditorState( editor );
            }
        } catch (error) {
            console.log('handleSavingEditorState', error);
            throw error;
        }
    }

}