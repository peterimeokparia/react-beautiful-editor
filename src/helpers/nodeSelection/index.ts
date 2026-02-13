import type { SerializedSelectionType } from "../../types";
import { getPathTo, getNodeFromPath } from "../nodeTraversal";
import { errorMessages } from "./constants";


export function serializeSelection(selection: Selection, paragraphNode: HTMLElement | Node) {
  try {
        const range = selection.getRangeAt(0);
        const serializedResult = {
            range,
            startPath: getPathTo(range.startContainer, paragraphNode),
            startOffset: range.startOffset,
            endPath: getPathTo(range.endContainer, paragraphNode),
            endOffset: range.endOffset
        };
        
        return serializedResult;
  } catch (error) {
    console.log('serializeSelection: error', error);
    throw error;
  }
}

export function replicateSelection(serializedSelectionData: SerializedSelectionType, paragraphNode: HTMLElement | Node) {
        let rangeResult: Range | undefined;
    try {
        if ( !paragraphNode ) throw Error('paragraphNode not set!');
        if ((!(serializedSelectionData?.startPath) || serializedSelectionData?.startPath?.length === 0)) throw Error('startPath not set!');
        if ((!(serializedSelectionData?.endPath) || serializedSelectionData?.endPath?.length === 0)) throw Error('endPath not set!');

        rangeResult = getReplicationRangeResult(serializedSelectionData, paragraphNode);
    } catch (error) {
        rangeResult = getReplicationRangeResult(serializedSelectionData, paragraphNode);    
    }
    return rangeResult;
}


export function getReplicationRangeResult( serializedSelectionData: SerializedSelectionType, paragraphNode: HTMLElement | Node  | undefined ) {
    try {
        if ( !serializedSelectionData ) throw Error('serializedSelectionData is not defined!');
        if ( !paragraphNode ) throw Error('paragraphNode is not defined!');

        paragraphNode.normalize();
    
        // const startNode = getNodeFromPath(serializedSelectionData!.startPath!, paragraphNode!);
        // if (!startNode) throw Error(`startNode not set! ${JSON.stringify(serializedSelectionData)} ${JSON.stringify(serializedSelectionData.startPath)}`);

        // const endNode = getNodeFromPath(serializedSelectionData!.endPath!, paragraphNode!);
        // if (!endNode) throw Error(`endNode not set! ${JSON.stringify(serializedSelectionData)} ${JSON.stringify(serializedSelectionData.endPath)}`);

        // const range = document.createRange();
        // if (!range) throw Error('range not set!');

        // // paragraphNode.normalize();

        // console.log('serializedSelectionData', serializedSelectionData, serializedSelectionData?.range,  serializedSelectionData.startOffset)

        // range.setStart( startNode?.firstChild! ?? startNode, serializedSelectionData.startOffset  );
        // range.setEnd(  endNode?.firstChild! ?? endNode, serializedSelectionData.endOffset );

        // paragraphNode.normalize();

        // let startNodeToGet = getContainerNode(serializedSelectionData.startPath!, paragraphNode!);
        // if (!startNodeToGet) throw Error(`startNodeToGet not set! ${JSON.stringify(serializedSelectionData)} ${JSON.stringify(serializedSelectionData.startPath)}`);

        // let endNodeToGet = getContainerNode(serializedSelectionData.endPath!, paragraphNode!);
        // if (!endNodeToGet) throw Error(`endNodeToGet not set! ${JSON.stringify(serializedSelectionData)} ${JSON.stringify(serializedSelectionData.startPath)}`); 

        // range.setStart( ( !(startNode?.firstChild?.nodeName!) ? startNode : startNode!.firstChild! ), (   !(startNode?.firstChild?.nodeName!) ? serializedSelectionData.startOffset   : serializedSelectionData.startOffset  ) );
        // range.setEnd( ( !(endNode?.firstChild?.nodeName!) ? endNode : endNode!.firstChild! ), ( !(startNode?.firstChild?.nodeName!) ?  serializedSelectionData.endOffset : serializedSelectionData.endOffset ) );

        // return range;

        return serializedSelectionData?.range

    } catch (error) {

        console.log('getReplicationRangeResult', error)

        const startNode = getNodeFromPath(serializedSelectionData!.startPath!, paragraphNode!);
        const endNode = getNodeFromPath(serializedSelectionData!.endPath!, paragraphNode!);
        const range = document.createRange();

        let errorMessage = (error as Error)?.message;
        if (errorMessage?.includes( errorMessages.nodeNotSet.startNode ) || 
            errorMessage?.includes( errorMessages.nodeNotSet.endNode )) {
            if ( startNode && endNode ) { 
                range.setStart(startNode, serializedSelectionData!.startOffset-1);
                range.setEnd(endNode, serializedSelectionData!.endOffset-2);
                if (range?.startContainer && range?.endContainer) {
                    return range;
                } 
            }
            return range;

        } else if (errorMessage?.includes( errorMessages.rangeContainers.setStart ) || 
            ((errorMessage?.includes( errorMessages.rangeContainers.setStart ) && 
                errorMessage?.includes( errorMessages.rangeContainers.nodeLength ))) || 
            ((errorMessage?.includes( errorMessages.rangeContainers.setEnd )) || 
                (errorMessage?.includes( errorMessages.rangeContainers.setEnd ) &&
             errorMessage?.includes( errorMessages.rangeContainers.nodeLength )))
            ) {
                range.setStart(startNode!, serializedSelectionData!.startOffset-2);
                range.setEnd(endNode!, serializedSelectionData!.endOffset-2);
                if (range?.startContainer && range?.endContainer) {
                    return range;
                } 
                return range;
                
        } else {
            console.log('getReplicationRangeResult! error', error);
            throw error;
        }
    }
};

