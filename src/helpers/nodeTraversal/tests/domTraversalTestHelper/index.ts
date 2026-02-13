
import DomNodeSelectionTestHelper from "../../../../testHelpers/domNodeSelectionTestHelper";

export default class DomTraversalTestHelper extends DomNodeSelectionTestHelper {
 
    construction() {}

    arrange_Test_001_Parent_Paragraph(selectionText?: string) {
        try {
            const currentParagraph = document.getElementById('first-paragraph');
            const textNode = document.createTextNode(`first paragraph text`);
            currentParagraph?.appendChild(textNode);

            const mockRange = this!.handleMockRange(currentParagraph!, 0, currentParagraph!, currentParagraph!.textContent?.length);
            if ( mockRange ) { 
                this!.handleMockSelection( mockRange, selectionText);
            }
            return { currentParagraph, textNode, mockRange };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 

    arrange_Test_002_arrange_First_Child_SpanNode(selectionText?: string) {
        try {
            const currentParagraph = document.getElementById('first-paragraph')!;
            const textNode = document.createTextNode(`first paragraph text`)!;
            currentParagraph?.appendChild(textNode);
            const spanNode = document.createElement('span')!;
            spanNode.textContent = `this is the first span`;
            currentParagraph?.appendChild(spanNode)!;

            let mockRange = this!.handleMockRange(currentParagraph!, 20, spanNode, 43), mockSpanNode: any = null;
            if ( mockRange ) { 
                mockSpanNode = this!.handleMockSelection( mockRange, selectionText );
            }
            return { currentParagraph, textNode, spanNode, mockRange, mockSpanNode };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 


    arrange_Test_003_Arrange_Nested_Child_Span_Within_The_First_Span(selectionText?: string) {
        try {
            const currentParagraph = document.getElementById('first-paragraph');
            const textNode = document.createTextNode(`first paragraph text`);
            currentParagraph?.appendChild(textNode);
            const spanNode = document.createElement('span');
            spanNode.textContent = `this is the first span`;
            const nestedSpanNode = document.createElement('span');
            nestedSpanNode.textContent = `this is the first nested span within the original span`;
            spanNode.appendChild(nestedSpanNode);
            currentParagraph?.appendChild(spanNode);

            const mockRange = this!.handleMockRange(spanNode, 1, nestedSpanNode, 97);
            if ( mockRange ) { 
                this!.handleMockSelection( mockRange, selectionText);
            }
            return { currentParagraph, textNode, spanNode, nestedSpanNode, mockRange };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 

    arrange_Test_004_Arrange_Nested_Child_Span_Within_The_First_Span_Paragraph_Start_Node(selectionText?: string) {
        try {
            const currentParagraph = document.getElementById('first-paragraph');
            const textNode = document.createTextNode(`first paragraph text`);
            currentParagraph?.appendChild(textNode);
            const spanNode = document.createElement('span');
            spanNode.textContent = `this is the first span`;
            const nestedSpanNode = document.createElement('span');
            nestedSpanNode.textContent = `this is the first nested span within the original span`;
            spanNode.appendChild(nestedSpanNode);
            currentParagraph?.appendChild(spanNode);

            const mockRange = this!.handleMockRange(currentParagraph!, 0, nestedSpanNode, 54);
            if ( mockRange ) { 
                this!.handleMockSelection( mockRange, selectionText);
            }
            return { currentParagraph, textNode, spanNode, nestedSpanNode, mockRange };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 

    arrange_Test_005_Arrange_Second_Child_Span_Sibling_SpanNode_Within(selectionText?: string) {
        try {
            const currentParagraph = document.getElementById('first-paragraph')!;
            const textNode = document.createTextNode(`first paragraph text`);
            currentParagraph?.appendChild(textNode);
            const spanNode = document.createElement('span');
            spanNode.textContent = `this is the first span`;
            const siblingSpanNode = document.createElement('span');
            siblingSpanNode.textContent = `this is the second span within the parent paragraph`;
            currentParagraph?.appendChild(spanNode);
            currentParagraph?.appendChild(siblingSpanNode);

            const mockRange = this!.handleMockRange(spanNode, 1, siblingSpanNode, 97);
            if ( mockRange ) { 
                this!.handleMockSelection( mockRange, selectionText);
            }
            return { currentParagraph, textNode, spanNode, siblingSpanNode, mockRange };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 

    arrange_Test_006_Arrange_Second_Child_Span_Sibling_SpanNode_Within_Paragraph_Start_Node(selectionText?: string) {
        try {
            const currentParagraph = document.getElementById('first-paragraph')!;
            const textNode = document.createTextNode(`first paragraph text`);
            currentParagraph?.appendChild(textNode);
            const spanNode = document.createElement('span');
            spanNode.textContent = `this is the first span`;   
            const siblingSpanNode = document.createElement('span');
            siblingSpanNode.textContent = `this is the second span within the parent paragraph`;
            currentParagraph?.appendChild(spanNode);
            currentParagraph?.appendChild(siblingSpanNode);

            const mockRange = this!.handleMockRange(currentParagraph, 1, siblingSpanNode, 97);
            if ( mockRange ) { 
                this!.handleMockSelection( mockRange, selectionText);
            }
            return { currentParagraph, textNode, spanNode, siblingSpanNode, mockRange };
        } catch (error) {
            console.log('error', error);
            throw error;
        }
    } 
}