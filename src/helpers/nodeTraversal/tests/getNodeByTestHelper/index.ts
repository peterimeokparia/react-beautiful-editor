import DomNodeSelectionTestHelper from "../../../../testHelpers/domNodeSelectionTestHelper";

export default class GetNodeByTestHelper extends DomNodeSelectionTestHelper  {

    construction() { }

    arrange_Test_001_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_Text_Node() {
        try {
            const currentParagraph = document.getElementById('first-paragraph');
            const textNode = document.createTextNode(`first paragraph text`);
            currentParagraph?.appendChild(textNode);

            const mockRange = this!.handleMockRange(currentParagraph!, 0, currentParagraph!, currentParagraph!.textContent?.length);
            if ( mockRange ) { 
                this!.handleMockSelection( mockRange);
            }
            return { currentParagraph, textNode };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 


    arrange_Test_002_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_First_Child_Span_Node() {
        try {
            const currentParagraph = document.getElementById('first-paragraph');
            const spanNode = document.createElement('span');
            spanNode.id = 'first-span';
            const textNode = document.createTextNode(`first paragraph text`);
            spanNode.appendChild(textNode);
            currentParagraph?.appendChild(spanNode);

            const mockRange = this!.handleMockRange(currentParagraph!, 0, currentParagraph!, currentParagraph!.textContent?.length);
            if ( mockRange ) { 
                this!.handleMockSelection( mockRange);
            }
            return { currentParagraph, textNode, spanNode };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }


    arrange_Test_003_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_First_Nested_Child_Span_Node() {
        try {
            const currentParagraph = document.getElementById('first-paragraph');
            const spanNode = document.createElement('span');
            spanNode.id = 'first-span';
            const nestedSpanNode = document.createElement('span');
            nestedSpanNode.id = 'first-nested-span';
            const textNode = document.createTextNode(`first paragraph text`);
            nestedSpanNode.appendChild(textNode);
            spanNode.appendChild(nestedSpanNode);
            currentParagraph?.appendChild(spanNode);

            const mockRange = this!.handleMockRange(currentParagraph!, 0, currentParagraph!, currentParagraph!.textContent?.length);
            if ( mockRange ) { 
                this!.handleMockSelection( mockRange);
            }
            return { currentParagraph, textNode, spanNode, nestedSpanNode };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }


    arrange_Test_004_Return_Path_To_Nodes_Direct_Parent_Paragraph_From_Last_Nested_Child_Span_Node() {
        try {
            const currentParagraph = document.getElementById('first-paragraph');
            const spanNode = document.createElement('span');
            spanNode.id = 'first-span';
            const nestedSpanNode = document.createElement('span');
            nestedSpanNode.id = 'first-nested-span';
            const lastNestedSpanNode = document.createElement('span');
            lastNestedSpanNode.id = 'last-nested-span';
            const textNode = document.createTextNode(`first paragraph text`);
            lastNestedSpanNode.appendChild(textNode);
            nestedSpanNode.appendChild(lastNestedSpanNode);
            spanNode.appendChild(nestedSpanNode);
            currentParagraph?.appendChild(spanNode);

            const mockRange = this!.handleMockRange(currentParagraph!, 0, currentParagraph!, currentParagraph!.textContent?.length);
            if ( mockRange ) { 
                this!.handleMockSelection( mockRange);
            }
            return { currentParagraph, textNode, spanNode, nestedSpanNode, lastNestedSpanNode };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    }
}