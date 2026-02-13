import { getNodeIdByNodeName } from "../../../../helpers/nodeTraversal";

export const buildParagraphCollection = ( selection: Selection, range: Range ) => {
    
    const paragraphCollection: string[] = [];
    try {
        const rangesInSelection = Array.from(range?.commonAncestorContainer?.childNodes)?.every( node => node?.nodeName === 'P' );        
        if ( range?.commonAncestorContainer?.childNodes?.length > 0 &&  rangesInSelection ) {
            range?.commonAncestorContainer?.childNodes?.forEach(node => {
                if ( node?.nodeName === 'P' ) {
                    const paragraphNode = ( node as unknown as HTMLElement );
                    if ( !paragraphCollection?.includes( paragraphNode?.id! ) && paragraphNode?.id! !== 'editor' ) {
                        paragraphCollection.push( paragraphNode?.id! );
                    }
                }
            });
            return paragraphCollection;
        } 

        const paragraphNodeId = getNodeIdByNodeName(selection?.anchorNode!, 'P');
        if ( paragraphNodeId ) {
            paragraphCollection?.push( (paragraphNodeId as unknown as string) );
        }
      
        return paragraphCollection;      
    } catch (error) {
        console.log('error', error)
        throw error;
    }
}
