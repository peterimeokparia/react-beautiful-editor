
export function getNodeFromPath(path: number[], root: Node | ParentNode | ChildNode | HTMLElement) {
  let current = root;
  for (const index of path) {
    if (!current || !current.childNodes[index]) {
        if (current && current?.childNodes?.length === 0) {
            return current;
        }
      return null;
    }
    current = current.childNodes[index];
  }
  return current;
};

export function getElementPath(currentNode: Node, rootNodeId: string) {
    const path: number[] = [];
    try {
        if (!currentNode) throw Error('currentNode is not defined!');
        if (!rootNodeId) throw Error('rootNodeId is not defined!');

        let current = currentNode;
        while( current && (current as HTMLElement)?.id !== rootNodeId ) {
            const parent =  current?.parentNode;
            const isRootNode = ( (current?.parentNode as unknown as HTMLElement)?.id?.toLowerCase()?.trim() === 
                                        rootNodeId.toLowerCase()?.trim());
            const hasChildren = (parent && parent?.childNodes?.length > 0); 
            if ( parent && hasChildren ) {
                const index = Array.from(parent?.childNodes).indexOf((current as unknown as ChildNode));
                if (typeof index === 'number') {
                    (!isRootNode) && path.unshift(index);
                    current = parent;
                }
            }
        }
    } catch (error) {
      console.log('getElementPath: error', error);  
      throw error;
    }
    return path;
}
 
export function getPathTo(node: Node | ParentNode | ChildNode, root: Node | ParentNode | ChildNode | HTMLElement) {
    const path = [];
    try {
        if (node === root) return [0];
        let current = node;
        while (current && current !== root) {
            let index = 0;
            let sibling = current;
            while ((sibling = sibling.previousSibling!)) {
                index++;
            }
            path.unshift(index);
            current = current.parentNode!;
        }
    } catch (error) {
        console.log('getPathTo: error', error);
        throw error;
    }
    return path;
};


export function getNodeIdByNodeName(node: Node, nodeName?: string) {
    try {
        let current = node; const path = []; 
        // while (current && (nodeName ? (current?.nodeName !== nodeName) : (!((current as unknown as HTMLElement)?.id)))) {
            let parent = current;
            while ((parent = parent.parentNode!)) {
                if ( nodeName && current?.nodeName === nodeName ) { // if ( nodeName && current?.nodeName === nodeName ) { 
                    console.log('get parent paragraph from text node location in dom tree position', current, parent, current?.nodeName, parent?.nodeName)
                    path.push(current); // path.push(current);
                    break;
                }

                if ( nodeName ? (parent?.nodeName === nodeName) : ((current as unknown as HTMLElement)?.id !== undefined || (current as unknown as HTMLElement)?.id !== null)) {
                    path.push(parent);
                    break;
                }
                // break;
            }
            current = current.parentNode!;
        // }

        console.log('path', path[0] )
        return (path[0] as unknown as HTMLElement)?.id;
    } catch (error) {
        console.log(`getNodeIdByNodeName-current${node?.nodeName}-${node?.nodeType}-nodeName${nodeName}`, error);
        throw error;
    }
};


// remove
//  export function getNodesByPath(paragraph: HTMLElement, path: number[]) {
//      let current: Node | undefined;
//      for (const index of path) {
//          if ( paragraph && paragraph?.childNodes[index] ) {
//              current = paragraph.childNodes[index]; // returns the element child of paragraph always.
//          } else {    
//             // return null;
//             console.log('null') // fix
//          }
//      }
//      return current;
//  }