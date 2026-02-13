import DomNodeSelectionTestHelper from "../../../../testHelpers/domNodeSelectionTestHelper";

export default class NodeSelectionTestHelper extends DomNodeSelectionTestHelper {

    arrange_Test_001_Handle_Selection_Spanning_One_Text_Node( selectionText?: string ) {
        try {
            const currentParagraph = document.getElementById('first-paragraph');
            const textNode = document.createTextNode(`first paragraph text`);
            currentParagraph?.appendChild(textNode);

            const mockRange = this.handleMockRange(currentParagraph!, 0, currentParagraph!, currentParagraph!.textContent?.length);
            if ( mockRange ) { 
                this.handleMockSelection(mockRange, selectionText);
            }
            return { currentParagraph, textNode };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 

    arrange_Test_002_Handle_Selection_Spanning_A_Text_Node_And_One_Span_Node(selectionText?: string) {
        try {
            const currentParagraph = document.getElementById('first-paragraph')!;
            currentParagraph.textContent = `first paragraph text`;
            const spanNode = document.createElement('span')!;
            spanNode.id = 'first-span';
            spanNode.textContent = `this is the first span`;
            currentParagraph?.appendChild(spanNode)!;

            let mockRange = this.handleMockRange(currentParagraph!, 0, spanNode, 4), mockSpanNode: any = null;
            if ( mockRange ) { 
                mockSpanNode = this.handleMockSelection( mockRange, selectionText );
            }
            return { currentParagraph, spanNode, mockRange, mockSpanNode };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 


    arrange_Test_003_Handle_Selection_Spanning_A_Text_Node_And_Sibling_Span_Nodes(selectionText?: string) {
        try {
            const currentParagraph = document.getElementById('first-paragraph')!;
            const textNode = document.createTextNode(`first paragraph text`);
            currentParagraph?.appendChild(textNode);
            const spanNode = document.createElement('span');
            spanNode.id = 'first-span';
            spanNode.textContent = `this is the first span node`;
            const siblingSpanNode = document.createElement('span');
            siblingSpanNode.id = 'sibling-span';
            siblingSpanNode.textContent = `this is the sibling span node`;
            currentParagraph.appendChild(spanNode);
            currentParagraph.appendChild(siblingSpanNode);
        

            const mockRange = this.handleMockRange(textNode, 0, siblingSpanNode, 19);
            if ( mockRange ) { 
                this.handleMockSelection( mockRange, selectionText);
            }
            return { currentParagraph, textNode, spanNode, siblingSpanNode, mockRange };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 

    
    arrange_Test_004_Handle_Selection_Spanning_A_TextNode_And_Nested_Span_Nodes( selectionText?: string ) {
        try {
            const currentParagraph = document.getElementById('first-paragraph')!;
            const textNode = document.createTextNode(`first paragraph text`);
            currentParagraph?.appendChild(textNode);
            const spanNode = document.createElement('span');
            spanNode.id = 'first-span';
            spanNode.textContent = `this is the first span`;
            const nestedSpanNode = document.createElement('span');
            nestedSpanNode.id = 'nested-span';
            nestedSpanNode.textContent = `this is the nested span node`;
            spanNode.appendChild(nestedSpanNode);
            currentParagraph.appendChild(spanNode);

            const mockRange = this.handleMockRange(currentParagraph!, 0, nestedSpanNode, 23);
            if ( mockRange ) { 
                this.handleMockSelection( mockRange, selectionText);
            }
            return { currentParagraph, textNode, spanNode, nestedSpanNode, mockRange };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 
}