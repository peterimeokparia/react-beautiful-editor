
export const cursorControlTreeWalker = (paragraphNode?: HTMLElement, range?: Range) => {
    try {
        if (!range) throw Error('range is not set!');
        return document.createTreeWalker(
            paragraphNode!,
            NodeFilter.SHOW_ALL,
            { acceptNode: (node: Node) => {
                if ( range.comparePoint(node, 0) === 0 ) {
                    if ( node?.nodeType === Node.TEXT_NODE ) { 
                        return NodeFilter.FILTER_ACCEPT;
                    }
                }
                return NodeFilter.FILTER_SKIP;
            }}
        );
    } catch (error) {
        console.log('cursorControlTreeWalker', error);
        throw error;
    }
};

export const elementTreeWalker = (paragraphNode?: HTMLElement, range?: Range) => {
    try {
        if (!range) throw Error('range is not set!');
        return document.createTreeWalker(
            paragraphNode!,
            NodeFilter.SHOW_ALL,
            { acceptNode: (node: Node) => {
                if ( range.comparePoint(node, 0) === 0 ) {
                    if ( node?.nodeType === Node.TEXT_NODE  || node?.nodeName === 'SPAN' || node?.nodeType === Node.ELEMENT_NODE ) {
                        return NodeFilter.FILTER_ACCEPT;
                    }
                }
                return NodeFilter.FILTER_SKIP;
            }}
        );
    } catch (error) {
        console.log('elementTreeWalker', error);
        throw error;
    }
};

export const textInputTreeWalker = (paragraphNode?: HTMLElement, range?: Range) => {
    try {
        if (!range) throw Error('range is not set!');
        return document.createTreeWalker (
            paragraphNode!,
            NodeFilter.SHOW_ALL,
            { acceptNode: (node: Node) => {
                if ( range.comparePoint(node, 0) === -1 || range.comparePoint(node, 0) === 1 ) {
                    if ( node?.nodeType === Node.TEXT_NODE  ) {
                        return NodeFilter.FILTER_ACCEPT;
                    }
                }
                return NodeFilter.FILTER_SKIP;
            }}
        );
    } catch (error) {
        console.log('textInputTreeWalker', error);
        throw error;
    }
};

export const textNodeTreeWalker = (containerNode?: HTMLElement, _?: Range) => {
    try {
        if (!containerNode) throw Error('container is not set!');

        return document.createTreeWalker (
            containerNode!,
            NodeFilter.SHOW_ALL,
            { acceptNode: (node: Node) => {
                if (node?.nodeType === Node.TEXT_NODE ) {
                    return NodeFilter.FILTER_ACCEPT;
                }
                return NodeFilter.FILTER_SKIP;
            }}
        );
    } catch (error) {
        console.log('textNodeTreeWalker', error);
        throw error;
    }
}