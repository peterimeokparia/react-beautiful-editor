import { replicateSelection, serializeSelection } from "../../../helpers/nodeSelection";
import { getNodeIdByNodeName } from "../../../helpers/nodeTraversal";
import type { SerializedSelectionType } from "../../../types";

export default class CursorSelection {
    public focusedElement: HTMLElement | null;
    protected currentParagraphElementId: string | null;
    protected currentFocusedElementId: string | null;
    public serializedSelectionData: SerializedSelectionType | undefined;
    protected serializedSelectionDataValues: SerializedSelectionType | undefined;
    protected paragraphNode: HTMLElement | HTMLParagraphElement | undefined

    constructor() {
      this.focusedElement = null;
      this.currentParagraphElementId = null;
      this.currentFocusedElementId = null;
      this.serializedSelectionDataValues = undefined;
      this.serializedSelectionData = undefined;
      this.paragraphNode = undefined;
    }

    get selection() {
      return window.getSelection();
    } 

    get isCollapsedSelection() {
      return this.selection?.isCollapsed;
    }

    get serializedSelectionDataResult() {
      return this.serializedSelectionData!;
    }

    set serializedSelectionDataResult( serializedSelection: SerializedSelectionType | undefined ) {
      this.serializedSelectionData = serializedSelection!;
    }

    get serializedSelectionDataValue() {
      return this.serializedSelectionDataValues!;
    }

    set serializedSelectionDataValue( offSets: SerializedSelectionType | undefined ) {
      this.serializedSelectionDataValues = offSets!;
    }

    get paragraphElementId() {
      return this.currentParagraphElementId!;
    }

    set paragraphElementId( paragraphElementId: string ) {
      this.currentParagraphElementId = paragraphElementId!;
    }

    get paragraphNodeElement() {
      if (!this.paragraphNode!) {
        this.getCursorSelection();
      }
      return this.paragraphNode!;
    }

    set paragraphNodeElement( paragraphNode: ( HTMLElement | HTMLParagraphElement | undefined) ) {
      this.paragraphNode = paragraphNode!;
    }

    get focusedElementId() {
      return this.currentFocusedElementId!;
    }

    set focusedElementId( focusedElementId: string ) {
      this.currentFocusedElementId = focusedElementId!;
    }

    getCursorSelection() {
      try {
          const selection = this.selection;
          if (!selection) throw Error( 'Selection is not set!' );

          this.paragraphElementId = getNodeIdByNodeName(selection?.anchorNode!, 'P')!
          if ( this.paragraphElementId )  {

            const paragraphNode = document.getElementById(this.paragraphElementId!);
            if ( !paragraphNode ) throw Error('getCursorSelection: paragraphNode is not defined!');

            paragraphNode.normalize();

            this.paragraphNodeElement = paragraphNode;
          }
          return selection;
        } catch (error) {
            console.log( 'Error: getCursorSelection', error );
          throw error;
        }
    }
    
    getCursorSelectionRange() {
      try {
          const selection = this.selection;
          if (!selection) throw Error('Selection is not set!');
          if (this.selection.rangeCount === 0) throw Error( 'Selection range is not set!' );
          return selection?.getRangeAt(0);
      } catch (error) {
          console.log( 'Error: getCursorSelection', error )
        throw error;
      }
    }

        
    handleSelectionEvents(): SerializedSelectionType | undefined {
      try {
          const selection = this.selection;
          if (!selection) throw Error(`handleSelectionEvents: selection not set.`);

          this.paragraphNodeElement?.normalize()!
              
          const range = selection?.getRangeAt(0);
          if (!range) throw Error(`handleSelectionEvents: range is not defined.`);

          this.serializedSelectionDataResult = serializeSelection(selection, this.paragraphNodeElement!)!;
          if (!this.serializedSelectionDataResult) throw Error(`handleSelectionEvents: serializedSelectionData is not defined.`);

          this.serializedSelectionDataValue = { 
            startPath: this.serializedSelectionDataResult?.startPath, 
            endPath: this.serializedSelectionDataResult?.endPath, 
            startOffset: this.serializedSelectionDataResult?.startOffset, 
            endOffset: this.serializedSelectionDataResult?.endOffset,
            range
          };
            
          return {...this.serializedSelectionDataResult, range };
      } catch (error) {
          console.log('error handleSelectionEvents', error);
          throw error;
      }
    }

    handleReplicateSelection(serializedSelectionData: SerializedSelectionType, paragraphNode: HTMLElement | Node | undefined) {
      let rangeResult: Range | undefined;
      try {
          if (!paragraphNode) throw Error('paragraphNode not set!')
          if (!serializedSelectionData?.startPath || serializedSelectionData?.startPath?.length === 0) throw Error('startPath not set!');
          if (!serializedSelectionData?.endPath || serializedSelectionData?.endPath?.length === 0) throw Error('endPath not set!');
  
          rangeResult = replicateSelection( serializedSelectionData, paragraphNode );
      } catch (error) {
          console.log('handleReplicateSelection', error);
          rangeResult = replicateSelection( serializedSelectionData, paragraphNode! );    
      }
      return rangeResult;
    }


}