function getContainerNode ( path: number[], containerNode: HTMLElement | Node ) {
    console.log('getContainerNode entry', path, containerNode)
        let nodeToGet: Node;
    try {
        if ( !path ) throw Error('Path is not defined!');
        if ( !containerNode ) throw Error('containerNode is not defined!');

        nodeToGet = containerNode;
        for ( const index of path! ) {
            if ( nodeToGet.hasChildNodes() ) {
                nodeToGet = nodeToGet.childNodes[index];
            } 
        }
        console.log('nodeToGet?.nodeName', nodeToGet?.nodeName, nodeToGet, nodeToGet?.textContent, nodeToGet?.firstChild!)
        return  ( nodeToGet?.nodeName === `#text` ) ? nodeToGet : nodeToGet?.firstChild!;
    } catch (error) {
        console.log('getRangeContainerNode', error)
        throw error;
    }
}

export function getNodesFromReplicatedRangeData(range: Range, treeWalker: TreeWalker) {
    const nodes: Node[] = [];
   try {
        if (!treeWalker)  throw Error('Treewalker not set...range');

        let currentNode = range.startContainer;
        if ( currentNode?.textContent?.length === 0 ) return;

        if (currentNode?.nodeType === Node.TEXT_NODE && range.startOffset > 0) {
            const textNode = document.createTextNode('dfdsf');
            currentNode = (currentNode as unknown as typeof textNode).splitText(range.startOffset);
        } 

        if ( treeWalker ) {
            while(treeWalker.nextNode()) {
                if ( treeWalker?.currentNode ) {
                    nodes.push(treeWalker?.currentNode);
                }
            };
        }

        if ( range.endContainer.nodeType === Node.TEXT_NODE && range?.endOffset < range?.endContainer?.textContent?.length! ) {
            const textNode = document.createTextNode('dfdsf');
            (range.endContainer as unknown as typeof textNode).splitText(range.endOffset);
        }
   } catch (error) {
        console.log('error: getNodesFromReplicatedRangeData', error)
        throw error;
   }
    return nodes;
};