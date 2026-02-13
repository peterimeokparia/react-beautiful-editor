import { replicateSelection, serializeSelection } from "../../../helpers/nodeSelection";
import { getNodeIdByNodeName } from "../../../helpers/nodeTraversal";
import type { SerializedSelectionType } from "../../../types";

export default class CursorSelection {
    public focusedElement: HTMLElement | null;
    public currentParagraphElementId: string | null;
    public currentFocusedElementId: string | null;
    public serializedSelectionData: SerializedSelectionType | undefined;
    protected serializedSelectionDataValues: SerializedSelectionType | undefined;

    constructor() {
      this.focusedElement = null;
      this.currentParagraphElementId = null;
      this.currentFocusedElementId = null;
      this.serializedSelectionDataValues = undefined;
      this.serializedSelectionData = undefined;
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

          const paragraphNode = document.getElementById(getNodeIdByNodeName(selection?.anchorNode!, 'P')!);

          if ( !paragraphNode ) throw Error('getCursorSelection: paragraphNode is not defined!');
          this.paragraphElementId = paragraphNode?.id!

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

          const paragraphNode = document.getElementById(getNodeIdByNodeName(selection?.anchorNode!, 'P')!);
          if ( !paragraphNode ) throw Error('handleSelectionEvents: paragraphNode is not defined!');

          this.paragraphElementId = paragraphNode?.id!

          paragraphNode?.normalize()!
              
          const range = selection?.getRangeAt(0);
          if (!range) throw Error(`handleSelectionEvents: range is not defined.`);

          this.serializedSelectionDataResult = serializeSelection(selection, paragraphNode!)!;
          if (!this.serializedSelectionDataResult) throw Error(`handleSelectionEvents: serializedSelectionData is not defined.`);

          this.serializedSelectionDataValue = { 
            startPath: this.serializedSelectionDataResult?.startPath, 
            endPath: this.serializedSelectionDataResult?.endPath, 
            startOffset: this.serializedSelectionDataResult?.startOffset, 
            endOffset: this.serializedSelectionDataResult?.endOffset
          };
            
          return this.serializedSelectionDataResult;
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