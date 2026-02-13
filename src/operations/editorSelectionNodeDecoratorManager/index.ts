import type { IMessageData, SerializedSelectionType } from "../../types";
import type EditorCursorPositionManager from "../editorCursorPositionManager";
import { createDecorationData, decorateNodes, removeNodeDecoration } from "./listeners/handleHighLightNodeDecoration";
import { replicateSelection, getNodesFromReplicatedRangeData } from "../../helpers/nodeSelection";
import { cursorControlTreeWalker } from "../../helpers/nodeTraversal/treeWalker";
import { WsMessageEnum } from "../../enums";
import { getPathTo } from "../../helpers/nodeTraversal";
import EditorNodeManager from "../editorNodeManager";


export default class EditorSelectionNodeDecoratorManager extends EditorNodeManager {

  constructor( cursorPositionManager: EditorCursorPositionManager ) {
    super( cursorPositionManager );
  }

  handleWsMessage( message: IMessageData,  _editor?: HTMLElement ) {
    try {
        if ( !message ) throw Error(`EditorHighlightNodeDecoratorManager: 
          handleWsMessage: messageData not set.`);
            
        if ( message.messageId === WsMessageEnum.Selection )  
        this.handleClassListOnDecoratedNodesWithinParagraph( message );

    } catch ( error: any ) {
      console.log( 'EditorHighlightNodeDecoratorManager: handleWsMessage', error );
      throw error;
    }
  }


  handleClassListOnDecoratedNodesWithinParagraph(messageData: IMessageData) {
    try {
        if (!messageData) throw Error('messageData is not set!');;
        if (!messageData?.serializedSelectionData) throw Error('serializedSelectionData data not set!');

        const result = this.handleClassListDecoratedNodesWithinParagraph( messageData );
        if (!result) throw Error('result is not defined!');

        const { paragraphNode, payload, nodes } = result;

        decorateNodes(paragraphNode!, payload, nodes, messageData);

        return true;     
    } catch (error) {
      alert('error')
      console.log('error', error);
      throw error;
    }
  }

  handleClassListOnDecoratedNodesWithinParagraphRemoveNodeDecoration(messageData: IMessageData) {
    try {
        if (!messageData) throw Error('messageData is not set!');;
        if (!messageData?.serializedSelectionData) throw Error('serializedSelectionData data not set!');

        const result = this.handleClassListDecoratedNodesWithinParagraph( messageData );
        if (!result) throw Error('result is not defined!');

        const { paragraphNode, payload, range } = result;

        removeNodeDecoration(messageData.command!, paragraphNode!, payload, range);

        return true;     
    } catch (error) {
      alert('error')
      console.log('error', error);
      throw error;
    }
  }

  private handleClassListDecoratedNodesWithinParagraph(messageData: IMessageData) {
    try {
        if (!messageData) throw Error('messageData is NOT DEFINED!');

        const paragraphNode = document?.getElementById( messageData?.paragraphNodeId! ) as unknown as HTMLParagraphElement;
        if (!paragraphNode || (paragraphNode as Node)?.nodeName === 'DIV') throw Error('paragraphNode is not defined!');

        paragraphNode?.normalize(); // remove

        const range = replicateSelection(messageData?.serializedSelectionData!, paragraphNode)!
        if ( !range ) throw Error('replicationSelection range is not defined.');

        const nodes = getNodesFromReplicatedRangeData(range, cursorControlTreeWalker(paragraphNode!, range))!; 
        if ( !nodes || nodes?.length === 0 ) throw Error('There are no nodes in selection');
       
        const payload = createDecorationData(nodes, messageData?.paragraphNodeId!, messageData?.command!);
        if ( !payload ) throw Error('There is no payload data: createHighlightData');

        return {
          paragraphNode, range, nodes, payload
        }
    } catch (error) {
      console.log('handleClassListDecoratedNodesWithinParagraph', error);
      throw error;
    }
  }


  buildSpanIdCollection(paragraphNodeId: string, serializedSelectionData: SerializedSelectionType) {
      const spanNodeIdCollection: { path: number[], nodeText: string|null, spanId: string }[] = [];
      try {
          const paragraphNode = document?.getElementById(paragraphNodeId);
          if ( !paragraphNode ) throw Error('buildSpanIdCollection: paragraphNode is not set!')
          
          const range = replicateSelection(serializedSelectionData!, paragraphNode)!
          if ( !range ) throw Error('buildSpanIdCollection: range is not defined!');
  
          const nodes = getNodesFromReplicatedRangeData(range, cursorControlTreeWalker(paragraphNode, range))!; 
          if ( !nodes || nodes?.length === 0 ) throw Error('buildSpanIdCollection: There are no nodes in selection');
  
          nodes.forEach(node => {
              const path = getPathTo(node, paragraphNode);
              const textNodeWithNoSpanParent = (!(node?.parentElement?.id) || (node?.nodeName !== 'P'));
              if ( textNodeWithNoSpanParent ) {
                spanNodeIdCollection.push({ path, nodeText: node?.textContent, spanId: crypto.randomUUID() });
              }
          });
              
          return spanNodeIdCollection;
      } catch (error) {
          console.log('buildSpanIdCollection', error);
          throw error;
      }
  }

} 