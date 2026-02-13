import type { MutationObserChangeLog, MutationObserverConfig } from "../../../../types";
import type EditorCursorPositionManager from "../../../editorCursorPositionManager";
import { mutationObserverHelper } from "..";


export default class EditorEditMutationObserverManager {
    private author: string | null = null;
    private cursorManager: EditorCursorPositionManager;

    constructor( 
        author: string,
        cursorManager: EditorCursorPositionManager
    ) {
        this.author = author;
        this.cursorManager = cursorManager;
    }

    handleEditorMutationObserver( targetNode: HTMLElement | Node, mutationObserverConfig: MutationObserverConfig,  changeLog: MutationObserChangeLog ) {
      try {
          const mutatationObserver = new MutationObserver(( 
            mutationRecord: MutationRecord[],
            mutationObserver: MutationObserver ) => mutationObserverHelper(mutationRecord, mutationObserver)(changeLog)
          );
          
          if ( mutatationObserver ) {
            mutatationObserver.observe(targetNode, mutationObserverConfig);
          }
      } catch (error) {
        console.log('handleEditorChangesObserver', error);
        throw error;
      }
    }

   
}