import { isEqual } from "lodash";

export default class EditorStateManager {

    private historyStackIndex: number;
    private currentEditorState: string[];
    
    constructor() {
      this.historyStackIndex = -1;
      this.currentEditorState = [];
    }

    get editorState() {
      return this.currentEditorState;
    }

    private set editorState(currentState: string[]) {
      this.currentEditorState = currentState;
    }

    get getHistoryStackIndexValue() {
      console.log('getHistoryStackIndexValue', this.historyStackIndex)
      return this.historyStackIndex;
    }

    set setHistoryStackIndexValue(value: number) {
      this.historyStackIndex = value;
      console.log('setHistoryStackIndexValue', this.historyStackIndex)
    }

    handleEditorState( editor: HTMLElement, timeOut = 10000 ) {
      try {
          let handler: NodeJS.Timeout | undefined = undefined;
          const isEqualState = isEqual(this.editorState[0], editor?.innerHTML);
          if ( editor && !isEqualState ) {
            if (handler) {
              clearTimeout(handler);
            }
            handler = setTimeout(() => {    
              this.saveEditorState( editor );
            }, timeOut );
          }
      } catch (error) {
        console.log('handleEditorState: error', error);
        throw error;
      }
    }

    // TEST
    handler: NodeJS.Timeout | undefined = undefined;
    private saveEditorState(editor: HTMLElement) {
      try {
          // if (this.handler) {
          //   clearTimeout(this.handler);
          // }
          
          // this.handler = setTimeout(() => {   
          //   const isSameState = isEqual(this.editorState[0], editor?.innerHTML);
          //   if ( !isSameState ) {
          //     this.currentEditorState.splice(0, 0, editor?.innerHTML);
          //     this.editorState = this.currentEditorState;
          //     sessionStorage.setItem('currentEditorState', JSON.stringify(editor?.innerHTML));
          //     console.log('saving editor state...')
          //   }
          // }, 20000 );

      } catch (error) {
          throw error;
      }
    }
}