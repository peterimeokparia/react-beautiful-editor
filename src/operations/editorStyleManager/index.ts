import EditorStateManager from "../editorStateManager";

export default class EditorStyleManager  {        
     protected editorStateManager: EditorStateManager;
      constructor( editorStateManager: EditorStateManager ) {
        this.editorStateManager = editorStateManager;
      }

    updateParagraphNodeClassName( focusedNodeId: string, className: string ) {
      try {
        if ( !focusedNodeId ) throw Error('updateNodeClassName: focusedNodeId not set.');
        if ( !className ) throw Error('updateNodeClassName: className not set.');

        const elementsWithCursor = Array.from(document.getElementsByClassName('cursor'));
        elementsWithCursor.forEach(element => {
          if (element.classList.contains('cursor')) {
            element.classList.remove( className );
          }
        });

        const focusedNodeElement = document.getElementById( focusedNodeId );
        if ( !focusedNodeElement ) throw Error('updateNodeClassName: Can not add classList to missing elementNode.');
        focusedNodeElement.classList.add( className );
      } catch (error: any) {
        console.log('updateNodeClassName', error);
        throw error;
      }
    }

}