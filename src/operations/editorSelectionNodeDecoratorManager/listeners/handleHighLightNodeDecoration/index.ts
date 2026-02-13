import type { IMessageData } from '../../../../types';
import { getElementPath, getNodeFromPath } from '../../../../helpers/nodeTraversal';

type Payload = {
    paragraphNodeId: string,
    path: number[],
    isText: boolean,
    isHighlighted: boolean | undefined,
    nodeId: string | undefined | null, 
    node: Node
}[];

type SpanNodeCreationProp = {
    tempSpan: HTMLSpanElement; 
    childNodeAsNode: Node; 
    command: string;
    range?: Range;
    selectedNodeAsNode?: Node;
};

export function createDecorationData(nodes: Node[], paragraphNodeId: string, command: string) {
    const payload: Payload = [];
    nodes.forEach(node => {
        const path = getElementPath( node, paragraphNodeId );
        payload.push({
            node,
            paragraphNodeId,
            path,
            isText: node.nodeType === Node.TEXT_NODE,
            isHighlighted: (node?.parentElement?.classList?.contains(command)),
            nodeId: node!.parentElement!.id
        });
    });
    return payload;
};

export function applyDecoration(messageData: IMessageData, payload: Payload, _nodesInSelection?: Node[]) {
    try {   
        if ( !messageData ) throw Error('messageData is not defined!');
        if ( !payload ) throw Error('payload is not defined!');

        const decorateSelectedNodes = payload?.filter(node => {
            return node;
        });

        const spanIdCollection: { node: Node, spanId: string }[] = getSpanIdCollection( messageData );

        const nodeSelectionLength = decorateSelectedNodes?.length, cursorNode: Node[] = [];

        decorateSelectedNodes?.forEach( (node, index) => {
            if ( node ) {
                const isNodeToDecorate = spanIdCollection?.find(_node => _node?.node === node?.node);
                if (isNodeToDecorate) {
                    const wrapper = document.createElement('span');
                    wrapper.id = isNodeToDecorate!.spanId;
                    wrapper.className = messageData?.command!;
                    node.node.parentNode?.insertBefore(wrapper, node?.node);
                    wrapper.appendChild(node?.node);           
                }

                if ( (nodeSelectionLength-1) === index ) {
                    cursorNode.push(node.node);
                }
            }
        });
        
    } catch (error) {
        console.log('applyDecoration', error);
        throw error;
    }
}

export function decorateNodes(paragraph: HTMLElement, payload: Payload, nodesInSelection: Node[], messageData: IMessageData) {
    const nodesToHighlight = payload.map(item => getNodeFromPath(item?.path, paragraph))?.filter(Boolean);
    if ( nodesToHighlight[0] !== null && nodesToHighlight[0] !== undefined ) {

        applyDecoration(messageData, payload, nodesInSelection);

        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
            const range = selection?.getRangeAt(0);
            range!.collapse(false);
        }   
    }
};

export function removeNodeDecoration(command: string, paragraph: HTMLParagraphElement, payload: Payload, range: Range) {
    try {   
        if ( !paragraph ) throw Error('paragraph is not defined!');
        if ( !payload ) throw Error('payload is not defined!');

        const decorateSelectedNodes = payload?.filter(node => {
            return node;
        });

        const childNodeCollection: Node[] = [];
        const commonAncestorChild = (range?.commonAncestorContainer);
        const commonAncestorParent = commonAncestorChild?.parentElement;
        const commonAncestor = (commonAncestorChild?.childNodes.length === 0) ? commonAncestorParent! : commonAncestorChild!;
        const commonAncestorChildNodes = commonAncestor?.childNodes!;
        
        commonAncestorChildNodes.forEach(node => {
            childNodeCollection.push( node );
        });

        decorateSelectedNodes?.forEach( (node) => {

            const selectedNodeAsNode = ( node?.node as unknown as Node );
            const selectedNodeHasDecoration = (selectedNodeAsNode?.parentElement)?.classList?.contains(command);

            if ( selectedNodeAsNode && selectedNodeHasDecoration ) {

                childNodeCollection.forEach(childNode => {

                    const childNodeAsNode = (childNode as unknown as Node);      
                    const childNodeHasValue = ( childNodeAsNode?.textContent?.trim()?.length! > 0 );
                    const selectedNodeHasValue = ( selectedNodeAsNode?.textContent?.trim()?.length! > 0 );
                    const childNodeAsNodeHasChildren = ( childNodeAsNode?.hasChildNodes() );

                    const tempSpan = document.createElement('span');  
                    tempSpan!.id = crypto!.randomUUID()!

                    const spanNodeCreationProp: SpanNodeCreationProp = {
                        tempSpan, 
                        childNodeAsNode, 
                        command,
                        range,
                        selectedNodeAsNode,
                    };

                    if ( ( childNodeHasValue && selectedNodeHasValue ) && childNodeAsNodeHasChildren ) {
                        handleSpanNodeCreationForNestedSelectedChildren( spanNodeCreationProp );
                    }

                    if ( ( childNodeHasValue && selectedNodeHasValue ) && childNodeAsNode === ( selectedNodeAsNode ) ) {
                        handleSpanNodeCreation( spanNodeCreationProp );
                    }

                    if ( ( childNodeHasValue && selectedNodeHasValue ) && ( childNodeAsNode ) !== ( selectedNodeAsNode ) ) {
                        getParentClassList( spanNodeCreationProp );
                        handleSpanNodeCreation( spanNodeCreationProp );
                    }

                    const nodeId = ( selectedNodeAsNode as unknown as HTMLElement )?.id ?? node?.nodeId;
                    if ( nodeId && tempSpan && !childNodeAsNodeHasChildren ) {
                        const selectedNode = document.getElementById( nodeId );
                        // if ( !selectedNode ) throw Error('selectedNode to insertAdjacent element to is not defined!');
                        selectedNode?.insertAdjacentElement('beforebegin', tempSpan);
                    }
                });
            }

            const selection = window.getSelection();
            if (selection && selection.rangeCount > 0) {
                const range = selection?.getRangeAt(0);
                range!.collapse(false);
            }   
        });
    } catch (error) {
        console.log('removeoNodeDecoration', error);
        throw error;
    }
}

function handleSpanNodeCreationForNestedSelectedChildren( spanNodeCreationProp: SpanNodeCreationProp ) {
    try {
        if ( !spanNodeCreationProp ) throw Error('spanNodeCreationProp is not defined!');

            const { childNodeAsNode, selectedNodeAsNode, tempSpan, range, command } = spanNodeCreationProp;

            childNodeAsNode.childNodes.forEach(node => {

                if ( node === selectedNodeAsNode ) {
                    const childNode = (node as unknown as Node);

                    if ( childNode?.nodeName === '#text'  && childNode?.parentElement?.classList.contains(command) ) {
                        tempSpan.textContent = (range!.extractContents() )?.textContent;
                        range!.insertNode( tempSpan );
                    }

                    if ( childNode?.nodeName === 'SPAN'  && childNode?.parentElement?.classList.contains(command) ) {
                        tempSpan.textContent = (range!.extractContents() )?.textContent;
                        range!.insertNode(tempSpan );
                    }
                }
            });
    } catch (error) {
        console.log('handleSpanNodeCreationForNestedSelectedChildren', error);
        throw error;
    }
}


function handleSpanNodeCreation( spanNodeCreationProp: SpanNodeCreationProp ) {
    try {
        if ( !spanNodeCreationProp ) throw Error('spanNodeCreationProp is not defined!');

        const { childNodeAsNode, tempSpan, command } = spanNodeCreationProp;
       
        if ( childNodeAsNode?.nodeName === '#text'  && childNodeAsNode?.parentElement?.classList.contains(command) ) {
            tempSpan.appendChild( childNodeAsNode );    
        }

        if ( childNodeAsNode?.nodeName === 'SPAN'  && childNodeAsNode?.parentElement?.classList.contains('highlight') ) {
            tempSpan.appendChild( childNodeAsNode?.firstChild! );    
        }
    } catch (error) {
        console.log('error');
        throw error;
    }
}

function getParentClassList( spanNodeCreationProp: SpanNodeCreationProp ) {
    try {
        const { childNodeAsNode, tempSpan } = spanNodeCreationProp;

        (childNodeAsNode?.parentElement)?.classList?.forEach( classList => {
            tempSpan!.classList!.add( classList );
        });
    } catch (error) {
        console.log('', error);
        throw error;
    }
}


export function removeSelectedNodeDecoration(paragraph: HTMLElement, messageData: IMessageData) {
    const highlights = paragraph?.querySelectorAll(`.${messageData.command}`);
    highlights.forEach(span => {
        while( span.firstChild ) {
            span.parentNode?.insertBefore(span.firstChild, span);
        }
        span.parentNode?.removeChild(span);
    });
};

function getSpanIdCollection( messageData: IMessageData ) {
    const spanIdCollection: {node: Node, spanId: string}[] = [];
    try {
        if ( !messageData ) throw Error('messageData is not defined!');
        messageData?.newSpanId?.forEach(node => {
            const paragraphNode = document?.getElementById(messageData?.paragraphNodeId!); 
            if ( paragraphNode ) {
                const _node = getNodeFromPath(node.path, paragraphNode!);
                if (_node) {
                    spanIdCollection.push({node: _node, spanId: node?.spanId });
                }
            }
        });
    } catch (error) {
        console.log('', error);
        throw error;
    }
    return spanIdCollection;
}